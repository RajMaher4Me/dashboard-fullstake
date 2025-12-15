import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers"; 
import { Header,Footer } from "@/components";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Electronic Inventory System | Manage Your Products",
  description: "Professional inventory management system for electronics. Track stock, manage products, and optimize your inventory with real-time updates.",
  keywords: ["inventory management", "electronics", "stock tracking", "product management", "dashboard"],
  authors: [{ name: "Your Company" }],
  openGraph: {
    title: "Electronic Inventory System",
    description: "Professional inventory management for electronics",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://ElectroTrackSystems.com",
    "@type": "SoftwareApplication",
    "name": "Electronic Inventory Management System",
    "description": "Professional inventory management system for electronics. Track stock, manage products, and optimize your inventory with real-time updates.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web Browser",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
        <Header />  
          {children}
        <Footer />
        </Providers>
      </body>
    </html>
  );
}