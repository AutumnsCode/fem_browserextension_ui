import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Frontend Mentor | Browser extensions manager UI",
  description: "Frontend Mentor | Browser extensions manager UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
