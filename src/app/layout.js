import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Intro from "./components/Intro";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://www.sdasites.ca"),
  title: {
    default: "SDASites | Professional Website Design & Development",
    template: "%s | SDASites",
  },
  description: "SDASites creates thoughtful, high-performance business websites, digital experiences, website redesigns, AI-powered solutions, and SEO foundations.",
  openGraph: {
    title: "SDASites | Digital Design & Development",
    description: "Modern websites and digital experiences built with purpose.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Intro />
        <Header />
        {children}
        <Footer />
        <a className="whatsapp" href="https://wa.me/14373141010" target="_blank" rel="noreferrer" aria-label="Contact SDASites on WhatsApp">WA</a>
      </body>
    </html>
  );
}