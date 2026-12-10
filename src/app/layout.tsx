import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalmio — Projects, people, in sync",
  description:
    "A calmer workspace for managing your projects, people, phases, and teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
