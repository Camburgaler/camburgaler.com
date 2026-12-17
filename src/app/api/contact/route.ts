import { NextRequest, NextResponse } from "next/server";

const MAX_NAME_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;

const RESEND_API_URL = "https://api.resend.com/emails";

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

    const { RESEND_API_KEY, CONTACT_FROM, CONTACT_EMAIL } = process.env;
    if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_EMAIL) {
        return NextResponse.json(
            { error: "Email is not configured on the server" },
            { status: 503 },
        );
    }

    try {
        const res = await fetch(RESEND_API_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${RESEND_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: `camburgaler.com contact form <${CONTACT_FROM}>`,
                to: CONTACT_EMAIL,
                reply_to: email,
                subject: `[camburgaler.com] Message from ${safeName}`,
                text: [
                    "Source: camburgaler.com contact form",
                    `Name: ${safeName}`,
                    `Email: ${email}`,
                    "",
                    message.trim(),
                ].join("\n"),
            }),
        });
        if (!res.ok) {
            const errBody = await res.json().catch(() => ({}));
            console.error("Resend API error:", res.status, errBody);
            throw new Error(`Resend API responded with status ${res.status}`);
        }
    } catch (e) {
        console.error("Failed to send contact email:", e);
        return NextResponse.json(
            { error: "Failed to send email" },
            { status: 502 },
        );
    }

    return NextResponse.json({ ok: true });
}
