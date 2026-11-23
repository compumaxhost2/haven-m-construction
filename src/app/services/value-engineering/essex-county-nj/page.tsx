import { Metadata } from 'next';
import ValueEngineeringEssexCountyPage from '../../../../components/ServiceViews/ValueEngineering/EssexCounty';

export const metadata: Metadata = {
  title: 'Value Engineering in Essex County, NJ | Haven M Construction',
  description: 'Discover professional value engineering in Essex County, NJ by Haven M Construction. Optimize costs, materials, design, quality, and project performance.',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/value-engineering-essex-county-nj',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Value Engineering in Essex County, NJ | Haven M Construction',
    description: 'Discover professional value engineering in Essex County, NJ by Haven M Construction. Optimize costs, materials, design, quality, and project performance.',
    url: 'https://www.havenmconstruction.com/value-engineering-essex-county-nj',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/value-engineering-essex-county-nj.webp',
        alt: 'Value engineering services for construction projects in Essex County, NJ by Haven M Construction',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Value Engineering in Essex County, NJ | Haven M Construction',
    description: 'Discover professional value engineering in Essex County, NJ by Haven M Construction. Optimize costs, materials, design, quality, and project performance.',
    images: ['https://www.havenmconstruction.com/images/value-engineering-essex-county-nj.webp'],
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.havenmconstruction.com/value-engineering-essex-county-nj#webpage",
        "url": "https://www.havenmconstruction.com/value-engineering-essex-county-nj",
        "name": "Value Engineering in Essex County, NJ | Haven M Construction",
        "description": "Learn how value engineering can improve construction projects in Essex County, NJ through smarter design decisions, material selection, cost control, and project planning.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.havenmconstruction.com/#website",
          "url": "https://www.havenmconstruction.com/",
          "name": "Haven M Construction"
        },
        "about": {
          "@id": "https://www.havenmconstruction.com/value-engineering-essex-county-nj#service"
        },
        "breadcrumb": {
          "@id": "https://www.havenmconstruction.com/value-engineering-essex-county-nj#breadcrumb"
        },
        "inLanguage": "en-US"
      },
      {
        "@type": "Service",
        "@id": "https://www.havenmconstruction.com/value-engineering-essex-county-nj#service",
        "name": "Construction Value Engineering Services in Essex County, NJ",
        "url": "https://www.havenmconstruction.com/value-engineering-essex-county-nj",
        "description": "Professional value engineering services for construction projects in Essex County, NJ, helping evaluate design, materials, building systems, and construction methods to improve overall project value.",
        "serviceType": [
          "Construction Value Engineering",
          "Value Engineering Consulting",
          "Construction Cost Optimization",
          "Construction Cost Analysis",
          "Design Optimization",
          "Material Selection Analysis",
          "Building System Evaluation",
          "Construction Budget Optimization",
          "Project Cost Management",
          "Construction Planning"
        ],
        "provider": {
          "@type": "GeneralContractor",
          "@id": "https://www.havenmconstruction.com/#business",
          "name": "Haven M Construction",
          "url": "https://www.havenmconstruction.com/"
        },
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": "Essex County",
          "containedInPlace": {
            "@type": "State",
            "name": "New Jersey"
          }
        }
      },
      {
        "@type": "Article",
        "@id": "https://www.havenmconstruction.com/value-engineering-essex-county-nj#article",
        "headline": "Value Engineering in Essex County, NJ | Haven M Construction",
        "description": "An overview of how value engineering can help construction projects improve cost efficiency, functionality, material selection, and long-term performance.",
        "mainEntityOfPage": {
          "@id": "https://www.havenmconstruction.com/value-engineering-essex-county-nj#webpage"
        },
        "author": {
          "@type": "Organization",
          "name": "Haven M Construction",
          "url": "https://www.havenmconstruction.com/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Haven M Construction",
          "url": "https://www.havenmconstruction.com/"
        },
        "inLanguage": "en-US",
        "about": {
          "@type": "Thing",
          "name": "Construction Value Engineering"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.havenmconstruction.com/value-engineering-essex-county-nj#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.havenmconstruction.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Value Engineering",
            "item": "https://www.havenmconstruction.com/services/value-engineering"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Value Engineering Essex County, NJ",
            "item": "https://www.havenmconstruction.com/value-engineering-essex-county-nj"
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ValueEngineeringEssexCountyPage />
    </>
  );
}
