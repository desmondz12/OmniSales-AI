import type { Metadata } from "next";
import "./globals.css";
import { PostHogProvider } from "@/components/providers/posthog-provider";

export const metadata: Metadata = {
  title: "Kairozi — Transformez vos conversations en recettes encaissées",
  description:
    "Transformez vos conversations en recettes encaissées. Plateforme IA de vente, CRM et recouvrement omnicanal (WhatsApp, Instagram, Messenger, TikTok, Telegram) pour le Cameroun et l'Afrique Centrale.",
  icons: {
    icon: [
      { url: "/brand/kairozi-icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/brand/kairozi-icon.png",
    apple: "/brand/kairozi-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body
        className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased"
        suppressHydrationWarning
      >
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
