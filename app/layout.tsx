import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Equity Calculator — Model Dilution Across Funding Rounds",
  description: "Calculate equity ownership through multiple funding rounds with different valuations, option pools, and liquidation preferences."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="27b74a9b-7f5a-4f74-be88-12d787ad1292"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
