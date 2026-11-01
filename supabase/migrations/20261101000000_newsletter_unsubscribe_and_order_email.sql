-- =====================================================
-- 1) BAJA DEL NEWSLETTER
-- Cada suscriptor tiene un token secreto para el enlace
-- de baja de un clic (/newsletter/baja?token=...). La
-- página también acepta el correo, para los newsletters
-- enviados a mano (Gmail, CCO) con un enlace genérico.
-- La función no dice si el correo estaba suscrito, para
-- no revelar quién está en la lista.
-- =====================================================

alter table public.newsletter_subscribers
    add column if not exists unsubscribe_token uuid not null default gen_random_uuid();

create unique index if not exists newsletter_subscribers_unsubscribe_token_key
    on public.newsletter_subscribers (unsubscribe_token);

create or replace function public.unsubscribe_newsletter(
    p_token uuid default null,
    p_email text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
    if p_token is not null then
        delete from public.newsletter_subscribers
        where unsubscribe_token = p_token;
    elsif p_email is not null and length(trim(p_email)) between 3 and 320 then
        delete from public.newsletter_subscribers
        where email = lower(trim(p_email));
    end if;
end;
$$;

revoke all on function public.unsubscribe_newsletter(uuid, text) from public;
grant execute on function public.unsubscribe_newsletter(uuid, text) to anon, authenticated;

-- =====================================================
-- 2) CORREO DE CONFIRMACIÓN DEL PEDIDO
-- Las Edge Functions de Flow "reclaman" el envío con
-- update ... where confirmation_email_sent_at is null,
-- así el correo sale una sola vez aunque Flow avise por
-- urlConfirmation, urlReturn y el cron a la vez.
-- =====================================================

alter table public.orders
    add column if not exists confirmation_email_sent_at timestamptz;
