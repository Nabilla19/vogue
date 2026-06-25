import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vogue Hunters | Modern Fashion E-Commerce",
  description: "Discover the latest trends in fashion and style.",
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
