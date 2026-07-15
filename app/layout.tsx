import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { metadataBase: new URL("https://applyjet.example"), title: "Apply Jet", description: "Evidence-aware academic application planning." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
