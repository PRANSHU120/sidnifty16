import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SidNifty Strategy | Nifty Futures Swing Trading",
  description: "Disciplined Nifty Futures swing trading service with risk-managed, Tradetron-based subscription flow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
