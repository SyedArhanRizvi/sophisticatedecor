import "./globals.css";
import { PopupProvider } from "./context/PopupContext";
import Script from "next/script";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#18251E",
};

export const metadata = {
  metadataBase: new URL("https://sophisticatedecor.com"),
  title: {
    default:
      "Turnkey Home Interiors, Modular Kitchens & Woodwork in Delhi NCR | Sophisticated Decor",
    template: "%s | Sophisticated Decor",
  },
  description:
    "Custom modular kitchens, floor-to-ceiling almirahs, GVT/PGVT vitrified flooring, WPC wall paneling, wall painting, and bespoke sofas & beds across Noida, Ghaziabad, Gurugram, and Delhi.",
  keywords: [
    "turnkey home interiors Delhi NCR",
    "modular kitchen manufacturer Noida Ghaziabad Gurugram Delhi",
    "BWP marine ply modular kitchen Delhi NCR",
    "floor to ceiling almirah sliding wardrobe Delhi NCR",
    "vitrified floor tiles installation epoxy grout NCR",
    "WPC fluted wall paneling TV unit Delhi NCR",
    "interior wall painting putty texture Noida Gurugram",
    "custom L shape sofa hydraulic storage bed Delhi NCR",
    "sofa repair and re-upholstery Noida Gurugram Delhi",
    "interior and carpentry contractor Delhi NCR",
    "Sophisticated Decor",
  ],
  authors: [{ name: "Sophisticated Decor", url: "https://sophisticatedecor.com" }],
  creator: "Sophisticated Decor",
  publisher: "Sophisticated Decor",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Turnkey Home Interiors, Modular Kitchens & Woodwork in Delhi NCR | Sophisticated Decor",
    description:
      "Custom modular kitchens, floor-to-ceiling almirahs, vitrified flooring, WPC wall paneling, wall painting, and custom sofas & beds across Noida, Ghaziabad, Gurugram, and Delhi.",
    type: "website",
    locale: "en_IN",
    url: "https://sophisticatedecor.com",
    siteName: "Sophisticated Decor",
    images: [
      {
        url: "/kitchen1.jpg",
        width: 1200,
        height: 630,
        alt: "Turnkey home interiors, modular kitchen, and custom woodwork in Delhi NCR by Sophisticated Decor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Turnkey Home Interiors & Modular Kitchens in Delhi NCR | Sophisticated Decor",
    description:
      "Modular kitchens, sliding almirahs, vitrified tiling, WPC wall panels, painting, and custom sofas & beds across Noida, Ghaziabad, Gurugram & Delhi.",
    images: ["/kitchen1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Google Analytics Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9633K02KJT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9633K02KJT');
          `}
        </Script>

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1685326479893207');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1685326479893207&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <PopupProvider>
          {children}
        </PopupProvider>
      </body>
    </html>
  );
}