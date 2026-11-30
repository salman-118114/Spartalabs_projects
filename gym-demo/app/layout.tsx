import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "VOLTA Strength Club · Hyderabad",
  description:
    "Coached strength, conditioning and HYROX training in Jubilee Hills, Hyderabad. Book a free trial session.",
  openGraph: {
    title: "VOLTA Strength Club",
    description: "Built, not born. Coached strength training in Hyderabad.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="grain font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-volt focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
