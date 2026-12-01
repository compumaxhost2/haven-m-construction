import BlogPage from '../../components/Blog';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Veterinary & Construction Insights NJ | Haven M',
  description: 'Read expert guides on veterinary hospital construction, medical build-outs, luxury home additions & value engineering across Northern NJ by Haven M.',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/blog',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Veterinary & Construction Insights NJ | Haven M',
    description: 'Read expert guides on veterinary hospital construction, medical build-outs, luxury home additions & value engineering across Northern NJ by Haven M.',
    url: 'https://www.havenmconstruction.com/blog',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/og-image.webp',
        alt: 'Haven M Construction veterinary hospital and construction insights in Northern NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinary & Construction Insights NJ | Haven M',
    description: 'Read expert guides on veterinary hospital construction, medical build-outs, luxury home additions & value engineering across Northern NJ by Haven M.',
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
        "@type": "Blog",
        "@id": "https://www.havenmconstruction.com/blog#blog",
        "url": "https://www.havenmconstruction.com/blog",
        "name": "Veterinary & Construction Insights NJ | Haven M",
        "description": "Read expert guides on veterinary hospital construction, medical build-outs, luxury home additions and value engineering across Northern NJ by Haven M.",
        "publisher": {
          "@id": "https://www.havenmconstruction.com/#organization"
        },
        "about": {
          "@id": "https://www.havenmconstruction.com/#organization"
        },
        "inLanguage": "en-US"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.havenmconstruction.com/blog#webpage",
        "url": "https://www.havenmconstruction.com/blog",
        "name": "Veterinary & Construction Insights NJ | Haven M",
        "description": "Read expert guides on veterinary hospital construction, medical build-outs, luxury home additions and value engineering across Northern NJ by Haven M.",
        "isPartOf": {
          "@id": "https://www.havenmconstruction.com/#website"
        },
        "about": {
          "@id": "https://www.havenmconstruction.com/#blog"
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
      <BlogPage />
    </>
  );
}
