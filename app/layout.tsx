import type { Metadata, Viewport } from "next";
import { Anek_Telugu } from "next/font/google";
import "./globals.css";

const anek = Anek_Telugu({
  subsets: ["latin", "telugu"],
  variable: "--font-anek",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TechBoost Telugu — Learn tech in Telugu",
  description:
    "TechBoost Telugu teaches coding, AI, and career skills in Telugu, with clear lessons and hands-on projects.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="te" className={`${anek.variable} bg-ink`}>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
