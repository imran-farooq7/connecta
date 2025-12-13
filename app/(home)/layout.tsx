import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "@/app/globals.css";
import { Navigation } from "@/components/home/layout/nav-bar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "ManufacturerConnect | AI-Powered B2B Manufacturing Platform",
  description:
    "Connect brands with verified manufacturers using AI-powered matching",
  keywords: "manufacturing, B2B, AI matching, brands, manufacturers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <Navigation />
        <main className="pt-16 container mx-auto px-4">{children}</main>
      </body>
    </html>
  );
}
