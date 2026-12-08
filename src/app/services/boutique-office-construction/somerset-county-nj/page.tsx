import type { Metadata } from 'next';
import BoutiqueOfficeSomersetCountyPage from '../../../../components/ServiceViews/BoutiqueOffice/SomersetCounty';

export const metadata: Metadata = {
  title: 'Boutique Office Construction Contractor | Somerset County NJ',
  description:
    'Looking for a boutique office construction contractor in Somerset County, NJ? Explore commercial office renovations, remodeling and office build-outs.',
  keywords:
    'boutique office construction contractor Somerset County NJ, commercial general contractor Somerset County NJ, office renovation contractor NJ, commercial office construction NJ, office build-out contractor NJ, commercial remodeling contractor NJ, tenant improvement contractor NJ, office interior construction NJ, commercial renovation Somerset County NJ, professional office remodeling NJ',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Boutique Office Construction Contractor | Somerset County NJ',
    description:
      'Discover boutique office construction, commercial office renovations and customized office build-outs in Somerset County, NJ with Haven M Construction.',
    url: 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/boutique-office-construction.webp',
        alt: 'Boutique commercial office construction and interior renovation in Somerset County, NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boutique Office Construction Contractor | Somerset County NJ',
    description:
      'Explore boutique office construction, commercial renovations and office build-outs in Somerset County, NJ. Contact Haven M Construction.',
    images: ['https://www.havenmconstruction.com/images/boutique-office-construction.webp'],
  },
};

export const viewport = {
  themeColor: '#ffffff',
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GeneralContractor',
        '@id': 'https://www.havenmconstruction.com/#business',
        name: 'Haven M Construction',
        url: 'https://www.havenmconstruction.com/',
        description:
          'Haven M Construction provides construction services. Contact the company to discuss boutique office construction, commercial office renovation, and office build-out requirements in Somerset County, New Jersey.',
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey, USA',
        },
        knowsAbout: [
          'Boutique Office Construction',
          'Commercial Office Construction',
          'Office Renovation',
          'Commercial Office Remodeling',
          'Office Build-Outs',
          'Commercial Interior Construction',
        ],
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.havenmconstruction.com/#organization',
        name: 'Haven M Construction',
        url: 'https://www.havenmconstruction.com/',
      },
      {
        '@type': 'Service',
        '@id': 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj#service',
        name: 'Boutique Office Construction',
        serviceType: [
          'Boutique Office Construction',
          'Commercial Office Renovation',
          'Office Remodeling',
          'Commercial Office Build-Out',
        ],
        description:
          'Boutique office construction and commercial office improvement services for businesses planning customized professional workspaces in Somerset County, New Jersey.',
        provider: {
          '@id': 'https://www.havenmconstruction.com/#business',
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey, USA',
        },
        url: 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj',
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj#webpage',
        url: 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj',
        name: 'Boutique Office Construction Contractor in Somerset County, NJ',
        description:
          'Explore boutique office construction, commercial office renovations, and office build-outs in Somerset County, NJ with Haven M Construction.',
        isPartOf: {
          '@id': 'https://www.havenmconstruction.com/#website',
        },
        about: {
          '@id': 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj#service',
        },
        mainEntity: {
          '@id': 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj#service',
        },
        breadcrumb: {
          '@id': 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj#breadcrumb',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.havenmconstruction.com/#website',
        url: 'https://www.havenmconstruction.com/',
        name: 'Haven M Construction',
        publisher: {
          '@id': 'https://www.havenmconstruction.com/#organization',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.havenmconstruction.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Boutique Office Construction Somerset County NJ',
            item: 'https://www.havenmconstruction.com/boutique-office-construction-somerset-county-nj',
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BoutiqueOfficeSomersetCountyPage />
    </>
  );
}
