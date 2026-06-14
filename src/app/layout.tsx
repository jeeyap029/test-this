import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAFFINO | Handcrafted Premium 3D Coffee Experience",
  description: "Experience the art of coffee. Discover handcrafted luxury coffee drinks, custom blends, and our artisan roasting process at CAFFINO.",
  keywords: ["caffino", "premium coffee", "artisan coffee", "specialty espresso", "3d coffee cup", "coffee shop", "luxury cafe"],
  authors: [{ name: "CAFFINO Roasters" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth dark">
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-350 font-sans antialiased selection:bg-accent selection:text-background">
        <main className="flex-grow w-full bg-background relative overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
