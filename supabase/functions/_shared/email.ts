import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

// =====================================================
// ENVÍO DE CORREOS
// - Si existe RESEND_API_KEY, usa Resend (requiere
//   dominio propio verificado en Resend).
// - Si no, usa SMTP (hoy: Gmail con contraseña de
//   aplicación, puerto 465; Supabase bloquea 25 y 587).
//
// Secrets:
//   EMAIL_FROM     "NetRunner <netrunnerstcg@gmail.com>"
//   SMTP_USER      netrunnerstcg@gmail.com
//   SMTP_PASSWORD  contraseña de aplicación de Google
//   SMTP_HOST      opcional, por defecto smtp.gmail.com
//   SMTP_PORT      opcional, por defecto 465
//   EMAIL_REPLY_TO opcional
//   RESEND_API_KEY opcional (cuando haya dominio .cl)
// =====================================================

export interface EmailMessage {
    to: string;
    subject: string;
    html: string;
    text: string;
}

export const isEmailConfigured = () =>
    Boolean(
        Deno.env.get("EMAIL_FROM") &&
            (Deno.env.get("RESEND_API_KEY") ||
                (Deno.env.get("SMTP_USER") &&
                    Deno.env.get("SMTP_PASSWORD")))
    );

const sendWithResend = async (
    apiKey: string,
    from: string,
    replyTo: string | undefined,
    message: EmailMessage
) => {
    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from,
            to: [message.to],
            subject: message.subject,
            html: message.html,
            text: message.text,
            ...(replyTo ? { reply_to: replyTo } : {}),
        }),
    });

    if (!response.ok) {
        throw new Error(
            `Resend error ${response.status}: ${await response.text()}`
        );
    }
};

const sendWithSmtp = async (
    from: string,
    replyTo: string | undefined,
    message: EmailMessage
) => {
    const client = new SMTPClient({
        connection: {
            hostname: Deno.env.get("SMTP_HOST") ?? "smtp.gmail.com",
            port: Number(Deno.env.get("SMTP_PORT") ?? 465),
            tls: true,
            auth: {
                username: Deno.env.get("SMTP_USER")!,
                password: Deno.env.get("SMTP_PASSWORD")!,
            },
        },
    });

    try {
        await client.send({
            from,
            to: message.to,
            replyTo,
            subject: message.subject,
            content: message.text,
            html: message.html,
        });
    } finally {
        await client.close();
    }
};

export const sendEmail = async (message: EmailMessage) => {
    const from = Deno.env.get("EMAIL_FROM");

    if (!from) {
        throw new Error("Missing EMAIL_FROM");
    }

    const replyTo = Deno.env.get("EMAIL_REPLY_TO") || undefined;
    const resendKey = Deno.env.get("RESEND_API_KEY");

    if (resendKey) {
        await sendWithResend(resendKey, from, replyTo, message);
    } else {
        await sendWithSmtp(from, replyTo, message);
    }
};
