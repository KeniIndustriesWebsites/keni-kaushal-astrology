import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaushal Astrology | Vedic Astrology & Vastu Guidance",
  description: "Personal astrology, kundli, vastu and spiritual guidance from Kaushal Astrology in Rupnagar, Punjab.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
