import type { Metadata } from 'next';
import ValueEngineeringSomersetCountyPage from '../../../../components/ServiceViews/ValueEngineering/SomersetCounty';

export const metadata: Metadata = {
  title: 'Construction Value Engineering Somerset County, NJ | Haven M',
  description:
    'Explore construction value engineering in Somerset County, NJ. Haven M Construction helps evaluate materials, costs, and building solutions.',
  keywords:
    'Construction Value Engineering Somerset County NJ, Value Engineering Services Somerset County NJ, Construction Value Engineering NJ, Value Engineering Consultant NJ, Construction Cost Optimization NJ, Construction Cost Reduction Services NJ, Commercial Construction Value Engineering NJ, Construction Budget Optimization NJ, Building Cost Optimization Somerset County NJ, Value Engineering Contractor NJ',
  authors: [{ name: 'Haven M Construction' }],
  alternates: {
    canonical: 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj',
  },
  robots: 'index,follow',
  referrer: 'strict-origin-when-cross-origin',
  openGraph: {
    type: 'website',
    title: 'Construction Value Engineering Somerset County, NJ | Haven M Construction',
    description:
      'Explore construction value engineering in Somerset County, NJ. Discover practical approaches to evaluating materials, construction costs, and building solutions with Haven M Construction.',
    url: 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/value-engineering-construction.jpg',
        alt: 'Construction value engineering and building cost optimization by Haven M Construction in Somerset County, NJ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Construction Value Engineering Somerset County, NJ | Haven M Construction',
    description:
      'Explore construction value engineering in Somerset County, NJ. Evaluate materials, project costs, and practical building solutions with Haven M Construction.',
    images: ['https://www.havenmconstruction.com/images/value-engineering-construction.jpg'],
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
        '@type': 'Organization',
        '@id': 'https://www.havenmconstruction.com/#organization',
        name: 'Haven M Construction',
        url: 'https://www.havenmconstruction.com/',
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj#webpage',
        url: 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj',
        name: 'Construction Value Engineering in Somerset County, NJ',
        description:
          'Haven M Construction provides construction value engineering in Somerset County, NJ, helping optimize project costs, materials and building solutions.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://www.havenmconstruction.com/#website',
          name: 'Haven M Construction',
          url: 'https://www.havenmconstruction.com/',
        },
        about: {
          '@id': 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj#service',
        },
        breadcrumb: {
          '@id': 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj#breadcrumb',
        },
      },
      {
        '@type': 'Service',
        '@id': 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj#service',
        name: 'Construction Value Engineering',
        serviceType: 'Construction Value Engineering Services',
        description:
          'Construction value engineering evaluates materials, designs, building systems, and construction methods to identify opportunities for improved project value, cost optimization, functionality, and long-term performance.',
        provider: {
          '@id': 'https://www.havenmconstruction.com/#organization',
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Somerset County, New Jersey',
        },
        url: 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj#breadcrumb',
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
            name: 'Construction Value Engineering',
            item: 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.havenmconstruction.com/value-engineering-somerset-county-nj#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is construction value engineering?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Construction value engineering is a systematic process of evaluating materials, designs, building systems, and construction methods to identify opportunities for improved value. It considers project requirements, initial costs, functionality, durability, safety, and long-term expenses.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can value engineering reduce construction costs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Value engineering can identify opportunities to reduce unnecessary expenses through alternative materials, simplified designs, or more efficient construction methods. Savings depend on the project and available alternatives.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does construction value engineering compromise quality?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Properly conducted value engineering aims to maintain required functionality, safety, and performance while evaluating cost-effective alternatives. Proposed changes should be reviewed against original project specifications and applicable requirements.',
            },
          },
          {
            '@type': 'Question',
            name: 'When should value engineering be considered?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Value engineering is generally most beneficial during the early design and preconstruction stages. Reviewing alternatives before materials are purchased or construction begins provides greater flexibility to evaluate design changes and potential cost efficiencies.',
            },
          },
          {
            '@type': 'Question',
            name: 'What factors are evaluated during value engineering?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Common considerations include material costs, labor requirements, building systems, construction methods, design complexity, installation requirements, durability, and maintenance expenses. The specific factors depend on project requirements.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is value engineering suitable for residential construction?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Residential projects can benefit from reviewing material selections, structural requirements, building systems, layouts, and construction methods to identify appropriate alternatives that support homeowner priorities and budgets.',
            },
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
      <ValueEngineeringSomersetCountyPage />
    </>
  );
}
