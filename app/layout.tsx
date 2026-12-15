import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import { BookingProvider } from "@/lib/BookingContext";
import BookingModal from "@/components/BookingModal";
import FloatingContact from "@/components/FloatingContact";
import Script from "next/script";

const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID;
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
export const metadata: Metadata = {
  metadataBase: new URL("https://chahanadentalstudio.com"),
  title: "Chahana Dental Studio | Elevate Your Smile",
  description: "Luxurious, high-tech dental boutique in Ahmedabad offering painless laser treatments and cosmetic makeovers.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/sm_logo.png",
  },
  openGraph: {
    title: "Chahana Dental Studio | Elevate Your Smile",
    description: "Luxurious, high-tech dental boutique in Ahmedabad offering painless laser treatments and cosmetic makeovers.",
    url: "https://chahanadentalstudio.com",
    siteName: "Chahana Dental Studio",
    images: [
      {
        url: "/sm_logo.png",
        width: 800,
        height: 800,
        alt: "Chahana Dental Studio Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chahana Dental Studio",
    description: "Luxurious, high-tech dental boutique in Ahmedabad offering painless laser treatments and cosmetic makeovers.",
    images: ["/sm_logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} antialiased`}
      >
        <BookingProvider>
            <SmoothScroll />
            <Navbar />
            <BookingModal />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Dentist",
                  "name": "Chahana Dental Studio",
                  "image": "https://chahanadentalstudio.com/sm_logo.png",
                  "description": "Luxurious, high-tech dental boutique in Ahmedabad offering painless laser treatments and cosmetic makeovers.",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "205, 2nd floor, Shreekar avenue, Nr. Gopal Chowk Cross Road, Maninagar",
                    "addressLocality": "Ahmedabad",
                    "addressRegion": "GJ",
                    "postalCode": "380008",
                    "addressCountry": "IN"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 23.0300,
                    "longitude": 72.5180
                  },
                  "url": "https://chahanadentalstudio.com",
                  "telephone": "+916353070793",
                  "priceRange": "$$$",
                  "openingHoursSpecification": [
                    {
                      "@type": "OpeningHoursSpecification",
                      "dayOfWeek": [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday"
                      ],
                      "opens": "10:00",
                      "closes": "20:00"
                    }
                  ],
                  "sameAs": [
                    "https://www.instagram.com/chahanadentalstudio",
                    "https://www.facebook.com/chahanadentalstudio"
                  ]
                }),
              }}
            />
            {children}
            <FloatingContact />
        </BookingProvider>
        {GADS_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`} strategy="afterInteractive" />
            <Script id="gads-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GADS_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
