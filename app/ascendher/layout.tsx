import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ascendher — AI-Powered Coaching for the Woman Becoming Her Next Self",
  description:
    "Ascendher is your private AI life coach: personalized growth plans, 24/7 reflection, and gentle accountability that move with your real life. Join the founding waitlist.",
  openGraph: {
    title: "Ascendher — AI-Powered Coaching for Women",
    description:
      "Your private AI life coach. Personalized growth plans, 24/7 reflection, and gentle accountability. Join the founding waitlist.",
    type: "website",
  },
};

export default function AscendherLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${fraunces.variable} ${hanken.variable} ascendher-root font-hanken bg-ascend-ink text-ascend-cream antialiased`}
    >
      {children}
    </div>
  );
}
