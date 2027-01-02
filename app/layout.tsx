import type { Metadata } from "next";
import { Geologica, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import PageTransition from "../components/site/PageTransition";

const geologica = Geologica({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-geologica",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Zeeta",
  description:
    "An app to prepare your interviews with professionals, and a headhunting firm in finance, tech and consulting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geologica.variable} ${mono.variable}`}>
      <body>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
