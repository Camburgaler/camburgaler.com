"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
    const [open, setOpen] = useState<boolean>(false);
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState<string>("");

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("sending");
        setError("");

        const form = e.currentTarget;
        const data = new FormData(form);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: data.get("name"),
                    email: data.get("email"),
                    message: data.get("message"),
                }),
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(
                    body.error ?? `Request failed (status ${res.status})`,
                );
            }
            setStatus("sent");
            form.reset();
        } catch (err) {
            setStatus("error");
            setError(err instanceof Error ? err.message : "Failed to send");
        }
    }

    if (!open) {
        return (
            <button
                type="button"
                onClick={() => setOpen(true)}
                style={{ width: "100%" }}
            >
                Email me
            </button>
        );
    }

    return (
        <form
            onSubmit={onSubmit}
            className="column"
            style={{ gap: "10px", width: "100%", maxWidth: "700px" }}
        >
            <input
                name="name"
                type="text"
                placeholder="Your name"
                required
                maxLength={200}
                style={{ padding: "0.5rem" }}
            />
            <input
                name="email"
                type="email"
                placeholder="Your email"
                required
                maxLength={200}
                style={{ padding: "0.5rem" }}
            />
            <textarea
                name="message"
                placeholder="Your message"
                required
                maxLength={5000}
                rows={6}
                style={{ padding: "0.5rem", resize: "vertical" }}
            />
            <span style={{ display: "flex", gap: "10px" }}>
                <button type="submit" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : "Send"}
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setOpen(false);
                        setStatus("idle");
                        setError("");
                    }}
                >
                    Cancel
                </button>
            </span>
            {status === "sent" && (
                <p role="status">
                    Message sent — thank you! I&apos;ll get back to you.
                </p>
            )}
            {status === "error" && <p role="alert">Failed: {error}</p>}
        </form>
    );
}
