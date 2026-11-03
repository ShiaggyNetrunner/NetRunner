import type { SupabaseClient } from "npm:@supabase/supabase-js@2";

import { isEmailConfigured, sendEmail, type EmailMessage } from "./email.ts";

// =====================================================
// CORREO DE CONFIRMACIÓN DEL PEDIDO
// Ley 19.496 art. 12 A: confirmar la compra por escrito
// con su detalle. Se llama desde applyFlowStatus cuando
// el pago queda aprobado. Sale una sola vez por pedido:
// se "reclama" con confirmation_email_sent_at y, si el
// envío falla, se libera para que el próximo aviso de
// Flow (o flow-return) lo reintente.
// Nunca lanza errores: un correo fallido no debe romper
// la confirmación del pago.
// =====================================================

export const SHOP_ADDRESS = "Concepción, Región del Biobío, Chile";

interface OrderRow {
    id: string;
    created_at: string;
    paid_at: string | null;
    total_amount: number | string;
    shipping_amount: number | string | null;
    shipping_service: string | null;
    shipping_estimated_days: number | string | null;
    shipping_recipient_name: string | null;
    shipping_recipient_phone: string | null;
    shipping_address_line1: string | null;
    shipping_address_line2: string | null;
    shipping_city: string | null;
    shipping_state: string | null;
    customer: { full_name: string | null; email: string | null } | null;
}

export interface ItemRow {
    quantity: number;
    price: number | string;
    product: {
        language: string | null;
        card: { name: string | null } | null;
        sealed_product: { name: string | null } | null;
    } | null;
}

export const clp = (value: number | string | null | undefined) =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(Number(value ?? 0));

export const escapeHtml = (value: string) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

export const formatDate = (iso: string) =>
    new Intl.DateTimeFormat("es-CL", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "America/Santiago",
    }).format(new Date(iso));

export const itemName = (item: ItemRow) =>
    item.product?.card?.name ??
    item.product?.sealed_product?.name ??
    "Producto";

// =====================================================
// PLANTILLA
// =====================================================

