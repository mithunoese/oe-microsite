import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenExchange — Virtual & Hybrid Event Platform",
  description:
    "Professionally managed virtual & hybrid event platform + services. Proprietary tech AND a dedicated human team.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
