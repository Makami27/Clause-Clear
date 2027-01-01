import type { Metadata } from "next";
import "@fontsource/unbounded/500.css";
import "@fontsource/unbounded/800.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/600.css";
import "./globals.css";
import Fx from "@/components/Fx";

export const metadata: Metadata = {
  title: "ClauseClear — Contracts, explained in plain English",
  description: "Upload a contract and see its red flags, a plain-English summary, and answers to your questions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <Fx />
        {children}
      </body>
    </html>
  );
}