const buildEmail = (order: OrderRow, items: ItemRow[]) => {
    const frontendUrl = (Deno.env.get("FRONTEND_URL") ?? "").replace(/\/$/, "");
    const contactEmail = Deno.env.get("EMAIL_REPLY_TO") ?? Deno.env.get("SMTP_USER") ?? "";

    const code = order.id.slice(0, 8).toUpperCase();
    const orderUrl = `${frontendUrl}/mi-cuenta/pedidos/${order.id}`;
    const name = order.customer?.full_name?.split(" ")[0] ?? "";
    const date = formatDate(order.paid_at ?? order.created_at);

    const subtotal = items.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    const address = [
        order.shipping_address_line1,
        order.shipping_address_line2,
        order.shipping_city,
        order.shipping_state,
    ]
        .filter(Boolean)
        .join(", ");

    const shippingLine = [
        order.shipping_service,
        order.shipping_estimated_days
            ? `${order.shipping_estimated_days} días hábiles aprox.`
            : null,
    ]
        .filter(Boolean)
        .join(" · ");

    // ---------- HTML (estilos en línea para clientes de correo) ----------

    const cell = "padding:10px 0;border-bottom:1px solid #1f1f2e;";
    const muted = "color:#9ca3af;";

    const rows = items
        .map(
            (item) => `
            <tr>
                <td style="${cell}color:#ffffff;">${escapeHtml(itemName(item))}${
                    item.product?.language
                        ? ` <span style="${muted}font-size:12px;">(${escapeHtml(item.product.language)})</span>`
                        : ""
                }</td>
                <td style="${cell}${muted}text-align:center;white-space:nowrap;">x${item.quantity}</td>
                <td style="${cell}color:#ffffff;text-align:right;white-space:nowrap;">${clp(Number(item.price) * item.quantity)}</td>
            </tr>`
        )
        .join("");

    const html = `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pedido #${code}</title></head>
<body style="margin:0;padding:0;background:#07070d;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#07070d;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0d0d16;border:1px solid #00f0ff55;">
    <tr><td style="height:6px;background:#fcee0a;font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr><td style="padding:28px 28px 8px;">
        <p style="margin:0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:4px;color:#fcee0a;text-transform:uppercase;">NetRunner // Pedido #${code}</p>
        <h1 style="margin:12px 0 0;font-size:28px;line-height:1.1;color:#ffffff;text-transform:uppercase;letter-spacing:1px;">Pago <span style="color:#fcee0a;">confirmado</span></h1>
        <p style="margin:14px 0 0;font-size:15px;line-height:1.6;color:#d1d5db;">${name ? `Hola ${escapeHtml(name)}, r` : "R"}ecibimos tu pago. Estamos preparando tu pedido y te avisaremos cuando lo despachemos.</p>
        <p style="margin:6px 0 0;font-family:'Courier New',monospace;font-size:12px;${muted}">&gt; ${escapeHtml(date)}</p>
    </td></tr>

    <tr><td style="padding:20px 28px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
            ${rows}
            <tr><td colspan="2" style="padding:10px 0 0;${muted}">Subtotal</td><td style="padding:10px 0 0;color:#ffffff;text-align:right;">${clp(subtotal)}</td></tr>
            <tr><td colspan="2" style="padding:6px 0 0;${muted}">Envío</td><td style="padding:6px 0 0;color:#ffffff;text-align:right;">${clp(order.shipping_amount)}</td></tr>
            <tr><td colspan="2" style="padding:12px 0 0;color:#fcee0a;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">Total pagado</td><td style="padding:12px 0 0;color:#fcee0a;font-weight:bold;font-size:18px;text-align:right;">${clp(order.total_amount)}</td></tr>
        </table>
    </td></tr>

    <tr><td style="padding:24px 28px 0;">
        <p style="margin:0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:3px;color:#00f0ff;text-transform:uppercase;">// Envío</p>
        <p style="margin:8px 0 0;font-size:14px;line-height:1.6;color:#ffffff;">${escapeHtml(order.shipping_recipient_name ?? "")}${
            order.shipping_recipient_phone ? ` · ${escapeHtml(order.shipping_recipient_phone)}` : ""
        }</p>
        <p style="margin:2px 0 0;font-size:14px;line-height:1.6;${muted}">${escapeHtml(address)}</p>
        ${shippingLine ? `<p style="margin:2px 0 0;font-size:14px;line-height:1.6;${muted}">Chilenvíos · ${escapeHtml(shippingLine)}</p>` : ""}
    </td></tr>

    ${frontendUrl ? `<tr><td style="padding:24px 28px 0;">
        <a href="${orderUrl}" style="display:inline-block;background:#fcee0a;color:#07070d;padding:12px 22px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;text-decoration:none;font-size:14px;">Ver mi pedido</a>
    </td></tr>` : ""}

    <tr><td style="padding:24px 28px 0;">
        <p style="margin:0;padding:12px;font-size:12px;line-height:1.6;${muted}border:1px solid #ff2a6d55;background:#ff2a6d0f;">
            <span style="color:#ff2a6d;">Sin derecho a retracto.</span> Los productos con falla tienen garantía legal de 6 meses${
                frontendUrl
                    ? ` (<a href="${frontendUrl}/cambios-y-devoluciones" style="color:#00f0ff;">ver política</a>)`
                    : ""
            }. Esta compra se rige por nuestros${
                frontendUrl
                    ? ` <a href="${frontendUrl}/terminos-y-condiciones" style="color:#00f0ff;">Términos y condiciones</a>`
                    : " Términos y condiciones"
            }.
        </p>
    </td></tr>

    <tr><td style="padding:24px 28px 28px;">
        <p style="margin:0;font-size:12px;line-height:1.6;${muted}">¿Dudas? Responde este correo${
            contactEmail ? ` o escríbenos a <span style="color:#ffffff;">${escapeHtml(contactEmail)}</span>` : ""
        }.</p>
        <p style="margin:10px 0 0;font-family:'Courier New',monospace;font-size:11px;color:#6b7280;">NetRunner · ${SHOP_ADDRESS}</p>
    </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

    // ---------- Texto plano ----------

    const text = [
        `NetRunner - Pedido #${code}`,
        "",
        `${name ? `Hola ${name}, r` : "R"}ecibimos tu pago (${date}). Estamos preparando tu pedido.`,
        "",
        ...items.map(
            (item) =>
                `- ${itemName(item)} x${item.quantity}: ${clp(Number(item.price) * item.quantity)}`
        ),
        "",
        `Subtotal: ${clp(subtotal)}`,
        `Envío: ${clp(order.shipping_amount)}`,
        `Total pagado: ${clp(order.total_amount)}`,
        "",
        `Envío a: ${order.shipping_recipient_name ?? ""}, ${address}`,
        shippingLine ? `Chilenvíos: ${shippingLine}` : "",
        frontendUrl ? `Ver tu pedido: ${orderUrl}` : "",
        "",
        "Sin derecho a retracto. Los productos con falla tienen garantía legal de 6 meses.",
        frontendUrl ? `Términos y condiciones: ${frontendUrl}/terminos-y-condiciones` : "",
        "",
        `NetRunner · ${SHOP_ADDRESS}`,
    ]
        .filter((line, index, all) => line !== "" || all[index - 1] !== "")
        .join("\n");

    return {
        subject: `Pedido #${code} confirmado · NetRunner`,
        html,
        text,
    };
};

