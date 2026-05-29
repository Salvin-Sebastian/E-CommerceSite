import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "VibeCart - Premium eCommerce",
  description: "A modern, responsive eCommerce MVP with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="container">{children}</main>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
