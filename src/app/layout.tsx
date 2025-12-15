import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Email Sender",
  description: "A simple email sender application using Next.js and Nodemailer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
