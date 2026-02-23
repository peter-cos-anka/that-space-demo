import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Image from "next/image";
import "./globals.css";
import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thật Space — A Private Community for Women",
  description:
    "A private space for Vietnamese women to connect, grow, and discover through community, horoscope readings, and meaningful connections.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#F5F0E8] text-[#5C3D2E] font-[family-name:var(--font-inter)]">
        <Navbar />
        <main>{children}</main>
        <footer className="bg-[#5C3D2E] text-[#F5F0E8] py-10 mt-16">
          <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4">
            <Image src="/logo.jpg" alt="Thật Space" width={56} height={56} className="rounded-full object-cover border-2 border-[#C4A882]" />
            <p className="font-[family-name:var(--font-playfair)] text-lg">Thật Space</p>
            <p className="text-sm text-[#C4A882]">A private space for women to connect, grow, and discover.</p>
            <p className="text-xs text-[#C4A882] mt-2">© 2024 Thật Space. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
