import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/site";
import { PageTransition } from "@/components/providers/PageTransition";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";
import "@/styles/main.scss";

const description =
  "Independent sound. Distinctive artistry. A new expression of music from Lagos, Nigeria.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),

  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },

  description,

  applicationName: site.name,

  icons: {
    icon: "/brand/medallion.png",
    shortcut: "/brand/medallion.png",
    apple: "/brand/medallion.png",
  },

  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description,
    url: "/",
    locale: "en_NG",
    images: [
      {
        url: "/brand/logo.png",
        width: 1200,
        height: 630,
        alt: `${site.name} - Independent Music`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: site.name,
    description,
    images: [
      {
        url: "/brand/logo.png",
        alt: `${site.name} - Independent Music`,
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "/",
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="antialiased">
        <SmoothScroll>
          <PageTransition>{children}</PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
