import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Busy | AI Automation & Lead Reactivation",
  description:
    "We help businesses grow with AI-powered automation and intelligent lead reactivation systems that turn dormant contacts into booked calls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
