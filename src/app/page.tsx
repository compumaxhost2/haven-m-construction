import type { Metadata } from 'next';
import HomePage from '../components/Home';

export const metadata: Metadata = {
  title: 'Luxury Design-Build & Commercial Contractor | Haven M Construction',
  description: 'Premier design-build contractor serving Northern NJ. Specializing in luxury whole-home additions, boutique offices & veterinary hospital construction. Call today.',
  alternates: {
    canonical: 'https://www.havenmconstruction.com/',
  },
  openGraph: {
    title: 'Luxury Design-Build & Commercial Contractor | Haven M Construction',
    description: 'Premier design-build contractor serving Northern NJ. Specializing in luxury whole-home additions, boutique offices & veterinary hospital construction.',
    url: 'https://www.havenmconstruction.com/',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Haven M Construction luxury design-build and commercial contractor in Northern NJ',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Design-Build & Commercial Contractor | Haven M Construction',
    description: 'Premier design-build contractor serving Northern NJ. Specializing in luxury whole-home additions, boutique offices & veterinary hospital construction.',
    images: ['https://www.havenmconstruction.com/images/og-image.webp'],
  },
};

export default function Page() {
  return <HomePage />;
}
