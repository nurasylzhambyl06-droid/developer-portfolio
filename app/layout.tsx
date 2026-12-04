import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Nurasyl Zhambyl | Developer Portfolio",
  description: "Explore the projects and learning goals of Nurasyl Zhambyl, a second-year student at Astana IT University.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
