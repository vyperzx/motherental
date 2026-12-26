import type { Metadata } from "next";
import { Averia_Serif_Libre } from "next/font/google";
import "./globals.css";

const averia = Averia_Serif_Libre({
  variable: "--font-averia",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  // The title is set in HoopGallery, because it changes with the language.
  description:
    "Rooms for single women, five minutes' walk from LRT Damai. RM 500 a month per room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${averia.variable} font-serif antialiased`}>{children}</body>
    </html>
  );
}
