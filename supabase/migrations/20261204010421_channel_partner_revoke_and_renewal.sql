-- 20261204010421_channel_partner_revoke_and_renewal.sql
--
-- Goals:
--  1. user_profiles.is_channel_partner can revoke access on its own.
--  2. Renewal is allowed whenever the flag is FALSE, even if valid_to is in the future.
--  3. The lifecycle trigger only turns the flag ON when the period is still running.
--  4. Expired subscriptions get their flag turned OFF (never ON) by a sweep.

BEGIN;

-- ============================================================
-- 1. LIFECYCLE & HISTORY TRIGGER (flag only turns ON if period is live)
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_channel_partner_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN

    -- A. Activate privileges only when the period is still running.
    --    (A revoke sets valid_to = NOW(), which must NOT re-enable the flag.)
    IF NEW.valid_to > NOW() THEN
        UPDATE public.user_profiles
        SET is_channel_partner = TRUE
        WHERE id = NEW.user_id
          AND is_channel_partner IS DISTINCT FROM TRUE;
    END IF;

    -- B. History: only for new rows or real subscription changes
    IF TG_OP = 'INSERT'
       OR NEW.valid_from IS DISTINCT FROM OLD.valid_from
       OR NEW.valid_to   IS DISTINCT FROM OLD.valid_to
       OR NEW.amount     IS DISTINCT FROM OLD.amount
    THEN
        INSERT INTO public.channel_partnership_history (
            channel_partner_id,
            valid_from,
            valid_to,
            amount
        )
        VALUES (
            NEW.id,
            NEW.valid_from,
            NEW.valid_to,
            NEW.amount
        );
    END IF;

    RETURN NEW;

END;
$$;

DROP TRIGGER IF EXISTS on_channel_partner_created ON public.channel_partners;
DROP TRIGGER IF EXISTS on_channel_partner_changed ON public.channel_partners;

CREATE TRIGGER on_channel_partner_changed
AFTER INSERT OR UPDATE OF valid_from, valid_to, amount
ON public.channel_partners
FOR EACH ROW
EXECUTE FUNCTION public.handle_channel_partner_changes();


-- ============================================================
-- 2. REVOKE TRIGGER (flag TRUE -> FALSE ends the active period)
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_partner_flag_revoked()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF OLD.is_channel_partner IS TRUE AND NEW.is_channel_partner IS NOT TRUE THEN
        UPDATE public.channel_partners
        SET valid_to = NOW()
        WHERE user_id = NEW.id
          AND valid_to > NOW();
    END IF;

    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_partner_flag_revoked ON public.user_profiles;

CREATE TRIGGER on_partner_flag_revoked
AFTER UPDATE OF is_channel_partner ON public.user_profiles
FOR EACH ROW
EXECUTE FUNCTION public.handle_partner_flag_revoked();


-- ============================================================
-- 3. PURCHASE / RENEW RPC
-- ============================================================

CREATE OR REPLACE FUNCTION public.purchase_channel_partner(
    p_user_id UUID,
    p_amount INTEGER,
    p_duration_days INTEGER DEFAULT 90
)
RETURNS TABLE (
    success BOOLEAN,
    message TEXT,
    valid_from TIMESTAMPTZ,
    valid_to TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_existing_partner public.channel_partners%ROWTYPE;
    v_is_flagged BOOLEAN;
    v_valid_from TIMESTAMPTZ;
    v_valid_to TIMESTAMPTZ;
BEGIN

    -- 1. VALIDATE INPUT
    IF p_user_id IS NULL
       OR p_amount IS NULL
       OR p_amount <= 0
       OR p_duration_days IS NULL
       OR p_duration_days <= 0
    THEN
        RETURN QUERY
        SELECT FALSE, 'Invalid subscription parameters.'::TEXT,
               NULL::TIMESTAMPTZ, NULL::TIMESTAMPTZ;
        RETURN;
    END IF;

    -- 2. PREVENT CONCURRENT PURCHASES
    PERFORM pg_advisory_xact_lock(hashtextextended(p_user_id::TEXT, 0));

    -- 3. VERIFY USER PROFILE AND READ CURRENT FLAG
    SELECT up.is_channel_partner
    INTO v_is_flagged
    FROM public.user_profiles up
    WHERE up.id = p_user_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN QUERY
        SELECT FALSE, 'User profile not found.'::TEXT,
               NULL::TIMESTAMPTZ, NULL::TIMESTAMPTZ;
        RETURN;
    END IF;

    -- 4. CHECK EXISTING PARTNERSHIP
    SELECT *
    INTO v_existing_partner
    FROM public.channel_partners cp
    WHERE cp.user_id = p_user_id
    FOR UPDATE;

    -- 5. BLOCK ONLY IF THE FLAG AND THE DATES BOTH SAY "ACTIVE"
    IF FOUND
       AND v_existing_partner.valid_to > NOW()
       AND COALESCE(v_is_flagged, FALSE)
    THEN
        RETURN QUERY
        SELECT FALSE, 'Your channel partnership is currently active.'::TEXT,
               v_existing_partner.valid_from, v_existing_partner.valid_to;
        RETURN;
    END IF;

    -- 6. NEW SUBSCRIPTION PERIOD
    v_valid_from := NOW();
    v_valid_to   := v_valid_from + make_interval(days => p_duration_days);

    -- 7. FIRST SUBSCRIPTION OR RENEWAL
    IF v_existing_partner.id IS NOT NULL THEN

        UPDATE public.channel_partners
        SET valid_from = v_valid_from,
            valid_to   = v_valid_to,
            amount     = p_amount
        WHERE id = v_existing_partner.id;

    ELSE

        INSERT INTO public.channel_partners (id, user_id, valid_from, valid_to, amount)
        VALUES (gen_random_uuid(), p_user_id, v_valid_from, v_valid_to, p_amount);

    END IF;

    -- 8. Trigger handles: flag = TRUE and history insert.
    --    Set the flag here too, in case the row UPDATE changed nothing.
    UPDATE public.user_profiles
    SET is_channel_partner = TRUE
    WHERE id = p_user_id
      AND is_channel_partner IS DISTINCT FROM TRUE;

    -- 9. RETURN SUCCESS
    RETURN QUERY
    SELECT TRUE, 'Channel partner subscription activated successfully.'::TEXT,
           v_valid_from, v_valid_to;

END;
$$;

REVOKE ALL ON FUNCTION public.purchase_channel_partner(UUID, INTEGER, INTEGER)
    FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.purchase_channel_partner(UUID, INTEGER, INTEGER)
    TO service_role;


-- ============================================================
-- 4. EXPIRY SWEEP (only ever turns flags OFF)
-- ============================================================

CREATE OR REPLACE FUNCTION public.expire_channel_partners()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_changed INTEGER;
BEGIN
    UPDATE public.user_profiles up
    SET is_channel_partner = FALSE
    WHERE up.is_channel_partner
      AND NOT EXISTS (
          SELECT 1
          FROM public.channel_partners cp
          WHERE cp.user_id = up.id
            AND cp.valid_to > NOW()
      );

    GET DIAGNOSTICS v_changed = ROW_COUNT;
    RETURN v_changed;
END;
$$;

REVOKE ALL ON FUNCTION public.expire_channel_partners()
    FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.expire_channel_partners() TO service_role;


-- Schedule every 15 minutes if pg_cron is enabled
-- (Supabase dashboard -> Database -> Extensions -> pg_cron)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
        PERFORM cron.schedule(
            'expire-channel-partners',
            '*/15 * * * *',
            'SELECT public.expire_channel_partners();'
        );
    END IF;
END;
$$;

COMMIT;