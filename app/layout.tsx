import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "AryanBakery — Artisanal 72-Layer Croissants",
  description:
    "Experience the 72-layer artisan croissant at AryanBakery. Hand-laminated Normandy butter, slow-fermented for shatter-crisp perfection.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} font-sans antialiased bg-[#0e0a08]`}
      suppressHydrationWarning
    >
      <body
        className="bg-[#0e0a08] text-white selection:bg-[#c89b63] selection:text-[#140b07] font-sans"
        suppressHydrationWarning
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
