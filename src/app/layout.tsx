// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { NotificationProvider } from "@/context/NotificationContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "aro2c | B2B Order-to-Cash & Accounts Receivable Automation",
  description:
    "aro2c is an AI-powered accounts receivable (AR) automation software platform. Accelerate cash flow, slash DSO by 40%, and achieve 99% autonomous cash application matching.",
  keywords: [
    "aro2c",
    "Accounts Receivable Automation",
    "Order-to-Cash",
    "DSO Reduction",
    "Cash Application Software",
    "B2B Payments",
    "Credit Management Solution",
    "Collections Automation"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-full flex flex-col bg-white text-slate-800 selection:bg-brand-purple/20 selection:text-brand-purple-dark`}
      >
        <ThemeProvider>
          <NotificationProvider>
            <AuthProvider>
              {/* Sticky/Relative Header Navbar */}
              <Header />
              
              {/* Main Page Core Content */}
              <main className="flex-grow">
                {children}
              </main>
              
              {/* Cloned Footer Module */}
              <Footer />
            </AuthProvider>
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
