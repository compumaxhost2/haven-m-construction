import Script from 'next/script';
import type { Metadata } from 'next';
import { Fraunces, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import WebVitals from '../components/shared/WebVitals';
import '../index.css'; // Make sure this path points to your global css

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollUpButton from '../components/shared/ScrollUpButton';
import MobileBottomBar from '../components/shared/MobileBottomBar';
import { PageTransition } from '../components/shared/PageTransition';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.havenmconstruction.com'),
  title: 'Veterinary Hospital & Design-Build Contractor NJ | Haven M',
  description: 'Haven M Construction provides veterinary hospital construction, commercial design-build, and custom home additions throughout Northern New Jersey. Based in Verona, NJ. Contact us to discuss your project.',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  verification: {
    google: '7QyE5LMZVOUGOqUcQnlwSnUCq037KwLSC-1hux2Tnvs',
  },
  openGraph: {
    type: 'website',
    title: 'Veterinary Hospital & Design-Build Contractor NJ | Haven M',
    description: 'Haven M Construction provides veterinary hospital construction, commercial design-build, and custom home additions throughout Northern New Jersey. Based in Verona, NJ. Contact us to discuss your project.',
    url: 'https://www.havenmconstruction.com/',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/og-image.webp',
        alt: 'Haven M Construction veterinary hospital construction and design-build in Northern NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinary Hospital & Design-Build Contractor NJ | Haven M',
    description: 'Haven M Construction provides veterinary hospital construction, commercial design-build, and custom home additions throughout Northern New Jersey. Based in Verona, NJ. Contact us to discuss your project.',
    images: ['https://www.havenmconstruction.com/images/og-image.webp'],
  },
};

export const viewport = {
  themeColor: '#ffffff',
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": "https://www.havenmconstruction.com/#organization",
  "name": "Haven M Construction",
  "url": "https://www.havenmconstruction.com/",
  "logo": "https://www.havenmconstruction.com/images/logo.png",
  "image": "https://www.havenmconstruction.com/images/og-image.webp",
  "telephone": "+1-201-264-3506",
  "description": "Haven M Construction provides veterinary hospital construction, commercial design-build, and custom home additions throughout Northern New Jersey. Based in Verona, NJ. Contact us to discuss your project.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Verona",
    "addressRegion": "NJ",
    "postalCode": "07044",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.8259,
    "longitude": -74.2407
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/havenmconstruction/",
    "https://www.facebook.com/profile.php?id=61592782718700",
    "https://www.yelp.com/biz/haven-m-construction-verona",
    "https://www.tiktok.com/@havenmconstruction?lang=en"
  ],
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Bergen County, NJ"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Essex County, NJ"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Morris County, NJ"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Passaic County, NJ"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Union County, NJ"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Somerset County, NJ"
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Design-Build Construction",
        "serviceType": "Design-Build Construction",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Residential Construction",
        "serviceType": "Residential Construction",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Commercial Construction",
        "serviceType": "Commercial Construction",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Home Additions",
        "serviceType": "Home Additions",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Whole-Home Additions",
        "serviceType": "Whole-Home Additions",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Value Engineering",
        "serviceType": "Value Engineering",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Boutique Office Construction",
        "serviceType": "Boutique Office Construction",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Veterinary Hospital Construction",
        "serviceType": "Veterinary Hospital Construction",
        "provider": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "4",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Tyler John Montanye" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "This company is truly amazing. They help construct and build the hospital I work in. The building is beautiful and the construction is impeccable. The tile selection we were offered were simply elegant. I recommend this company to any and everyone!"
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Phyllis Calianese" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "I cannot say enough great things about Gus and Haven Construction! As a Realtor, I have confidently recommended Gus to many of my clients, and I have also personally used him for projects of my own. His estimates are always fair and consistent. Five stars all the way!"
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Janet Merrill" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "I used Haven M construction to gut and renovate a bathroom in my condo. They did such a great job that I further hired them to renovate both my kitchen and master bathroom. I am more than pleased to recommend Gus and Haven M."
    },
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Michelle Gilbert" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "Gus and his crew remodeled our master bathroom and we couldn’t be happier with the results! They are professional, friendly and leave no mess behind. We would definitely recommend using them for your home projects!"
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="p:domain_verify" content="3428d9b7d31d903253d085a215d9bbc2" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZKF8ZPZ226"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZKF8ZPZ226', { page_path: window.location.pathname });
          `}
        </Script>

      </head>
      <body className={`${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
        <div className="relative min-h-screen bg-background text-foreground" suppressHydrationWarning>
          <Header />
          <PageTransition>
            {children}
          </PageTransition>
          <ScrollUpButton />
          <MobileBottomBar />
          <Footer />
        </div>
        <SpeedInsights />
        <WebVitals />
      </body>
    </html>
  );
}
