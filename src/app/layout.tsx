import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Surendra Bhujel | Backend Developer",
  description:
    "Portfolio of Surendra Bhujel, a backend developer from Pokhara, Nepal, building scalable APIs, authentication flows, and database systems with Node.js, MongoDB, and MySQL.",
  keywords: [
    "Surendra Bhujel",
    "Backend Developer",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Google OAuth",
    "NestJS",
    "Pokhara",
    "Nepal",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}