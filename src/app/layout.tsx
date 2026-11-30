import type { Metadata } from "next";
import { Unbounded, Onest } from "next/font/google";
import "./globals.css";
const unbounded = Unbounded({
    subsets: ["latin", "cyrillic"],
    variable: "--font-unbounded",
});
const onest = Onest({
    subsets: ["latin", "cyrillic"],
    variable: "--font-onest",
});
export const metadata: Metadata = {
    title: "Нурислам Миванчин — Frontend-разработчик",
    description:
        "Frontend-разработчик (React, Next.js, TypeScript). Алматы, удалённо.",
    openGraph: {
        title: "Нурислам Миванчин — Frontend-разработчик",
        description: "React, Next.js, TypeScript. Открыт к предложениям.",
        type: "website",
    },
};
export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru" data-theme="dark">
            <body
                className={`${unbounded.variable} ${onest.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
