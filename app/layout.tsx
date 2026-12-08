import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted (OFL-licensed Google Fonts) so builds never depend on a font fetch.
const display = localFont({
  src: "./fonts/BricolageGrotesque.woff2",
  variable: "--font-display",
  weight: "400 800",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "./fonts/DMMono-400.woff2", weight: "400" },
    { path: "./fonts/DMMono-500.woff2", weight: "500" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andynguyen.digital"),
  title: "Andy Nguyen · Product, data & noj cafe",
  description:
    "Andy Nguyen builds products with data and AI, and co-founded noj cafe. Pull up a stool and explore his projects, experience and what he's brewing now.",
  openGraph: {
    title: "Andy Nguyen · Product, data & noj cafe",
    description: "Pull up a stool: projects, experience and what Andy is brewing now.",
    url: "https://andynguyen.digital",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
