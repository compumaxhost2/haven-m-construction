import Link from 'next/link';

const serviceCounties = [
  'Bergen County',
  'Essex County',
  'Morris County',
  'Passaic County',
  'Union County',
  'Somerset County',
];

export default function ServiceAreaSection() {
  return (
    <section
      id="service-area"
      className="relative overflow-hidden bg-sand border-t border-forest/10 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest-deep">
              <span className="inline-block h-px w-10 bg-forest-deep/60" />
              Verona, NJ · Service Area
            </div>

            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.04] tracking-[-0.02em] text-forest">
              Serving{' '}
              <span className="italic text-terracotta">Northern New Jersey</span>
            </h2>

            <p className="mt-6 text-[16px] sm:text-[17px] leading-relaxed text-forest-deep">
              Based in Verona, New Jersey, Haven M Construction provides construction and design-build services throughout Northern New Jersey.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-forest-deep font-medium">
              Our service areas include:
            </p>

            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {serviceCounties.map((county) => (
                <li
                  key={county}
                  className="rounded-xl border border-forest/10 bg-linen px-4 py-3 text-sm font-medium text-forest"
                >
                  {county}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[16px] leading-relaxed text-forest-deep">
              We work with homeowners, veterinary professionals and businesses seeking quality construction, renovations and specialized design-build services.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
              <p className="text-[16px] font-medium text-forest">
                Planning a project in Northern New Jersey? Contact Haven M Construction to discuss your goals.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-linen transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Discuss Your Project <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
