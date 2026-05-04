import type { Metadata } from "next";
import { Manrope, Noto_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { StickyCTA } from "@/components/ui/StickyCTA";
import { ExitIntentModal } from "@/components/ui/ExitIntentModal";
import { QuoteProvider } from "@/components/providers/QuoteProvider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: '--font-sans',
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: "OPPÔLIA WOODWORTHS KENYA | Luxury Custom Home Solutions",
  description: "Experience luxury living with OPPÔLIA WOODWORTHS. We offer premium kitchen cabinets, bedroom-wardrobes, bathroom vanities, and whole-home custom solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className={`${manrope.variable} ${notoSerif.variable} font-sans min-h-screen flex flex-col`}>
        <QuoteProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <StickyCTA />
          <ExitIntentModal />
        </QuoteProvider>
      </body>
    </html>
  );
}
