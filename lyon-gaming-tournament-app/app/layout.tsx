import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lyon Gaming – Tournaments",
  description: "Admin-hosted esports tournaments with token entry.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
