import type { Metadata } from "next";
import localFont from "next/font/local";
import "./diner.css";

// Self-hosted (OFL-licensed Google Fonts) so builds never depend on a font fetch.
const head = localFont({
  src: "./fonts/Gaegu-700.woff2",
  variable: "--font-head",
  weight: "700",
  display: "swap",
  // Gaegu draws small for its size; scale it so headings keep their layout.
  declarations: [{ prop: "size-adjust", value: "132%" }],
});

const serif = localFont({
  src: "./fonts/Lora.woff2",
  variable: "--font-body",
  weight: "400 600",
  display: "swap",
});

const code = localFont({
  src: "./fonts/SourceCodePro-600.woff2",
  variable: "--font-code",
  weight: "600",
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
    <html lang="en" className={`${head.variable} ${serif.variable} ${code.variable}`}>
      <body>{children}</body>
    </html>
  );
}
