import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Response Size Tracker",
  description: "Track API response sizes over time. Monitor endpoints for data bloat and performance issues."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4f325716-eee1-469f-b49b-f307dc9bee32"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
