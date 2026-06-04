import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Leap",
  description:
    "Track real-time stock prices, get personalized alerts and insights, and make informed investment decisions with Leap.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="dark  " lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased  bg-gradient-to-tl from-[#000000] via-[#010d34] to-[#010112] `}
      >
        {children}
      </body>
    </html>
  );
}
