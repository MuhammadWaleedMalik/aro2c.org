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
  icons: {"icon":"/aro2c.ico"},

  title: "aro2c",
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
        <div data-domain-logo={true} style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="aro2c.org home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/aro2c.ico" alt="" width="32" height="32" style={{objectFit:"contain"}} />aro2c.org</a></div>
        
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
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@aro2c.org</span>
      </aside>
      </body>
    </html>
  );
}
