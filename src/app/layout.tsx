import "./globals.css";
import React from "react";

export const metadata = {
  title: "John Cena Red Project",
  description: "Stylish Red & Black Theme Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🔥 JOHN CENA PROJECT 🔥</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 John Cena Red Project | You Can’t See Me 👋</footer>
      </body>
    </html>
  );
}
