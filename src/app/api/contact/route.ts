import nodemailer from "nodemailer";

import { NextRequest, NextResponse } from "next/server";

const MAX_NAME_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;

function isValidEmail(email: string): boolean {
    if (email.length > 254 || /\s/.test(email)) return false;
    const at = email.indexOf("@");
    if (at <= 0 || at !== email.lastIndexOf("@")) return false;
    const domain = email.slice(at + 1);
    const dot = domain.lastIndexOf(".");
    return dot > 0 && dot < domain.length - 1;
}

export async function POST(req: NextRequest) {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const { name, email, message } = (body ?? {}) as Record<string, unknown>;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        name.length > MAX_NAME_LENGTH ||
        typeof email !== "string" ||
        !isValidEmail(email) ||
        typeof message !== "string" ||
        !message.trim() ||
        message.length > MAX_MESSAGE_LENGTH
    ) {
        return NextResponse.json(
            { error: "Invalid name, email, or message" },
            { status: 400 },
        );
    }

    // Header-safe: strip CR/LF so user input can't inject extra mail headers
    const safeName = name.trim().replace(/[\r\n]+/g, " ");

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_EMAIL } =
        process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_EMAIL) {
        return NextResponse.json(
            { error: "Email is not configured on the server" },
            { status: 503 },
        );
    }

    const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT ?? 587),
        secure: Number(SMTP_PORT ?? 587) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    try {
        await transporter.sendMail({
            from: `"camburgaler.com contact form" <${SMTP_USER}>`,
            to: CONTACT_EMAIL,
            replyTo: `"${safeName}" <${email}>`,
            subject: `[camburgaler.com] Message from ${safeName}`,
            text: [
                "Source: camburgaler.com contact form",
                `Name: ${safeName}`,
                `Email: ${email}`,
                "",
                message.trim(),
            ].join("\n"),
        });
    } catch (e) {
        console.error("Failed to send contact email:", e);
        return NextResponse.json(
            { error: "Failed to send email" },
            { status: 502 },
        );
    }

    return NextResponse.json({ ok: true });
}
