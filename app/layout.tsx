import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme/ThemeProvider";


export const metadata: Metadata = {
  title: "Frontend Mentor | Browser extensions manager UI",
  description: "Frontend Mentor | Browser extensions manager UI",
  icons: "/favicon-32x32.png"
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
      <body
        className="min-h-full flex flex-col px-4 sm:px-8 pt-6 lg:pt-10 pb-16"
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
