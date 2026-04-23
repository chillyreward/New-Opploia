import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OPPOLIA Woodworths Kenya | High-End Custom Home Solutions",
  description: "Experience luxury living with OPPOLIA Kenya. We offer premium kitchen cabinets, wardrobes, bathroom vanities, and whole-home custom solutions.",
  keywords: "Oppolia Kenya, Woodworths Kenya, Luxury Kitchens Nairobi, Custom Wardrobes Kenya, Interior Design Nairobi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
