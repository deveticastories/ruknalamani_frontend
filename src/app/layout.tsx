import type { Metadata } from "next";
import { Inter, Manrope, Sora, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rukn Al Amani General Trading LLC",
  description:
    "Supplier of Marine, Truck & Trailer, Light Vehicle, Engine, Excavator, Crane and Industrial spare parts with global sourcing and fast delivery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sourceSans.variable} ${sora.variable} ${inter.variable} ${manrope.variable} antialiased`}
    >
      <body className="relative bg-white font-sans text-black">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
