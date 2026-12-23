import type { Metadata } from "next";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE INTERNATIONAL POST | Read online latest news and articles from Nepal",
  description:
    "Nepal's largest English daily — Without Fear or Favour. Breaking news, analysis, opinion, politics, valley, money, sports, and culture & lifestyle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#111111] antialiased">
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
