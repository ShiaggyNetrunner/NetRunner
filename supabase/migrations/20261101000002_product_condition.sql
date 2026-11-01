-- =====================================================
-- ESTADO DE LOS SINGLES (NM / LP / MP / HP / DMG)
-- Va en products (la publicación), no en cards: la misma
-- carta puede venderse en dos estados como dos productos.
-- Los sellados no llevan estado (siempre son nuevos).
-- =====================================================

alter table public.products
    add column condition text;

-- Los singles que ya existen quedan en Near Mint
update public.products
set condition = 'NM'
where type = 'single'
  and condition is null;

alter table public.products
    add constraint products_condition_check
        check (condition in ('NM', 'LP', 'MP', 'HP', 'DMG')),
    add constraint products_condition_by_type_check
        check (
            (type = 'single' and condition is not null)
            or (type = 'sealed' and condition is null)
        );

comment on column public.products.condition is
    'Estado del single: NM, LP, MP, HP o DMG. NULL en sellados.';

-- =====================================================
-- RPC DEL ADMIN: crear carta + producto con su estado.
-- p_condition va al final con DEFAULT 'NM' para que las
-- llamadas sin él (el frontend publicado) sigan funcionando.
-- Se borra la versión anterior para no dejar dos firmas.
-- =====================================================

drop function if exists public.admin_create_single_product(
    uuid, text, text, text, text, text, jsonb, text, text,
    numeric, integer, numeric, numeric, numeric, boolean
);

create function public.admin_create_single_product(
    p_set_id uuid,
    p_name text,
    p_number text,
    p_rarity text,
    p_image_url text,
    p_description text,
    p_gallery_images jsonb,
    p_sku text,
    p_language text,
    p_price numeric,
    p_weight_grams integer,
    p_length_cm numeric,
    p_width_cm numeric,
    p_height_cm numeric,
    p_active boolean default true,
    p_condition text default 'NM'
)
returns table (card_id uuid, product_id uuid)
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
    v_card_id uuid;
    v_product_id uuid;
    v_condition text := upper(trim(coalesce(p_condition, 'NM')));
begin

    -- =====================================================
    -- SEGURIDAD
    -- =====================================================

    if not public.is_admin() then
        raise exception 'Unauthorized';
    end if;

    -- =====================================================
    -- VALIDACIONES CARTA
    -- =====================================================

    if p_set_id is null then
        raise exception 'Set is required';
    end if;

    if p_name is null or trim(p_name) = '' then
        raise exception 'Card name is required';
    end if;

    -- =====================================================
    -- VALIDACIONES PRODUCTO
    -- =====================================================

    if p_sku is null or trim(p_sku) = '' then
        raise exception 'SKU is required';
    end if;

    if p_language is null or trim(p_language) = '' then
        raise exception 'Language is required';
    end if;

    if v_condition not in ('NM', 'LP', 'MP', 'HP', 'DMG') then
        raise exception 'Invalid condition';
    end if;

    if p_price is null or p_price <= 0 then
        raise exception 'Price must be greater than 0';
    end if;

    if p_weight_grams is null or p_weight_grams <= 0 then
        raise exception 'Weight must be greater than 0';
    end if;

    if p_length_cm is null or p_length_cm <= 0 then
        raise exception 'Length must be greater than 0';
    end if;

    if p_width_cm is null or p_width_cm <= 0 then
        raise exception 'Width must be greater than 0';
    end if;

    if p_height_cm is null or p_height_cm <= 0 then
        raise exception 'Height must be greater than 0';
    end if;

    -- =====================================================
    -- CREAR CARTA
    -- =====================================================

    insert into public.cards (
        set_id,
        name,
        number,
        rarity,
        image_url,
        description
    )
    values (
        p_set_id,
        trim(p_name),
        nullif(trim(p_number), ''),
        nullif(trim(p_rarity), ''),
        nullif(trim(p_image_url), ''),
        nullif(trim(p_description), '')
    )
    returning id
    into v_card_id;

    -- =====================================================
    -- GALERÍA
    -- =====================================================

    if p_gallery_images is not null
       and jsonb_typeof(p_gallery_images) = 'array' then

        insert into public.card_images (
            card_id,
            image_url,
            alt_text,
            sort_order
        )
        select
            v_card_id,
            trim(image_data.image_url),
            trim(p_name) || ' - imagen ' || (image_data.position + 1),
            image_data.position - 1
        from (
            select
                value as image_url,
                ordinality::integer as position
            from jsonb_array_elements_text(p_gallery_images)
                with ordinality
        ) as image_data
        where trim(image_data.image_url) <> ''
          and trim(image_data.image_url)
              is distinct from nullif(trim(p_image_url), '');

    end if;

    -- =====================================================
    -- CREAR PRODUCTO COMERCIAL
    -- =====================================================

    insert into public.products (
        sku,
        type,
        card_id,
        sealed_product_id,
        language,
        condition,
        price,
        stock,
        active,
        weight_grams,
        length_cm,
        width_cm,
        height_cm
    )
    values (
        trim(p_sku),
        'single',
        v_card_id,
        null,
        upper(trim(p_language)),
        v_condition,
        p_price,
        -- El stock siempre empieza en cero.
        0,
        p_active,
        p_weight_grams,
        p_length_cm,
        p_width_cm,
        p_height_cm
    )
    returning id
    into v_product_id;

    -- =====================================================
    -- RESULTADO
    -- =====================================================

    return query
    select v_card_id, v_product_id;

end;
$function$;

-- Mismos permisos que la versión anterior: solo authenticated
-- (la función además exige is_admin()).
revoke execute on function public.admin_create_single_product(
    uuid, text, text, text, text, text, jsonb, text, text,
    numeric, integer, numeric, numeric, numeric, boolean, text
) from public, anon;

grant execute on function public.admin_create_single_product(
    uuid, text, text, text, text, text, jsonb, text, text,
    numeric, integer, numeric, numeric, numeric, boolean, text
) to authenticated;
