import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Use a clean, professional font for data-heavy admin panels
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BluePeak | Admin Console",
  description: "Internal System Management for BluePeak B2B SaaS",
  // Prevent search engines from indexing the admin panel
  robots: { index: false, follow: false }, 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        {/* Note: We REMOVED the Razorpay script here. 
            The Admin App usually doesn't need to trigger checkouts. 
        */}
        {children}
      </body>
    </html>
  );
}