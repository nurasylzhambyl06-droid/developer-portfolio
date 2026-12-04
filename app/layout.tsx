import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nurasyl Zhambyl | Developer Portfolio",
  description: "Explore the projects and learning goals of Nurasyl Zhambyl, a second-year student at Astana IT University.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
