import "~/styles/globals.css";

import { type Metadata } from "next";
import { Inter } from "next/font/google";
import { WebSocketProvider } from "./components/WebSocketProvider";

export const metadata: Metadata = {
  title: "Sprout",
  description: "User interface for Sprout Robot",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <WebSocketProvider />
        {children}
      </body>
    </html>
  );
}
