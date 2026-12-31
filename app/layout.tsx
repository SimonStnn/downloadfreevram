import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Download free VRAM",
  description:
    "Free VRAM for everyone! Download up to 128 GB straight to your GPU. No screwdriver required. (Parody: no actual VRAM included.)",
  openGraph: {
    type: "website",
    title: "Download free VRAM",
    description: "Up to 128 GB straight to your GPU. No screwdriver required. (Parody.)",
  },
};

export const viewport: Viewport = { themeColor: "#0a4f3c" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
