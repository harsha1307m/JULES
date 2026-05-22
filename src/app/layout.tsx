import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Luxury Boutique | Sarees, Dresses, Frocks, Blouses & Custom Stitching",
  description: "Discover luxury boutique fashion. Premium pre-stitched clothing, custom tailoring, designer sarees, dresses, frocks, and blouses.",
  openGraph: {
    title: "Luxury Boutique | Premium Fashion & Tailoring",
    description: "Discover luxury boutique fashion, custom tailoring, and premium pre-stitched clothing.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
