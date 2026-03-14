import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BT — Baba Traders | Bike Spare Parts",
  description: "Baba Traders — Your trusted shop for genuine bike spare parts, tyres, batteries, helmets and service. Located at Kalwacherla, Opp IOC Petrol Pump.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white antialiased">{children}</body>
    </html>
  );
}
