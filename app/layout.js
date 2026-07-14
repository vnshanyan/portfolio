import "./globals.css";
import { Inter } from "next/font/google";
import { profile } from "./data";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: `${profile.name} — ${profile.brand}`,
  description: profile.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
