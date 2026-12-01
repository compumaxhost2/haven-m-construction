import AboutPage from '../../components/About';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Haven M | Veterinary & Design-Build Contractor NJ',
  description: 'Haven M Construction is a Northern NJ design-build contractor specializing in veterinary hospitals, medical clinics, and custom home additions.',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/about',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'About Haven M | Veterinary & Design-Build Contractor NJ',
    description: 'Haven M Construction is a Northern NJ design-build contractor specializing in veterinary hospitals, medical clinics, and custom home additions.',
    url: 'https://www.havenmconstruction.com/about',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/og-image.webp',
        alt: 'Haven M Construction veterinary hospital and design-build services in Northern NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Haven M | Veterinary & Design-Build Contractor NJ',
    description: 'Haven M Construction is a Northern NJ design-build contractor specializing in veterinary hospitals, medical clinics, and custom home additions.',
    images: ['https://www.havenmconstruction.com/images/og-image.webp'],
  },
};

export const viewport = {
  themeColor: '#ffffff',
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GeneralContractor",
        "@id": "https://www.havenmconstruction.com/#organization",
        "name": "Haven M Construction",
        "url": "https://www.havenmconstruction.com/",
        "description": "Haven M Construction provides residential and commercial construction services, home additions, design-build, value engineering, boutique office construction, and veterinary hospital construction in Verona, NJ and surrounding counties.",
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
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://www.havenmconstruction.com/about#webpage",
        "url": "https://www.havenmconstruction.com/about",
        "name": "About Haven M | Veterinary & Design-Build Contractor NJ",
        "description": "Haven M Construction is a Northern NJ design-build contractor specializing in veterinary hospitals, medical clinics, and custom home additions.",
        "isPartOf": {
          "@id": "https://www.havenmconstruction.com/#website"
        },
        "about": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.havenmconstruction.com/#website",
        "url": "https://www.havenmconstruction.com/",
        "name": "Haven M Construction",
        "publisher": {
          "@id": "https://www.havenmconstruction.com/#organization"
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AboutPage />
    </>
  );
}
