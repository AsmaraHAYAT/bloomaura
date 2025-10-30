import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BloomAura - Where Flowers Speak Beauty",
  description: "A floral inspiration hub full of beauty, colors, and fragrance.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-pink-50 text-gray-800">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 shadow-md bg-white">
          <h1 className="text-2xl font-bold text-pink-600">BloomAura</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-pink-600">Home</Link>
            <Link href="/about" className="hover:text-pink-600">About</Link>
            <Link href="/contact" className="hover:text-pink-600">Contact</Link>
          </nav>
        </header>

        {/* Main */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center py-4 bg-white mt-10 text-sm text-gray-600">
          © 2025 BloomAura. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
