import "./globals.css";
import { PopupProvider } from "./context/PopupContext";
import Script from "next/script";

export const metadata = {
 title: "Interior Services & Custom Furniture in Delhi NCR, Noida, Gurugram - Sophisticated Decor",
  description: "Trusted interior services, custom modular kitchen, almirah & luxury furniture execution in Delhi NCR. Serving Noida, Gurugram, Greater Noida & Delhi. Get a quote today.",
  keywords: [
    "Luxury Sofa Repair Noida",
    "Custom Sofa Manufacturing Gurugram",
    "Interior Design Delhi",
    "Furniture Upholstery Greater Noida",
    "Premium Sofa Repair",
    "Luxury Furniture Noida",
    "Bed Manufacturing Gurugram",
    "Chair Design Delhi",
    "Interior Design Projects",
    "Sophisticated Decor",
  ],
  authors: [{ name: "Sophisticated Decor" }],
  openGraph: {
   title: "Interior Services & Custom Furniture in Delhi NCR, Noida, Gurugram - Sophisticated Decor",
  description: "Trusted interior services, custom modular kitchen, almirah & luxury furniture execution in Delhi NCR. Serving Noida, Gurugram, Greater Noida & Delhi. Get a quote today.",
    type: "website",
    locale: "en_IN",
    url: "https://sophisticatedecor.com",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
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