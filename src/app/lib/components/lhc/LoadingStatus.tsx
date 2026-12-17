"use client";

import { useEffect, useState } from "react";

const MESSAGES: ((seconds: number) => string)[] = [
    () => "Awaiting response",
    (seconds) =>
        `${seconds} second${seconds === 1 ? "" : "s"} have elapsed since request submitted`,
    () => "Responses can take up to a minute on cold startup",
];

const CYCLE_MS = 4000;

// Mounted only while a request is in flight, so state starts fresh each time.
export function LoadingStatus() {
    const [index, setIndex] = useState(0);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const start = Date.now();
        const tick = setInterval(
            () => setSeconds(Math.floor((Date.now() - start) / 1000)),
            1000,
        );
        const cycle = setInterval(
            () => setIndex((i) => (i + 1) % MESSAGES.length),
            CYCLE_MS,
        );
        return () => {
            clearInterval(tick);
            clearInterval(cycle);
        };
    }, []);

    return (
        <p
            className="row center"
            style={{ gap: "4px", margin: 0 }}
            role="status"
            aria-live="polite"
        >
            <span key={index} className="loading-message">
                {MESSAGES[index](seconds)}
            </span>
            <span className="animated-ellipsis" aria-hidden="true" />
        </p>
    );
}
