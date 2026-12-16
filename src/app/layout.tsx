import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Cameron Chrobocinski",
    description:
        "Personal website of Cameron Chrobocinski, a junior software engineer at USAA living in Bryan, Texas. Projects and contact info.",
    openGraph: {
        title: "Cameron Chrobocinski",
        description:
            "Personal website of Cameron Chrobocinski, a junior software engineer at USAA living in Bryan, Texas.",
        url: "https://camburgaler.com",
        siteName: "camburgaler.com",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=Roboto:wght@400;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body
                className="column separate"
                style={{ padding: "2%", gap: "15px" }}
            >
                {children}
            </body>
        </html>
    );
}
