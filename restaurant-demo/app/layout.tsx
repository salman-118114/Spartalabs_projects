import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "Saanjh · A Hyderabadi supper house",
  description:
    "Charcoal, dum and slow evenings in Jubilee Hills, Hyderabad. See the menu and reserve a table at Saanjh.",
  openGraph: {
    title: "Saanjh · A Hyderabadi supper house",
    description: "Slow fire, long evenings. Reserve a table in Jubilee Hills.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#110c09" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="paper font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-saffron focus:px-4 focus:py-2 focus:text-night">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
