import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { UnitProvider } from "@/contexts/UnitContext";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ontario Weather - Multi-City Forecasts & Alerts",
  description: "Fast, Ontario-first weather forecasts with reliable location-based alerts. Check forecasts across multiple Ontario cities quickly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ErrorBoundary>
          <UnitProvider>
            {children}
          </UnitProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
