import { Permanent_Marker, Work_Sans } from "next/font/google";

export const workSans = Work_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-work-sans",
  display: "swap",
});

export const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
  display: "swap",
});

export const fontClasses = `${workSans.variable} ${permanentMarker.variable}`;
