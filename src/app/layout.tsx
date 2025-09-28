import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/context/CartContext"; // ✅ sahi path

export const metadata = {
  title: "My Next.js App",
  description: "Next.js project running on localhost",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900">
        {/* ✅ Wrap entire app with CartProvider */}
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
