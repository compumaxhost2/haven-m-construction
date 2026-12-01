import ContactPage from '../../components/Contact';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get a Construction Quote NJ | Haven M Construction',
  description: 'Request a construction quote from Haven M Construction. Serving Northern NJ for veterinary hospital builds, commercial clinics & custom home additions.',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/contact',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Get a Construction Quote NJ | Haven M Construction',
    description: 'Request a construction quote from Haven M Construction. Serving Northern NJ for veterinary hospital builds, commercial clinics & custom home additions.',
    url: 'https://www.havenmconstruction.com/contact',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/og-image.webp',
        alt: 'Contact Haven M Construction in Northern NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Get a Construction Quote NJ | Haven M Construction',
    description: 'Request a construction quote from Haven M Construction. Serving Northern NJ for veterinary hospital builds, commercial clinics & custom home additions.',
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
        "description": "Haven M Construction provides residential and commercial construction, home additions, design-build, value engineering, boutique office construction, and veterinary hospital construction in Verona, NJ and surrounding counties.",
        "areaServed": [
          {
            "@type": "AdministrativeArea",
            "name": "Bergen County, New Jersey"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Essex County, New Jersey"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Morris County, New Jersey"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Union County, New Jersey"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Passaic County, New Jersey"
          }
        ]
      },
      {
        "@type": "ContactPage",
        "@id": "https://www.havenmconstruction.com/contact#webpage",
        "url": "https://www.havenmconstruction.com/contact",
        "name": "Get a Construction Quote NJ | Haven M Construction",
        "description": "Request a construction quote from Haven M Construction. Serving Northern NJ for veterinary hospital builds, commercial clinics and custom home additions.",
        "isPartOf": {
          "@id": "https://www.havenmconstruction.com/#website"
        },
        "about": {
          "@id": "https://www.havenmconstruction.com/#organization"
        },
        "publisher": {
          "@id": "https://www.havenmconstruction.com/#organization"
        },
        "inLanguage": "en-US"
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
      <ContactPage />
    </>
  );
}
