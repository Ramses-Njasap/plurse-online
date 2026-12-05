-- 20261204000846_purchase_channel_partner_rpc.sql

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
    v_valid_from TIMESTAMPTZ;
    v_valid_to TIMESTAMPTZ;
BEGIN

    -- ========================================================
    -- 1. VALIDATE INPUT
    -- ========================================================

    IF p_user_id IS NULL
       OR p_amount IS NULL
       OR p_amount <= 0
       OR p_duration_days IS NULL
       OR p_duration_days <= 0
    THEN
        RETURN QUERY
        SELECT
            FALSE,
            'Invalid subscription parameters.'::TEXT,
            NULL::TIMESTAMPTZ,
            NULL::TIMESTAMPTZ;

        RETURN;
    END IF;


    -- ========================================================
    -- 2. PREVENT CONCURRENT PURCHASES
    -- ========================================================

    PERFORM pg_advisory_xact_lock(
        hashtextextended(p_user_id::TEXT, 0)
    );


    -- ========================================================
    -- 3. VERIFY USER PROFILE
    -- ========================================================

    PERFORM 1
    FROM public.user_profiles
    WHERE id = p_user_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN QUERY
        SELECT
            FALSE,
            'User profile not found.'::TEXT,
            NULL::TIMESTAMPTZ,
            NULL::TIMESTAMPTZ;

        RETURN;
    END IF;


    -- ========================================================
    -- 4. CHECK EXISTING PARTNERSHIP
    -- ========================================================

    SELECT *
    INTO v_existing_partner
    FROM public.channel_partners
    WHERE user_id = p_user_id
    FOR UPDATE;


    -- ========================================================
    -- 5. PREVENT DUPLICATE ACTIVE SUBSCRIPTIONS
    -- ========================================================

    IF FOUND AND v_existing_partner.valid_to > NOW() THEN

        RETURN QUERY
        SELECT
            FALSE,
            'Your channel partnership is currently active.'::TEXT,
            v_existing_partner.valid_from,
            v_existing_partner.valid_to;

        RETURN;

    END IF;


    -- ========================================================
    -- 6. GENERATE NEW SUBSCRIPTION PERIOD
    -- ========================================================

    v_valid_from := NOW();

    v_valid_to := v_valid_from +
        make_interval(days => p_duration_days);


    -- ========================================================
    -- 7. FIRST SUBSCRIPTION OR RENEWAL
    -- ========================================================

    IF v_existing_partner.id IS NOT NULL THEN

        -- RENEW EXISTING PARTNERSHIP

        UPDATE public.channel_partners
        SET
            valid_from = v_valid_from,
            valid_to = v_valid_to,
            amount = p_amount
        WHERE id = v_existing_partner.id;

    ELSE

        -- CREATE FIRST PARTNERSHIP

        INSERT INTO public.channel_partners (
            id,
            user_id,
            valid_from,
            valid_to,
            amount
        )
        VALUES (
            gen_random_uuid(),
            p_user_id,
            v_valid_from,
            v_valid_to,
            p_amount
        );

    END IF;


    -- ========================================================
    -- 8. TRIGGER AUTOMATICALLY HANDLES:
    --    - user_profiles.is_channel_partner = TRUE
    --    - channel_partnership_history INSERT
    -- ========================================================


    -- ========================================================
    -- 9. RETURN SUCCESS
    -- ========================================================

    RETURN QUERY
    SELECT
        TRUE,
        'Channel partner subscription activated successfully.'::TEXT,
        v_valid_from,
        v_valid_to;

END;
$$;


-- ============================================================
-- RPC SECURITY
-- ============================================================

REVOKE ALL ON FUNCTION public.purchase_channel_partner(
    UUID,
    INTEGER,
    INTEGER
) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.purchase_channel_partner(
    UUID,
    INTEGER,
    INTEGER
) TO service_role;
