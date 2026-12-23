import type { Metadata } from "next";
import { Patrick_Hand, Shantell_Sans } from "next/font/google";
import { ChalkFilters } from "@/components/chalk/ChalkFilters";
import "./globals.css";

const shantellSans = Shantell_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Viskal End Year Party",
  description:
    "Let's close the year together and celebrate another chapter of growth, teamwork, and good vibes at Viskal!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${shantellSans.variable} ${patrickHand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-hand selection:bg-sun/60 selection:text-ink">
        <ChalkFilters />
        {children}
      </body>
    </html>
  );
}
