import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { FixedJoinButton } from "@/components/FixedJoinButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Absolute Fitness | Train Hard. Stay Strong.",
  description: "Achieve your dream physique with expert trainers, personalized workout plans, AI-powered fitness guidance, and premium gym facilities.",
  keywords: ["gym", "fitness", "bodybuilding", "workout", "AI fitness coach", "trainers", "Absolute Fitness"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} dark scroll-smooth`}>
      <body className="font-sans bg-[#08070D] text-[#E7DBEF] antialiased selection:bg-[#A855F7] selection:text-white min-h-screen overflow-x-hidden relative">
        {children}
        {/* Globally Fixed Join Now Button */}
        <FixedJoinButton />
      </body>
    </html>
  );
}

