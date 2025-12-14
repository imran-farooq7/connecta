import { Poppins } from "next/font/google";
import "@/app/globals.css";
import { Metadata } from "next";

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
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
