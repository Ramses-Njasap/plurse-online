-- 20261204150000_channel_partner_transaction_flow.sql
--
-- Channel partner purchases through the transactions table.
--
--   initiate  -> checks eligibility, creates (or reuses) ONE Pending transaction. Grants nothing.
--   finalize  -> after payment: atomically writes channel_partners, flag, history (via trigger)
--                and marks the transaction Success.
--   fail      -> payment cancelled or failed: marks the transaction Failed. Nothing to revoke.
--   sweep     -> abandoned Pending transactions become Failed.
--
-- Run AFTER 20261204120000_channel_partner_revoke_and_renewal.sql
-- (that one provides the lifecycle trigger, the revoke trigger and the expiry sweep).
-- Do NOT run 20261204130000_channel_partner_payments_log.sql; this replaces it.

BEGIN;

-- ============================================================
-- 0. PRE-CHECKS AND TABLE ADJUSTMENTS
-- ============================================================

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_enum e
        JOIN pg_type t ON t.oid = e.enumtypid
        WHERE t.typname = 'payment_target_entity'
          AND e.enumlabel = 'channel_partners'
    ) THEN
        RAISE EXCEPTION
            'payment_target_entity has no value channel_partners. Run: ALTER TYPE public.payment_target_entity ADD VALUE ''channel_partners''; then re-run this migration.';
    END IF;
END;
$$;

-- A channel partner purchase belongs to a user, not to a business
ALTER TABLE public.transactions
    ALTER COLUMN business_id DROP NOT NULL;

-- At most one Pending channel partner transaction per user
CREATE UNIQUE INDEX IF NOT EXISTS uniq_pending_channel_partner_tx_per_user
    ON public.transactions (user_id)
    WHERE target_entity = 'channel_partners' AND status = 'Pending';

-- The old single-step RPC granted access without a transaction trail
DROP FUNCTION IF EXISTS public.purchase_channel_partner(UUID, INTEGER, INTEGER);


-- ============================================================
-- 1. INITIATE (eligibility + Pending transaction)
-- ============================================================

