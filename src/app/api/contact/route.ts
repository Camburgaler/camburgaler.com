import nodemailer from "nodemailer";

import { NextRequest, NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 5000;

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
        typeof email !== "string" ||
        !EMAIL_PATTERN.test(email) ||
        typeof message !== "string" ||
        !message.trim() ||
        message.length > MAX_MESSAGE_LENGTH
    ) {
        return NextResponse.json(
            { error: "Invalid name, email, or message" },
            { status: 400 },
        );
    }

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
            replyTo: `"${name.trim()}" <${email}>`,
            subject: `[camburgaler.com] Message from ${name.trim()}`,
            text: [
                "Source: camburgaler.com contact form",
                `Name: ${name.trim()}`,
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
