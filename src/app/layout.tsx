import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Abdul Aowal Asif — Full-Stack & Mobile Developer",
  description: "Portfolio of Abdul Aowal Asif, a full-stack and mobile developer specialising in Flutter, React, and Node.js.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}