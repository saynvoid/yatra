import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yatra — Explore Nepal, Your Way",
  description:
    "Find your way to wonder. Discover Nepal's mountains, lakes, and living heritage with Yatra.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
