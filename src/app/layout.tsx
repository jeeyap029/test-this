import type { Metadata } from "next";
import { HealthProvider } from "@/context/HealthContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AndroidAssistant } from "@/components/AndroidAssistant";
import "./globals.css";

export const metadata: Metadata = {
  title: "HOME FIT - AI-Powered Health & Wellness Platform",
  description: "Premium home weight loss planner and health tracker. Get customized Indian diet plans, bodyweight workouts, daily step goal calculators, and track your weight journey.",
  keywords: ["home fitness", "weight loss", "step counter", "Indian diet plan", "yoga at home", "meditation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300 font-sans">
        <HealthProvider>
          <Navbar />
          <main className="flex-grow w-full bg-background/50 relative">
            {children}
            <AndroidAssistant />
          </main>
          <Footer />
        </HealthProvider>
      </body>
    </html>
  );
}
