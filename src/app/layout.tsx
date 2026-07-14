import type { Metadata } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Özlem Yufka Atakum | El Açması Yufka, Börek ve Hamur İşleri — Samsun",
  description:
    "Atakum, Samsun'da 30 yılı aşkın tecrübeyle her sabah taze üretilen el açması yufka, kadayıf, mantı ve erişte. Ev sofralarına ve 50'den fazla iş ortağına günlük teslimat.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${fraunces.variable} ${workSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
