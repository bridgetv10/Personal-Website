import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import Konami from "@/components/Konami";
import TopoBg from "@/components/TopoBg";

export const metadata: Metadata = {
  title: "Bridget Valdez — Software Engineer",
  description:
    "Software engineer from Santa Fe, New Mexico. Builds software the way she solves puzzles.",
};

// Sets the theme before first paint so there's no flash of wrong theme.
const themeInit = `
try {
  var t = localStorage.getItem("bv-theme");
  if (!t) t = "light";
  document.documentElement.dataset.theme = t;
} catch (e) {
  document.documentElement.dataset.theme = "light";
}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Silkscreen&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%230c1418'/><rect x='5' y='5' width='6' height='6' fill='%2335e0c4'/><rect x='13' y='5' width='6' height='6' fill='%23ffc857'/><rect x='21' y='5' width='6' height='6' fill='%23ff6d4d'/><rect x='5' y='13' width='6' height='6' fill='%23ff6d4d'/><rect x='13' y='13' width='6' height='6' fill='%2335e0c4'/><rect x='21' y='13' width='6' height='6' fill='%23ffc857'/><rect x='5' y='21' width='6' height='6' fill='%23ffc857'/><rect x='13' y='21' width='6' height='6' fill='%23ff6d4d'/><rect x='21' y='21' width='6' height='6' fill='%2335e0c4'/></svg>"
        />
      </head>
      <body>
        <TopoBg />
        <Nav />
        <CommandPalette />
        <Konami />
        {children}
        <Footer />
      </body>
    </html>
  );
}
