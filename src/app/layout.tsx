import type { Metadata } from "next";
import { Marcellus, Cormorant_Garamond, Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";
import { LoadingWrapper } from "@/components/LoadingWrapper";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gehna — Indian Folk-Art Inspired Luxury Jewelry",
  description: "Wear the Heritage. Gehna translates India's regional folk-art traditions (Madhubani, Warli, Kalamkari, Gond, Tanjore) into premium wearable jewelry designs.",
  keywords: ["luxury jewelry", "indian folk art", "madhubani", "warli", "kalamkari", "gond", "tanjore", "handcrafted jewelry", "gold jewelry"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${cormorant.variable} ${inter.variable} ${outfit.variable} h-full traditional`}
    >
      <body className="min-h-full flex flex-col transition-colors duration-500">
        <ThemeProvider>
          <CartProvider>
            <LoadingWrapper>
              {children}
            </LoadingWrapper>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
