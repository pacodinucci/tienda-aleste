import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";

import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import MobileCart from "@/components/mobile-cart";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bodega AlEste - Médanos - Argentina",
  description:
    "Bodega productora y comercializadora de vinos de la Provincia de Buenos Aires.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
    >
      <html lang="en">
        <body className={inter.className}>
          {children}
          <Toaster richColors />
          <MobileCart />
        </body>
      </html>
    </ClerkProvider>
  );
}
