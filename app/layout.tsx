import type { Metadata, Viewport } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-chakra",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Revanth P | Cloud Reliability Engineer",
  description:
    "Cloud Reliability Engineer at Searce. Keeping client cloud environments secure, stable, and cost-efficient.",
};

export const viewport: Viewport = {
  themeColor: "#040408",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${chakra.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}