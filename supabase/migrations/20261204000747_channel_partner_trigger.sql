-- 20261204000747_channel_partner_trigger.sql

BEGIN;

-- ============================================================
-- CHANNEL PARTNER LIFECYCLE & HISTORY TRIGGER
-- ============================================================

-- Remove previous trigger versions
DROP TRIGGER IF EXISTS on_channel_partner_created
ON public.channel_partners;

DROP TRIGGER IF EXISTS on_channel_partner_changed
ON public.channel_partners;


-- Create or replace trigger function
CREATE OR REPLACE FUNCTION public.handle_channel_partner_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN

    -- ========================================================
    -- 1. ACTIVATE CHANNEL PARTNER PRIVILEGES
    -- ========================================================

    UPDATE public.user_profiles
    SET is_channel_partner = TRUE
    WHERE id = NEW.user_id;


    -- ========================================================
    -- 2. CREATE PARTNERSHIP HISTORY
    -- ========================================================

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


    RETURN NEW;

END;
$$;


-- ============================================================
-- BIND TRIGGER TO INSERT AND SUBSCRIPTION UPDATES
-- ============================================================

CREATE TRIGGER on_channel_partner_changed
AFTER INSERT OR UPDATE OF valid_from, valid_to, amount
ON public.channel_partners
FOR EACH ROW
EXECUTE FUNCTION public.handle_channel_partner_changes();


COMMIT;
