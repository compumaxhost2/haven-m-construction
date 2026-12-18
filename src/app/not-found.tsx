import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found | Haven M Construction',
  description:
    'The page you are looking for could not be found. Explore Haven M Construction services, showcase, or contact our team in Verona, NJ.',
  robots: 'noindex,follow',
};

export default function NotFound() {
  return (
    <main
      className="relative flex min-h-[78vh] items-center justify-center overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32"
      style={{
        backgroundColor: '#F6F4EE',
        backgroundImage: [
          'radial-gradient(ellipse 120% 100% at 0% 90%, rgba(210,125,85,0.32) 0%, transparent 65%)',
          'radial-gradient(ellipse 110% 110% at 100% 10%, rgba(138,168,125,0.28) 0%, transparent 65%)',
        ].join(', '),
      }}
    >
      <div className="relative mx-auto max-w-3xl px-4 sm:px-8 text-center">
        <div className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-olive">
          <span className="inline-block h-px w-8 bg-olive/60" />
          404 · Page Not Found
          <span className="inline-block h-px w-8 bg-olive/60" />
        </div>

        <h1 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] tracking-[-0.02em] text-forest">
          This page could not <span className="italic text-terracotta">be found</span>.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-forest-deep">
          The page you requested may have been moved or the URL may be mistyped. Use the links below to explore our construction services, project showcase, or get in touch.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-linen transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            Back to Homepage <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/60 px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-white"
          >
            Our Services
          </Link>
          <Link
            href="/showcase"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/60 px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-white"
          >
            Explore Showcase
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/60 px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
