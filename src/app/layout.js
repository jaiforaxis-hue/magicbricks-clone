import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "AssuredProp - Real Estate Portal",
  description: "Find your dream home with AssuredProp.",
};

import Providers from '@/components/Providers';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <style>{`
          :root {
            --font-main: ${inter.style.fontFamily};
            --font-heading: ${outfit.style.fontFamily};
          }
        `}</style>
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Providers>
          <Toaster position="top-center" />
          {children}
        </Providers>
      </body>
    </html>
  );
}
