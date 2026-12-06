import "./globals.css";
import { Fraunces, Manrope } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Huurbaken | Wij kopen verhuurde woningen · We buy rented homes",
  description:
    "Huurbaken koopt verhuurde woningen en gebouwen rechtstreeks van eigenaren. / Huurbaken buys rented homes and buildings directly from owners.",
     other: {
    google: "notranslate",
  },
};

export const viewport = {
  themeColor: "#0F2A24",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl" 
    translate="no"
    className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased">
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}