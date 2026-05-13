import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/layout/LoadingScreen";
import CustomCursor from "@/components/layout/CustomCursor";

export const metadata: Metadata = {
  title: "Zenvy Cafe — Where Every Sip Tells a Story",
  description:
    "Experience the art of perfect flavor at Zenvy Cafe, Karachi. A symphony of Pakistani warmth, Italian elegance, Chinese tradition, and Turkish heritage — 100% Halal Certified.",
  keywords: [
    "Zenvy Cafe",
    "Karachi cafe",
    "halal restaurant",
    "Pakistani food",
    "Italian food",
    "Turkish food",
    "Chinese food",
    "DHA Karachi",
  ],
  openGraph: {
    title: "Zenvy Cafe — Where Every Sip Tells a Story",
    description:
      "A world-class multicultural dining experience in Karachi. 100% Halal. Book a table today.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <LoadingScreen />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
