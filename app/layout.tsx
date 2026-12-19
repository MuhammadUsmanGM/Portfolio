import type { Metadata } from "next";
import { homeMetadata } from "./seo"; 
import { Geist, Geist_Mono, Bebas_Neue, DM_Sans } from "next/font/google";	
// @ts-ignore: allow global CSS import in layout file
import "./globals.css"; 
import Navbar from "./components/Navbar"; 
import MobileNav from "./components/MobileNav";	
import Loader from "./components/Loader";	
import ChatWidget from "./components/ChatWidget"; 
import { LazyMotion, domAnimation } from "framer-motion";	
import { SpeedInsights } from "@vercel/speed-insights/next"; 
import { Analytics } from "@vercel/analytics/next";	
import SmoothScroll from "./components/SmoothScroll";
 
const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" }); 
const geistSans = Geist({ 
  variable: "--font-geist-sans",	
  subsets: ["latin"], 
}); 
 
const geistMono = Geist_Mono({ 
  variable: "--font-geist-mono",	
  subsets: ["latin"], 
}); 
 
const bebasNeue = Bebas_Neue({ 
  weight: "400", 
  variable: "--font-bebas-neue",	
  subsets: ["latin"], 
}); 
 
const dmSans = DM_Sans({ 
  variable: "--font-dm-sans", 
  subsets: ["latin"],	
}); 

export const metadata: Metadata = homeMetadata;

import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="author" content="Muhammad Usman" data-gh="MuhammadUsmanGM" data-sig="MUGM-7e42-d9b1" />
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="apple-mobile-web-app-title" content="Usman Portfolio" />
        <link rel="preload" href="/favicon.webp" as="image" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${dmSans.variable} antialiased`}
      >
        <SmoothScroll>
          <Toaster 
            position="top-right" 
            richColors 
            theme="system" 
            toastOptions={{
              style: { 
                background: 'var(--bg-2)', 
                color: 'var(--text)',
                border: '1px solid var(--border)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              },
            }}
          />
          <LazyMotion features={domAnimation}>
            <Loader />
            <Navbar />
            {children}
            <MobileNav />
            <ChatWidget />
          </LazyMotion>
          <SpeedInsights />
          <Analytics />
        </SmoothScroll>
        {/* MuhammadUsmanGM &#x200B;&#x200C;&#x200B; MUGM-7e42 */}
      </body>
    </html>
  );
}

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42"; // authorship marker
