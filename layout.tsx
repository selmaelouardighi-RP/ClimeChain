import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClimeChain — Decentralized Climate Adaptation Data",
  description: "A decentralized marketplace for climate adaptation data.",
  icons: { icon: "/favicon.ico" },
  metadataBase: new URL("https://climechain.io")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
