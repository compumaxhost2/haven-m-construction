import type { Metadata } from 'next';
import DesignBuildSomersetCountyPage from '../../../../components/ServiceViews/DesignBuild/SomersetCounty';

export const metadata: Metadata = {
  title: 'Design-Build Contractors Somerset County, NJ | Haven M Construction',
  description:
    'Looking for design-build contractors in Somerset County, NJ? Haven M Construction helps coordinate residential design and construction projects.',
  keywords:
    'Design Build Contractors Somerset County NJ, Design Build Companies Somerset County NJ, Design Build Construction Somerset County NJ, Design Build General Contractors Somerset County NJ, Residential Design Build Contractors Somerset County NJ, Custom Design Build Contractors Somerset County NJ, Design Build Home Construction Somerset County NJ, Design Build Remodeling Somerset County NJ, Home Design and Build Contractors Somerset County NJ, Design Build Home Renovation Somerset County NJ',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Design-Build Contractors in Somerset County, NJ | Haven M Construction',
    description:
      'Explore residential design-build construction services in Somerset County, NJ. Contact Haven M Construction to discuss your project.',
    url: 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/design-build-construction.webp',
        alt: 'Residential design-build construction services in Somerset County, NJ by Haven M Construction',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Design-Build Contractors in Somerset County, NJ | Haven M Construction',
    description:
      'Looking for design-build contractors in Somerset County, NJ? Contact Haven M Construction to discuss your residential construction project.',
    images: ['https://www.havenmconstruction.com/images/design-build-construction.webp'],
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
        '@type': 'WebSite',
        '@id': 'https://www.havenmconstruction.com/#website',
        url: 'https://www.havenmconstruction.com/',
        name: 'Haven M Construction',
        inLanguage: 'en-US',
      },
      {
        '@type': 'GeneralContractor',
        '@id': 'https://www.havenmconstruction.com/#business',
        name: 'Haven M Construction',
        url: 'https://www.havenmconstruction.com/',
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey',
        },
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj#webpage',
        url: 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj',
        name: 'Design-Build Contractors in Somerset County, NJ | Haven M Construction',
        description:
          'Haven M Construction helps homeowners explore residential design-build construction services in Somerset County, New Jersey.',
        isPartOf: {
          '@id': 'https://www.havenmconstruction.com/#website',
        },
        about: {
          '@id': 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj#service',
        },
        breadcrumb: {
          '@id': 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj#breadcrumb',
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj#service',
        name: 'Residential Design-Build Construction',
        serviceType: [
          'Residential Design-Build Construction',
          'Design-Build Home Remodeling',
          'Custom Residential Construction',
          'Design-Build Home Additions',
          'Residential Construction Planning',
        ],
        description:
          'Residential design-build construction services for homeowners planning home improvements, additions, remodeling, and customized construction projects in Somerset County, New Jersey.',
        provider: {
          '@id': 'https://www.havenmconstruction.com/#business',
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey',
        },
        url: 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj#breadcrumb',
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
            name: 'Services',
            item: 'https://www.havenmconstruction.com/services/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Design-Build Contractors Somerset County NJ',
            item: 'https://www.havenmconstruction.com/services/design-build-somerset-county-nj',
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
      <DesignBuildSomersetCountyPage />
    </>
  );
}
