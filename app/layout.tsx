import type { Metadata } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MN Rising NXT — Start before they tell you to.",
  description:
    "MN Rising NXT connects ambitious Twin Cities high schoolers with Minnesota's professional community. Free mixers, real conversations, a head start.",
  metadataBase: new URL("https://mnrisingnxt.com"),
  openGraph: {
    siteName: "MN Rising NXT",
    type: "website",
    images: [{ url: "/og/home.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} ${jetbrains.variable} font-sans antialiased bg-cream text-ink`}
      >
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
