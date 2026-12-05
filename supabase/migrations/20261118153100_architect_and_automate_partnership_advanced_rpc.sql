-- 20261118153100_architect_and_automate_partnership_advanced_rpc.sql

BEGIN;

-- ====================================================================
-- AUTOMATED LIFECYCLE & AUDIT TRIGGER FOR CHANNEL PARTNERS
-- ====================================================================

CREATE OR REPLACE FUNCTION public.handle_channel_partner_changes()
RETURNS TRIGGER AS $$
DECLARE
    old_duration INTERVAL;
    new_valid_from TIMESTAMPTZ;
    new_valid_to TIMESTAMPTZ;
BEGIN
    IF (TG_OP = 'INSERT') THEN
        -- A. Elevate privilege flag inside user_profiles automatically
        UPDATE public.user_profiles
        SET is_channel_partner = TRUE
        WHERE id = NEW.user_id;

        -- B. Log initial creation into history
        INSERT INTO public.channel_partnership_history (channel_partner_id, valid_from, valid_to, amount)
        VALUES (NEW.id, NEW.valid_from, NEW.valid_to, NEW.amount);

        RETURN NEW;

    ELSIF (TG_OP = 'UPDATE') THEN
        -- Ensure profile flag remains active on renewal/update
        UPDATE public.user_profiles
        SET is_channel_partner = TRUE
        WHERE id = NEW.user_id;

        -- 1. Amount changed: Create new history starting where old valid_to ended, maintaining duration
        IF NEW.amount IS DISTINCT FROM OLD.amount THEN
            old_duration := OLD.valid_to - OLD.valid_from;
            new_valid_from := OLD.valid_to; 
            new_valid_to := new_valid_from + old_duration;

            INSERT INTO public.channel_partnership_history (channel_partner_id, valid_from, valid_to, amount)
            VALUES (NEW.id, new_valid_from, new_valid_to, NEW.amount);

        -- 2. valid_to changed: Extend valid_to while maintaining old valid_from
        ELSIF NEW.valid_to IS DISTINCT FROM OLD.valid_to THEN
            INSERT INTO public.channel_partnership_history (channel_partner_id, valid_from, valid_to, amount)
            VALUES (NEW.id, OLD.valid_from, NEW.valid_to, NEW.amount);

        -- 3. valid_from changed: Adjust valid_from while maintaining old valid_to
        ELSIF NEW.valid_from IS DISTINCT FROM OLD.valid_from THEN
            INSERT INTO public.channel_partnership_history (channel_partner_id, valid_from, valid_to, amount)
            VALUES (NEW.id, NEW.valid_from, OLD.valid_to, NEW.amount);
        END IF;

        RETURN NEW;
    END IF;

    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop old trigger if it exists and bind to AFTER INSERT OR UPDATE
DROP TRIGGER IF EXISTS on_channel_partner_created ON public.channel_partners;

CREATE OR REPLACE TRIGGER on_channel_partner_changed
    AFTER INSERT OR UPDATE ON public.channel_partners
    FOR EACH ROW EXECUTE FUNCTION public.handle_channel_partner_changes();

COMMIT;