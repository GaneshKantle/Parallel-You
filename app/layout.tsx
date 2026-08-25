import { Geist, Instrument_Serif } from "next/font/google";
import type { Metadata } from "next";
import { GrainOverlay } from "@/components/atmosphere/GrainOverlay";
import { SoftLight } from "@/components/atmosphere/SoftLight";
import { StarField } from "@/components/atmosphere/StarField";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Parallel You",
  description:
    "Somewhere in the world, another life began around the same moment as yours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-void font-sans text-parchment">
        <StarField />
        <SoftLight />
        <GrainOverlay />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-void focus:px-3 focus:py-2 focus:text-starlight"
        >
          Skip to content
        </a>
        <div id="content" className="relative z-10">
          <MotionProvider>{children}</MotionProvider>
        </div>
      </body>
    </html>
  );
}
