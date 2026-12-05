-- 20261204002821_channel_partner_trigger_resolve_duplicate_history.sql

BEGIN;

-- ============================================================
-- CHANNEL PARTNER LIFECYCLE & HISTORY TRIGGER
-- ============================================================

-- 1. Remove previous trigger versions

DROP TRIGGER IF EXISTS on_channel_partner_created
ON public.channel_partners;

DROP TRIGGER IF EXISTS on_channel_partner_changed
ON public.channel_partners;

DROP FUNCTION IF EXISTS public.handle_new_channel_partner();


-- 2. Create or replace trigger function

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

    IF TG_OP = 'INSERT'
       OR NEW.valid_from IS DISTINCT FROM OLD.valid_from
       OR NEW.valid_to IS DISTINCT FROM OLD.valid_to
       OR NEW.amount IS DISTINCT FROM OLD.amount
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


-- 3. Bind trigger to INSERT and subscription updates

CREATE TRIGGER on_channel_partner_changed
AFTER INSERT OR UPDATE OF valid_from, valid_to, amount
ON public.channel_partners
FOR EACH ROW
EXECUTE FUNCTION public.handle_channel_partner_changes();


COMMIT;
