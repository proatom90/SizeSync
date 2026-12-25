import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SizeSync — Your fit, across every brand",
  description: "One body profile. Better size recommendations across fashion brands."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
