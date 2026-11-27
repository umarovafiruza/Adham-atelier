import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import "./animations.css";
import { MarqueeBar } from "@/components/layout/MarqueeBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { WelcomeModal } from "@/components/layout/WelcomeModal";
import { AnimationProvider } from "@/components/layout/AnimationProvider";
import { ToastContainer } from "@/components/ui/ToastContainer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#0D1216",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "ADHAM · ATELIER | Zamonaviy Erkaklar Kiyimi",
    template: "%s — ADHAM ATELIER",
  },
  description:
    "Arxitekturaviy estetika, nozik did va yuqori sifatli erkaklar kiyimi atelyesi. Toshkent bo‘ylab 24 soat ichida yetkazib berish.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ADHAM",
  },
  keywords: [
    "erkaklar kiyimi",
    "kurtkalar",
    "palto",
    "klassik shimlar",
    "toshkent kiyim dokon",
    "contemporary menswear",
    "adham atelier",
  ],
  authors: [{ name: "ADHAM ATELIER" }],
  openGraph: {
    title: "ADHAM · ATELIER — Erkaklar Kiyimi Atelyesi",
    description: "Bir tarafdan minimal, bir tarafdan dahshat. Zamonaviy erkaklar kiyimlari kolleksiyasi.",
    siteName: "ADHAM ATELIER",
    locale: "uz_UZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-[#F9F8F6] text-[#0D1216] selection:bg-[#0D1216] selection:text-white">
        <AnimationProvider />
        <MarqueeBar />
        <Navbar />
        <main className="flex-1 page-enter">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <WelcomeModal />
        <ToastContainer />
      </body>
    </html>
  );
}
