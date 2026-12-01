import type { Metadata } from 'next';
import HomePage from '../components/Home';

export const metadata: Metadata = {
  title: 'Veterinary Construction & Design-Build NJ | Haven M',
  description: 'Northern NJ veterinary hospital & animal clinic builder. Specializing in medical build-outs, luxury home additions & boutique offices. Call Haven M.',
  alternates: {
    canonical: 'https://www.havenmconstruction.com/',
  },
  openGraph: {
    title: 'Veterinary Construction & Design-Build NJ | Haven M',
    description: 'Northern NJ veterinary hospital & animal clinic builder. Specializing in medical build-outs, luxury home additions & boutique offices.',
    url: 'https://www.havenmconstruction.com/',
    siteName: 'Haven M Construction',
    images: [
      {
        url: 'https://www.havenmconstruction.com/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Haven M Construction veterinary hospital construction and design-build in Northern NJ',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veterinary Construction & Design-Build NJ | Haven M',
    description: 'Northern NJ veterinary hospital & animal clinic builder. Specializing in medical build-outs, luxury home additions & boutique offices.',
    images: ['https://www.havenmconstruction.com/images/og-image.webp'],
  },
};

export default function Page() {
  return <HomePage />;
}
