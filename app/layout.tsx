import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shipyard — Good things for every day",
  description: "Thoughtful everyday objects, made to be used and kept for a long time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
