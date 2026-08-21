import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northline Outdoor Co. | Landscaping & Outdoor Services",
  description:
    "Thoughtful landscaping, outdoor design, and dependable property care for beautiful spaces built around home.",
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