CREATE OR REPLACE FUNCTION public.initiate_channel_partner_purchase(
    p_user_id UUID,
    p_amount INTEGER,
    p_duration_days INTEGER DEFAULT 90,
    p_dry_run BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_is_flagged BOOLEAN;
    v_existing_partner public.channel_partners%ROWTYPE;
    v_has_partner BOOLEAN;
    v_pending public.transactions%ROWTYPE;
    v_has_pending BOOLEAN;
    v_claimed BOOLEAN := FALSE;
    v_tx_id UUID;
    v_now TIMESTAMPTZ := clock_timestamp();
    v_payload JSONB;
BEGIN

    -- 1. VALIDATE INPUT
    IF p_user_id IS NULL
       OR p_amount IS NULL OR p_amount <= 0
       OR p_duration_days IS NULL OR p_duration_days <= 0
    THEN
        RETURN jsonb_build_object(
            'success', FALSE,
            'message', 'Invalid subscription parameters.'
        );
    END IF;

    -- 2. SERIALIZE PER USER (same lock key as finalize)
    PERFORM pg_advisory_xact_lock(
        hashtextextended('channel_partner:' || p_user_id::TEXT, 0)
    );

    -- 3. USER PROFILE AND CURRENT FLAG
    SELECT up.is_channel_partner
    INTO v_is_flagged
    FROM public.user_profiles up
    WHERE up.id = p_user_id;

    IF NOT FOUND THEN
        RETURN jsonb_build_object(
            'success', FALSE,
            'message', 'User profile not found.'
        );
    END IF;

    -- 4. EXISTING PENDING TRANSACTION
    SELECT *
    INTO v_pending
    FROM public.transactions t
    WHERE t.user_id = p_user_id
      AND t.target_entity = 'channel_partners'
      AND t.status = 'Pending'
    ORDER BY t.created_on DESC
    LIMIT 1;

    v_has_pending := FOUND;

    IF v_has_pending THEN
        v_claimed := COALESCE((v_pending.payload ->> 'payment_claimed')::BOOLEAN, FALSE);
    END IF;

    -- A payment was already claimed for this transaction: never block it, finalize it
    IF v_has_pending AND v_claimed THEN
        RETURN jsonb_build_object(
            'success', TRUE,
            'transaction_id', v_pending.id,
            'is_existing', TRUE,
            'payment_claimed', TRUE,
            'dry_run', p_dry_run
        );
    END IF;

    -- 5. BLOCK ONLY IF THE FLAG AND THE DATES BOTH SAY "ACTIVE"
    SELECT *
    INTO v_existing_partner
    FROM public.channel_partners cp
    WHERE cp.user_id = p_user_id;

    v_has_partner := FOUND;

    IF v_has_partner
       AND v_existing_partner.valid_to > NOW()
       AND COALESCE(v_is_flagged, FALSE)
    THEN
        RETURN jsonb_build_object(
            'success', FALSE,
            'code', 'ALREADY_ACTIVE',
            'message', 'Your channel partnership is already active. You have not been charged.'
        );
    END IF;

    -- 6. REUSE AN UNPAID PENDING TRANSACTION
    IF v_has_pending THEN

        IF NOT p_dry_run THEN
            UPDATE public.transactions
            SET amount = p_amount,
                payload = COALESCE(payload, '{}'::JSONB)
                          || jsonb_build_object('amount', p_amount, 'duration_days', p_duration_days),
                updated_on = clock_timestamp()
            WHERE id = v_pending.id;
        END IF;

        RETURN jsonb_build_object(
            'success', TRUE,
            'transaction_id', v_pending.id,
            'is_existing', TRUE,
            'payment_claimed', FALSE,
            'dry_run', p_dry_run
        );
    END IF;

    -- 7. DRY RUN: eligibility only, create nothing
    IF p_dry_run THEN
        RETURN jsonb_build_object(
            'success', TRUE,
            'transaction_id', NULL::UUID,
            'is_existing', FALSE,
            'payment_claimed', FALSE,
            'dry_run', TRUE
        );
    END IF;

    -- 8. CREATE THE PENDING TRANSACTION (grants nothing)
    v_tx_id := gen_random_uuid();

    v_payload := jsonb_build_object(
        'kind', 'channel_partner_purchase',
        'amount', p_amount,
        'duration_days', p_duration_days,
        'payment_claimed', FALSE
    );

    INSERT INTO public.transactions (
        id,
        business_id,
        user_id,
        amount,
        status,
        target_entity,
        payload,
        created_on,
        updated_on
    ) VALUES (
        v_tx_id,
        NULL,
        p_user_id,
        p_amount,
        'Pending',
        'channel_partners'::public.payment_target_entity,
        v_payload,
        v_now,
        v_now
    );

    RETURN jsonb_build_object(
        'success', TRUE,
        'transaction_id', v_tx_id,
        'is_existing', FALSE,
        'payment_claimed', FALSE,
        'dry_run', FALSE
    );

EXCEPTION WHEN OTHERS THEN

    BEGIN
        INSERT INTO public.unresolved_payment_ledger (
            gateway_tx_id, client_tx_id, user_id, flow_type, payload, error_message, retry_count
        ) VALUES (
            'CP_INIT_' || p_user_id::TEXT,
            'CP_INIT_' || p_user_id::TEXT,
            p_user_id,
            'INITIATE_CHANNEL_PARTNER_TX',
            jsonb_build_object('amount', p_amount, 'duration_days', p_duration_days),
            SQLERRM,
            1
        )
        ON CONFLICT (gateway_tx_id) DO UPDATE SET
            retry_count = public.unresolved_payment_ledger.retry_count + 1,
            error_message = EXCLUDED.error_message,
            updated_on = clock_timestamp();
    EXCEPTION WHEN OTHERS THEN
        NULL; -- never let ledger logging hide the real error
    END;

    RETURN jsonb_build_object(
        'success', FALSE,
        'message', 'We could not start your purchase. You have not been charged. Please try again.'
    );
END;
$$;


-- ============================================================
-- 2. FINALIZE (after payment)
-- ============================================================

CREATE OR REPLACE FUNCTION public.finalize_channel_partner_purchase(
    p_user_id UUID,
    p_transaction_id UUID,
    p_gateway_reference TEXT DEFAULT NULL,
    p_recover_failed BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_tx public.transactions%ROWTYPE;
    v_is_flagged BOOLEAN;
    v_existing public.channel_partners%ROWTYPE;
    v_has_existing BOOLEAN;
    v_duration INTEGER;
    v_from TIMESTAMPTZ;
    v_to TIMESTAMPTZ;
    v_now TIMESTAMPTZ := clock_timestamp();
BEGIN

    IF p_user_id IS NULL OR p_transaction_id IS NULL THEN
        RETURN jsonb_build_object(
            'success', FALSE,
            'message', 'Invalid transaction reference.'
        );
    END IF;

    PERFORM pg_advisory_xact_lock(
        hashtextextended('channel_partner:' || p_user_id::TEXT, 0)
    );

    -- 1. THE TRANSACTION MUST EXIST, BELONG TO THIS USER AND BE A CHANNEL PARTNER PURCHASE
    SELECT *
    INTO v_tx
    FROM public.transactions
    WHERE id = p_transaction_id
    FOR UPDATE;

    IF NOT FOUND
       OR v_tx.user_id IS DISTINCT FROM p_user_id
       OR v_tx.target_entity <> 'channel_partners'
    THEN
        RETURN jsonb_build_object(
            'success', FALSE,
            'message', 'Transaction not found.'
        );
    END IF;

    -- 2. IDEMPOTENT: already finalized
    IF v_tx.status = 'Success' THEN

        SELECT *
        INTO v_existing
        FROM public.channel_partners
        WHERE user_id = p_user_id;

        RETURN jsonb_build_object(
            'success', TRUE,
            'message', 'Channel partner subscription is already active.',
            'transaction_id', p_transaction_id,
            'valid_from', v_existing.valid_from,
            'valid_to', v_existing.valid_to,
            'is_duplicate', TRUE
        );
    END IF;

    -- 3. FAILED TRANSACTIONS ONLY RECOVER WHEN A VERIFIED PAYMENT SAYS SO (webhook)
    IF v_tx.status = 'Failed' AND NOT p_recover_failed THEN
        RETURN jsonb_build_object(
            'success', FALSE,
            'message', 'This payment attempt was marked as failed.'
        );
    END IF;

    -- 4. TERMS WERE FIXED WHEN THE TRANSACTION WAS CREATED
    v_duration := COALESCE((v_tx.payload ->> 'duration_days')::INTEGER, 90);

    -- 5. LOCK PROFILE AND CURRENT PARTNERSHIP
    SELECT up.is_channel_partner
    INTO v_is_flagged
    FROM public.user_profiles up
    WHERE up.id = p_user_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object(
            'success', FALSE,
            'message', 'User profile not found.'
        );
    END IF;

    SELECT *
    INTO v_existing
    FROM public.channel_partners
    WHERE user_id = p_user_id
    FOR UPDATE;

    v_has_existing := FOUND;

    -- 6. NEW PERIOD: money was taken, so never refuse.
    --    Still active (double payment): extend. Revoked or expired: fresh period.
    IF v_has_existing
       AND v_existing.valid_to > v_now
       AND COALESCE(v_is_flagged, FALSE)
    THEN
        v_from := v_existing.valid_from;
        v_to   := v_existing.valid_to + make_interval(days => v_duration);
    ELSE
        v_from := v_now;
        v_to   := v_now + make_interval(days => v_duration);
    END IF;

    -- 7. WRITE (the trigger sets the flag and writes history)
    IF v_has_existing THEN

        UPDATE public.channel_partners
        SET valid_from = v_from,
            valid_to   = v_to,
            amount     = v_tx.amount
        WHERE id = v_existing.id;

    ELSE

        INSERT INTO public.channel_partners (id, user_id, valid_from, valid_to, amount)
        VALUES (gen_random_uuid(), p_user_id, v_from, v_to, v_tx.amount);

    END IF;

    UPDATE public.user_profiles
    SET is_channel_partner = TRUE
    WHERE id = p_user_id
      AND is_channel_partner IS DISTINCT FROM TRUE;

    -- 8. MARK THE TRANSACTION
    UPDATE public.transactions
    SET status = 'Success',
        error_message = NULL,
        payload = COALESCE(payload, '{}'::JSONB)
                  || jsonb_build_object(
                         'gateway_reference', p_gateway_reference,
                         'payment_claimed', TRUE,
                         'valid_from', v_from,
                         'valid_to', v_to
                     ),
        updated_on = clock_timestamp()
    WHERE id = p_transaction_id;

    RETURN jsonb_build_object(
        'success', TRUE,
        'message', 'Channel partner subscription activated successfully.',
        'transaction_id', p_transaction_id,
        'valid_from', v_from,
        'valid_to', v_to,
        'is_duplicate', FALSE
    );

EXCEPTION WHEN OTHERS THEN

    -- Everything above rolled back. Keep the transaction Pending but remember that
    -- a payment was claimed, so the user can retry activation without paying again.
    UPDATE public.transactions
    SET retry_count = COALESCE(retry_count, 0) + 1,
        error_message = LEFT(SQLERRM, 500),
        payload = COALESCE(payload, '{}'::JSONB) || '{"payment_claimed": true}'::JSONB,
        updated_on = clock_timestamp()
    WHERE id = p_transaction_id
      AND user_id = p_user_id
      AND status <> 'Success';

    BEGIN
        INSERT INTO public.unresolved_payment_ledger (
            gateway_tx_id, client_tx_id, user_id, flow_type, payload, error_message, retry_count
        ) VALUES (
            'CP_FINAL_' || p_transaction_id::TEXT,
            'CP_FINAL_' || p_transaction_id::TEXT,
            p_user_id,
            'FINALIZE_CHANNEL_PARTNER_TX',
            jsonb_build_object(
                'transaction_id', p_transaction_id,
                'gateway_reference', p_gateway_reference
            ),
            SQLERRM,
            1
        )
        ON CONFLICT (gateway_tx_id) DO UPDATE SET
            retry_count = public.unresolved_payment_ledger.retry_count + 1,
            error_message = EXCLUDED.error_message,
            updated_on = clock_timestamp();
    EXCEPTION WHEN OTHERS THEN
        NULL;
    END;

    RETURN jsonb_build_object(
        'success', FALSE,
        'message', 'We received your payment but could not activate your account yet.'
    );
END;
$$;


-- ============================================================
-- 3. FAIL (payment cancelled or declined)
-- ============================================================

CREATE OR REPLACE FUNCTION public.fail_channel_partner_purchase(
    p_user_id UUID,
    p_transaction_id UUID,
    p_error_message TEXT DEFAULT 'Payment was not completed.'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_rows INTEGER;
BEGIN
    -- Never fail a transaction whose payment was already claimed
    UPDATE public.transactions
    SET status = 'Failed',
        error_message = LEFT(COALESCE(p_error_message, 'Payment was not completed.'), 500),
        updated_on = clock_timestamp()
    WHERE id = p_transaction_id
      AND user_id = p_user_id
      AND target_entity = 'channel_partners'
      AND status = 'Pending'
      AND COALESCE((payload ->> 'payment_claimed')::BOOLEAN, FALSE) = FALSE;

    GET DIAGNOSTICS v_rows = ROW_COUNT;

    RETURN jsonb_build_object('success', v_rows > 0);
END;
$$;


-- ============================================================
-- 4. SWEEP ABANDONED PENDING TRANSACTIONS
-- ============================================================

CREATE OR REPLACE FUNCTION public.expire_stale_channel_partner_transactions(
    p_minutes INTEGER DEFAULT 30
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_changed INTEGER;
BEGIN
    UPDATE public.transactions
    SET status = 'Failed',
        error_message = 'Payment was not completed in time.',
        updated_on = clock_timestamp()
    WHERE target_entity = 'channel_partners'
      AND status = 'Pending'
      AND created_on < NOW() - make_interval(mins => p_minutes)
      AND COALESCE((payload ->> 'payment_claimed')::BOOLEAN, FALSE) = FALSE;

    GET DIAGNOSTICS v_changed = ROW_COUNT;
    RETURN v_changed;
END;
$$;


-- ============================================================
-- 5. PERMISSIONS: server only
-- ============================================================

REVOKE ALL ON FUNCTION public.initiate_channel_partner_purchase(UUID, INTEGER, INTEGER, BOOLEAN)
    FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.finalize_channel_partner_purchase(UUID, UUID, TEXT, BOOLEAN)
    FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.fail_channel_partner_purchase(UUID, UUID, TEXT)
    FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.expire_stale_channel_partner_transactions(INTEGER)
    FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.initiate_channel_partner_purchase(UUID, INTEGER, INTEGER, BOOLEAN)
    TO service_role;
GRANT EXECUTE ON FUNCTION public.finalize_channel_partner_purchase(UUID, UUID, TEXT, BOOLEAN)
    TO service_role;
GRANT EXECUTE ON FUNCTION public.fail_channel_partner_purchase(UUID, UUID, TEXT)
    TO service_role;
GRANT EXECUTE ON FUNCTION public.expire_stale_channel_partner_transactions(INTEGER)
    TO service_role;


-- ============================================================
-- 6. SCHEDULE THE SWEEP (needs pg_cron: Database -> Extensions)
-- ============================================================

DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
        PERFORM cron.schedule(
            'expire-stale-channel-partner-transactions',
            '*/10 * * * *',
            'SELECT public.expire_stale_channel_partner_transactions(30);'
        );
    END IF;
END;
$$;

COMMIT;