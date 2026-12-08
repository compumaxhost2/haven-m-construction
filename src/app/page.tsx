import type { Metadata } from 'next';
import HomePage from '../components/Home';

export const metadata: Metadata = {
  title: 'Veterinary Hospital & Design-Build Contractor NJ | Haven M',
  description: 'Haven M Construction provides veterinary hospital construction, commercial design-build, and custom home additions throughout Northern New Jersey. Based in Verona, NJ. Contact us to discuss your project.',
  alternates: {
    canonical: 'https://www.havenmconstruction.com/',
  },
  openGraph: {
    title: 'Veterinary Hospital & Design-Build Contractor NJ | Haven M',
    description: 'Haven M Construction provides veterinary hospital construction, commercial design-build, and custom home additions throughout Northern New Jersey. Based in Verona, NJ. Contact us to discuss your project.',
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
    title: 'Veterinary Hospital & Design-Build Contractor NJ | Haven M',
    description: 'Haven M Construction provides veterinary hospital construction, commercial design-build, and custom home additions throughout Northern New Jersey. Based in Verona, NJ. Contact us to discuss your project.',
    images: ['https://www.havenmconstruction.com/images/og-image.webp'],
  },
};

export default function Page() {
  return <HomePage />;
}
