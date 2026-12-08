import type { Metadata } from 'next';
import WholeHomeAdditionsSomersetCountyPage from '../../../../components/ServiceViews/WholeHomeAdditions/SomersetCounty';

export const metadata: Metadata = {
  title: 'Home Addition Contractors Somerset County, NJ | Haven M Construction',
  description:
    'Looking for home addition contractors in Somerset County, NJ? Haven M Construction provides custom whole home additions and residential expansions.',
  keywords:
    'Home Addition Contractors Somerset County NJ, Whole Home Additions Somerset County NJ, Custom Home Additions Somerset County NJ, Home Additions Somerset County NJ, Residential Addition Contractors Somerset County NJ, Home Expansion Contractors Somerset County NJ, Whole Home Expansion Somerset County NJ, Home Addition Construction Somerset County NJ',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Whole Home Additions in Somerset County, NJ | Haven M Construction',
    description:
      'Explore custom whole home additions and residential expansion services in Somerset County, NJ with Haven M Construction.',
    url: 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/whole-home-additions-nj.jpg',
        alt: 'Whole home additions and custom residential construction in Somerset County, NJ by Haven M Construction',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Whole Home Additions in Somerset County, NJ | Haven M Construction',
    description:
      'Haven M Construction provides custom whole home additions and residential expansion services in Somerset County, NJ.',
    images: ['https://www.havenmconstruction.com/images/whole-home-additions-nj.jpg'],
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
        '@id': 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj#webpage',
        url: 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj',
        name: 'Whole Home Additions in Somerset County, NJ | Haven M Construction',
        description:
          'Haven M Construction provides custom whole home additions and residential expansion services in Somerset County, NJ.',
        isPartOf: {
          '@id': 'https://www.havenmconstruction.com/#website',
        },
        about: {
          '@id': 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj#service',
        },
        breadcrumb: {
          '@id': 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj#breadcrumb',
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj#service',
        name: 'Whole Home Additions',
        serviceType: [
          'Whole Home Additions',
          'Custom Home Additions',
          'Residential Home Additions',
          'Home Expansion Construction',
          'First-Floor Additions',
          'Second-Story Additions',
          'Multi-Room Home Additions',
        ],
        description:
          'Whole home addition and residential expansion services for homeowners in Somerset County, New Jersey. Services may include expanding existing living spaces and adding rooms or additional floors, depending on project requirements.',
        provider: {
          '@id': 'https://www.havenmconstruction.com/#business',
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey',
        },
        url: 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj#breadcrumb',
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
            name: 'Whole Home Additions Somerset County NJ',
            item: 'https://www.havenmconstruction.com/services/whole-home-additions-somerset-county-nj',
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
      <WholeHomeAdditionsSomersetCountyPage />
    </>
  );
}
