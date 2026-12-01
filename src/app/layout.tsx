import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carewell | Patient Portal",
  description: "A secure patient portal demo",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
