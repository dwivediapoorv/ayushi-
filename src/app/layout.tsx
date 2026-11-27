import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { APP_NAME } from "@/lib/site";
import "./globals.css";


export const metadata: Metadata = {
  title: `${APP_NAME} | Your money, made clear`,
  description: "Join early access for a simple app to track spending, plan budgets and reach savings goals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
