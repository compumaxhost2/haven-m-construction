import ShowcasePage from '../../components/Showcase';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Veterinary & Design-Build Portfolio NJ | Haven M',
  description: 'Explore completed veterinary hospitals, medical clinics, boutique offices & luxury home additions built by Haven M Construction across Northern New Jersey.',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/showcase',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Veterinary & Design-Build Portfolio NJ | Haven M',
    description: 'Explore completed veterinary hospitals, medical clinics, boutique offices & luxury home additions built by Haven M Construction across Northern New Jersey.',
    url: 'https://www.havenmconstruction.com/showcase',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/og-image.webp',
        alt: 'Haven M Construction veterinary hospital and luxury home build portfolio in Northern NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinary & Design-Build Portfolio NJ | Haven M',
    description: 'Explore completed veterinary hospitals, medical clinics, boutique offices & luxury home additions built by Haven M Construction across Northern New Jersey.',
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
        "description": "Haven M Construction provides residential and commercial construction, home additions, design-build, boutique office construction, value engineering, and veterinary hospital construction in Verona, NJ and surrounding counties.",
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
        "@type": "CollectionPage",
        "@id": "https://www.havenmconstruction.com/showcase#webpage",
        "url": "https://www.havenmconstruction.com/showcase",
        "name": "Veterinary & Design-Build Portfolio NJ | Haven M",
        "description": "Explore completed veterinary hospitals, medical clinics, boutique offices and luxury home additions built by Haven M Construction across Northern New Jersey.",
        "isPartOf": {
          "@id": "https://www.havenmconstruction.com/#website"
        },
        "about": {
          "@id": "https://www.havenmconstruction.com/#organization"
        },
        "publisher": {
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
      <ShowcasePage />
    </>
  );
}
