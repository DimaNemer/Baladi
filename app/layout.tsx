import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "Baladi بلدي — Smart Community Operations Platform",
  description:
    "Report local issues, follow every update and see how your municipality, NGOs and neighbours respond — together, in Arabic or English, even on a weak connection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${ibmArabic.variable}`}
    >
      <body className="min-h-screen bg-[#FAF6EE] text-[#182620] font-sans antialiased selection:bg-[#144A33]/15 selection:text-[#144A33]">
        {children}
      </body>
    </html>
  );
}
