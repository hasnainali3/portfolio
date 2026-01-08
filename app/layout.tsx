import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hasnain Ali | Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer specializing in React Native and Next.js. Building fast, polished mobile and web experiences.",
  keywords: [
    "Frontend Engineer",
    "React Native",
    "Next.js",
    "TypeScript",
    "Mobile Development",
    "Berlin",
  ],
  authors: [{ name: "Hasnain Ali" }],
  openGraph: {
    title: "Hasnain Ali | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer specializing in React Native and Next.js. Building fast, polished mobile and web experiences.",
    url: "https://alexchen.dev",
    siteName: "Hasnain Ali Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasnain Ali | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer specializing in React Native and Next.js. Building fast, polished mobile and web experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