// =====================================================
// ARMAR EL CORREO DE UN PEDIDO (null si no hay correo)
// =====================================================

export const buildOrderConfirmationEmail = async (
    supabaseAdmin: SupabaseClient,
    orderId: string
): Promise<EmailMessage | null> => {
    const { data: order, error: orderError } = await supabaseAdmin
        .from("orders")
        .select(`
            id,
            created_at,
            paid_at,
            total_amount,
            shipping_amount,
            shipping_service,
            shipping_estimated_days,
            shipping_recipient_name,
            shipping_recipient_phone,
            shipping_address_line1,
            shipping_address_line2,
            shipping_city,
            shipping_state,
            customer:customers!orders_customer_id_fkey (
                full_name,
                email
            )
        `)
        .eq("id", orderId)
        .single();

    if (orderError) {
        throw orderError;
    }

    const { data: items, error: itemsError } = await supabaseAdmin
        .from("order_items")
        .select(`
            quantity,
            price,
            product:products!order_items_product_id_fkey (
                language,
                card:cards!products_card_id_fkey ( name ),
                sealed_product:sealed_products!products_sealed_product_id_fkey ( name )
            )
        `)
        .eq("order_id", orderId);

    if (itemsError) {
        throw itemsError;
    }

    const typedOrder = order as unknown as OrderRow;
    const to = typedOrder.customer?.email;

    if (!to) {
        return null;
    }

    return {
        to,
        ...buildEmail(typedOrder, (items ?? []) as unknown as ItemRow[]),
    };
};

// =====================================================
// ENVÍO (UNA VEZ POR PEDIDO)
// =====================================================

export const sendOrderConfirmationOnce = async (
    supabaseAdmin: SupabaseClient,
    orderId: string
) => {
    if (!isEmailConfigured()) {
        console.warn("Order email skipped: email secrets not configured");
        return;
    }

    try {
        const { data: claimed, error: claimError } = await supabaseAdmin
            .from("orders")
            .update({ confirmation_email_sent_at: new Date().toISOString() })
            .eq("id", orderId)
            .is("confirmation_email_sent_at", null)
            .select("id")
            .maybeSingle();

        if (claimError) {
            throw claimError;
        }

        // Ya enviado (o lo está enviando otra llamada).
        if (!claimed) {
            return;
        }

        try {
            const email = await buildOrderConfirmationEmail(supabaseAdmin, orderId);

            if (!email) {
                console.warn("Order email skipped: customer has no email", { orderId });
                return;
            }

            await sendEmail(email);

            console.log("Order confirmation email sent", { orderId });
        } catch (error) {
            // Liberar el reclamo para reintentar en el próximo aviso.
            await supabaseAdmin
                .from("orders")
                .update({ confirmation_email_sent_at: null })
                .eq("id", orderId);

            throw error;
        }
    } catch (error) {
        console.error("Order confirmation email failed:", { orderId, error });
    }
};
