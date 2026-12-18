"use client";
import Link from 'next/link';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
        <div className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest-deep">
          <span className="inline-block h-px w-8 bg-forest-deep/60" />
          Unexpected Error
          <span className="inline-block h-px w-8 bg-forest-deep/60" />
        </div>

        <h1 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] tracking-[-0.02em] text-forest">
          Something went <span className="italic text-terracotta">wrong</span>.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-forest-deep">
          An unexpected error occurred while loading this page. You can try loading it again or return to the homepage.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-linen transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/60 px-6 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-white"
          >
            Back to Homepage <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
