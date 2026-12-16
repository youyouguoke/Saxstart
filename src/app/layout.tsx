// First-launch baseline: initial deployment of the repository as-is.
// Baseline SHA: 7dbc373c419f960786d22e14be2236218e5525f2
import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | SaxStart",
    default: "SaxStart — Learn Saxophone from Scratch",
  },
  description: "Clear, practical guides to help you play your first notes and build strong fundamentals.",
  metadataBase: new URL("https://saxstart.com"),
  openGraph: {
    title: "SaxStart — Learn Saxophone from Scratch",
    description: "Clear, practical guides to help you play your first notes and build strong fundamentals.",
    url: "https://saxstart.com",
    siteName: "SaxStart",
    type: "website",
    images: [
      {
        url: "/images/og/og-default.png",
        width: 1200,
        height: 630,
        alt: "SaxStart — Learn Saxophone from Scratch",
      },
    ],
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${playfair.variable} ${sourceSans.variable}`}>
      <head>
        {/* Plausible Analytics */}
        <Script
          defer
          data-domain="saxstart.com"
          src="https://plausible.shipsolo.io/js/script.js"
          strategy="afterInteractive"
        />
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NC28MVFD4P"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-NC28MVFD4P');`}
        </Script>
        {/* Feedback Hub Widget */}
        <Script
          src="https://feedback-hub.youyouguoke.workers.dev/widget.js?v=3"
          data-site-id="saxstart"
          strategy="afterInteractive"
        />
        {/* Adsterra popunder — right before </head> per dashboard instructions; native tag so it lands in exported HTML */}
        {process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC ? (
          <script
            data-cfasync="false"
            src={process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC}
          ></script>
        ) : null}
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-text-primary font-body">
        {children}
        {/* Adsterra social bar — right above </body> per dashboard instructions */}
        {process.env.NEXT_PUBLIC_ADSTERRA_SOCIAL_SRC ? (
          <script
            data-cfasync="false"
            src={process.env.NEXT_PUBLIC_ADSTERRA_SOCIAL_SRC}
          ></script>
        ) : null}
      </body>
    </html>
  );
}
