import type { SupabaseClient } from "npm:@supabase/supabase-js@2";

import { isEmailConfigured, sendEmail } from "./email.ts";
import {
    SHOP_ADDRESS,
    escapeHtml,
    itemName,
    type ItemRow,
} from "./order-email.ts";

// =====================================================
// CORREO "TU PEDIDO VA EN CAMINO"
// Lo pide el admin (función order-shipped-email) al
// marcar el pedido como Enviado, o con "Reenviar correo".
// Mismo diseño que el correo de confirmación.
// =====================================================

interface ShippedOrderRow {
    id: string;
    status: string;
    shipping_provider: string | null;
    shipping_service: string | null;
    shipping_tracking_number: string | null;
    shipping_estimated_days: number | string | null;
    shipping_recipient_name: string | null;
    shipping_address_line1: string | null;
    shipping_address_line2: string | null;
    shipping_city: string | null;
    shipping_state: string | null;
    customer: { full_name: string | null; email: string | null } | null;
}

export type ShippedEmailResult =
    | { sent: true; to: string }
    | {
          sent: false;
          reason: "not_configured" | "no_email" | "not_shipped" | "no_tracking";
      };

const buildEmail = (order: ShippedOrderRow, items: ItemRow[]) => {
    const frontendUrl = (Deno.env.get("FRONTEND_URL") ?? "").replace(/\/$/, "");
    const contactEmail = Deno.env.get("EMAIL_REPLY_TO") ?? Deno.env.get("SMTP_USER") ?? "";

    const code = order.id.slice(0, 8).toUpperCase();
    const orderUrl = `${frontendUrl}/mi-cuenta/pedidos/${order.id}`;
    const name = order.customer?.full_name?.split(" ")[0] ?? "";
    const tracking = order.shipping_tracking_number ?? "";

    const courier = [order.shipping_provider, order.shipping_service]
        .filter(Boolean)
        .join(" · ");

    const eta = order.shipping_estimated_days
        ? `${order.shipping_estimated_days} días hábiles aprox.`
        : "";

    const address = [
        order.shipping_address_line1,
        order.shipping_address_line2,
        order.shipping_city,
        order.shipping_state,
    ]
        .filter(Boolean)
        .join(", ");

    // ---------- HTML (estilos en línea para clientes de correo) ----------

    const cell = "padding:8px 0;border-bottom:1px solid #1f1f2e;";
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
                <td style="${cell}${muted}text-align:right;white-space:nowrap;">x${item.quantity}</td>
            </tr>`
        )
        .join("");

    const html = `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pedido #${code} enviado</title></head>
<body style="margin:0;padding:0;background:#07070d;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#07070d;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0d0d16;border:1px solid #00f0ff55;">
    <tr><td style="height:6px;background:#00f0ff;font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr><td style="padding:28px 28px 8px;">
        <p style="margin:0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:4px;color:#fcee0a;text-transform:uppercase;">NetRunner // Pedido #${code}</p>
        <h1 style="margin:12px 0 0;font-size:28px;line-height:1.1;color:#ffffff;text-transform:uppercase;letter-spacing:1px;">Tu pedido va <span style="color:#00f0ff;">en camino</span></h1>
        <p style="margin:14px 0 0;font-size:15px;line-height:1.6;color:#d1d5db;">${name ? `Hola ${escapeHtml(name)}, y` : "Y"}a despachamos tu pedido. Con el número de seguimiento puedes revisar dónde va en el sitio del courier.</p>
    </td></tr>

    <tr><td style="padding:20px 28px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #fcee0a66;background:#fcee0a0d;">
            <tr><td style="padding:16px;">
                <p style="margin:0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:3px;color:#fcee0a;text-transform:uppercase;">// Número de seguimiento</p>
                <p style="margin:8px 0 0;font-family:'Courier New',monospace;font-size:22px;font-weight:bold;letter-spacing:2px;color:#ffffff;">${escapeHtml(tracking)}</p>
                ${courier ? `<p style="margin:6px 0 0;font-size:14px;${muted}">Courier: <span style="color:#00f0ff;">${escapeHtml(courier)}</span></p>` : ""}
                ${eta ? `<p style="margin:2px 0 0;font-size:14px;${muted}">Plazo estimado: ${escapeHtml(eta)}</p>` : ""}
            </td></tr>
        </table>
    </td></tr>

    <tr><td style="padding:24px 28px 0;">
        <p style="margin:0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:3px;color:#00f0ff;text-transform:uppercase;">// Va para</p>
        <p style="margin:8px 0 0;font-size:14px;line-height:1.6;color:#ffffff;">${escapeHtml(order.shipping_recipient_name ?? "")}</p>
        <p style="margin:2px 0 0;font-size:14px;line-height:1.6;${muted}">${escapeHtml(address)}</p>
    </td></tr>

    <tr><td style="padding:20px 28px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
            ${rows}
        </table>
    </td></tr>

    ${frontendUrl ? `<tr><td style="padding:24px 28px 0;">
        <a href="${orderUrl}" style="display:inline-block;background:#fcee0a;color:#07070d;padding:12px 22px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;text-decoration:none;font-size:14px;">Ver mi pedido</a>
    </td></tr>` : ""}

    <tr><td style="padding:24px 28px 28px;">
        <p style="margin:0;font-size:12px;line-height:1.6;${muted}">Si algo llega con problemas o tienes dudas, responde este correo${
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
        `${name ? `Hola ${name}, y` : "Y"}a despachamos tu pedido.`,
        "",
        `Número de seguimiento: ${tracking}`,
        courier ? `Courier: ${courier}` : "",
        eta ? `Plazo estimado: ${eta}` : "",
        "",
        `Va para: ${order.shipping_recipient_name ?? ""}, ${address}`,
        "",
        ...items.map((item) => `- ${itemName(item)} x${item.quantity}`),
        "",
        frontendUrl ? `Ver tu pedido: ${orderUrl}` : "",
        "",
        `NetRunner · ${SHOP_ADDRESS}`,
    ]
        .filter((line, index, all) => line !== "" || all[index - 1] !== "")
        .join("\n");

    return {
        subject: `Tu pedido #${code} va en camino · NetRunner`,
        html,
        text,
    };
};

// =====================================================
// ENVÍO (lanza error si falla, para avisarle al admin)
// =====================================================

export const sendOrderShippedEmail = async (
    supabaseAdmin: SupabaseClient,
    orderId: string
): Promise<ShippedEmailResult> => {
    if (!isEmailConfigured()) {
        console.warn("Shipped email skipped: email secrets not configured");
        return { sent: false, reason: "not_configured" };
    }

    const { data: order, error: orderError } = await supabaseAdmin
        .from("orders")
        .select(`
            id,
            status,
            shipping_provider,
            shipping_service,
            shipping_tracking_number,
            shipping_estimated_days,
            shipping_recipient_name,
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

    const typedOrder = order as unknown as ShippedOrderRow;

    if (typedOrder.status !== "shipped") {
        return { sent: false, reason: "not_shipped" };
    }

    if (!typedOrder.shipping_tracking_number?.trim()) {
        return { sent: false, reason: "no_tracking" };
    }

    const to = typedOrder.customer?.email;

    if (!to) {
        return { sent: false, reason: "no_email" };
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

    await sendEmail({
        to,
        ...buildEmail(typedOrder, (items ?? []) as unknown as ItemRow[]),
    });

    console.log("Order shipped email sent", { orderId });

    return { sent: true, to };
};
