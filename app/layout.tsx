import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu groups — Agorapulse",
  description: "Profile groups prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        {/* Agorapulse DS — vendored (load order: tokens → font-face → css-ui) */}
        <link rel="stylesheet" href="/agogo-ds/desktop_variables.css" />
        <link rel="stylesheet" href="/agogo-ds/style/css-ui/font-face.css" />
        <link rel="stylesheet" href="/agogo-ds/style/css-ui/index.css" />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
