import type { Metadata } from "next";
import "./globals.css";
import profile from "@/data/profile.json";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { DevDebugPanel } from "@/components/dev/DevDebugPanel";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: profile.seo.title,
  description: profile.seo.description,
  keywords: profile.seo.keywords,
  openGraph: {
    title: profile.seo.title,
    description: profile.seo.description,
    type: "website",
    images: profile.seo.ogImage ? [{ url: profile.seo.ogImage }] : [],
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seo.title,
    description: profile.seo.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ThemeProvider>
          {children}
          {process.env.NODE_ENV === "development" && <DevDebugPanel />}
        </ThemeProvider>
      </body>
    </html>
  );
}
