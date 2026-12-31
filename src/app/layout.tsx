import type { Metadata } from "next";
import "./globals.css";
import { PostHogProvider } from "@/components/providers/posthog-provider";

export const metadata: Metadata = {
  title: "Kairozi: Run your business. Let Kairozi run your online presence.",
  description:
    "You get six dedicated AI agents for WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn. Dan checks on all six and sends you one clear Morning Brief every day.",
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
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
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
        className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0071E3]/20 selection:text-[#0071E3]"
        suppressHydrationWarning
      >
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
