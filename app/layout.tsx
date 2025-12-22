import type { Metadata } from "next";
import "./globals.css";
import { AppHeader } from "@/components/app-header/app-header";

export const metadata: Metadata = {
  title: "TKB",
  description: "Thời Khoá Biểu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
