import type { Metadata } from 'next';
import VeterinaryHospitalSomersetCountyPage from '../../../../components/ServiceViews/VeterinaryHospital/SomersetCounty';

export const metadata: Metadata = {
  title: 'Veterinary Hospital Construction Somerset County, NJ | Haven M Construction',
  description:
    'Haven M Construction provides veterinary hospital construction, animal hospital design-build, and clinic renovation in Somerset County, NJ.',
  keywords:
    'Veterinary Hospital Construction Somerset County NJ, Veterinary Clinic Construction Somerset County NJ, Animal Hospital Construction NJ, Veterinary Hospital Contractors NJ, Veterinary Clinic Renovation NJ, Veterinary Design-Build NJ',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Veterinary Hospital Construction Somerset County, NJ | Haven M Construction',
    description:
      'Professional veterinary hospital construction, animal hospital design-build, and veterinary clinic renovation in Somerset County, New Jersey.',
    url: 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/veterinary-hospital-construction.webp',
        alt: 'Veterinary hospital construction and design-build services in Somerset County, NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinary Hospital Construction Somerset County, NJ | Haven M Construction',
    description:
      'Haven M Construction offers veterinary hospital construction, animal hospital design-build, and clinic remodeling in Somerset County, NJ.',
    images: ['https://www.havenmconstruction.com/images/veterinary-hospital-construction.webp'],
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
        '@type': 'WebPage',
        '@id': 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj#webpage',
        url: 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj',
        name: 'Veterinary Hospital Construction Somerset County, NJ | Haven M Construction',
        description:
          'Haven M Construction provides veterinary hospital construction, animal hospital design-build, and clinic renovation in Somerset County, NJ.',
        isPartOf: {
          '@id': 'https://www.havenmconstruction.com/#website',
        },
        about: {
          '@id': 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj#service',
        },
        breadcrumb: {
          '@id': 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj#breadcrumb',
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.havenmconstruction.com/#website',
        url: 'https://www.havenmconstruction.com/',
        name: 'Haven M Construction',
        publisher: {
          '@id': 'https://www.havenmconstruction.com/#business',
        },
      },
      {
        '@type': 'GeneralContractor',
        '@id': 'https://www.havenmconstruction.com/#business',
        name: 'Haven M Construction',
        url: 'https://www.havenmconstruction.com/',
        description:
          'Haven M Construction provides commercial construction, design-build, and renovation services.',
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey',
        },
      },
      {
        '@type': 'Service',
        '@id': 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj#service',
        name: 'Veterinary Hospital Construction',
        serviceType: [
          'Veterinary Hospital Construction',
          'Veterinary Clinic Construction',
          'Animal Hospital Construction',
          'Veterinary Design-Build',
          'Veterinary Clinic Renovation',
        ],
        description:
          'Professional veterinary hospital construction, animal hospital design-build, and veterinary clinic renovation services in Somerset County, New Jersey.',
        provider: {
          '@id': 'https://www.havenmconstruction.com/#business',
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey',
        },
        url: 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj#breadcrumb',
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
            name: 'Veterinary Hospital Construction Somerset County, NJ',
            item: 'https://www.havenmconstruction.com/veterinary-hospital-construction-somerset-county-nj',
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
      <VeterinaryHospitalSomersetCountyPage />
    </>
  );
}
