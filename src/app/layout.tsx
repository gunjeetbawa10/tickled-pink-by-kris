import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tickled Pink Photography by Kris | Miracle Mile Studio — Coral Gables, FL",
  description:
    "Featured in Voyage MIA & rated 5.0★. Boutique editorial maternity, newborn, and family portrait studio at 130 Miracle Mile Suite #230, Coral Gables.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#C48B84] selection:text-[#FAF8F6]">
        {children}
      </body>
    </html>
  );
}
