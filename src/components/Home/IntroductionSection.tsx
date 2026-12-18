export default function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="relative bg-linen border-t border-forest/10 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest-deep">
              <span className="inline-block h-px w-10 bg-forest-deep/60" />
              Verona, NJ · Northern New Jersey
            </div>

            <h2 className="font-display text-[clamp(2rem,3.5vw,3.4rem)] leading-[1.04] tracking-[-0.02em] text-forest">
              Construction &amp;{' '}
              <span className="italic text-terracotta">Design-Build Services</span>{' '}
              in Northern New Jersey
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-10">
            <div className="space-y-5 text-[16px] sm:text-[17px] leading-relaxed text-forest-deep">
              <p>
                Haven M Construction is a Northern New Jersey construction company specializing in veterinary hospital construction, commercial construction, design-build services, and custom residential projects.
              </p>
              <p>
                Based in Verona, New Jersey, we work with business owners, veterinary professionals, and homeowners to create functional, thoughtfully designed spaces.
              </p>
              <p>
                Our approach combines careful project planning, construction coordination, quality materials, and attention to detail. Whether you&apos;re developing a veterinary hospital, renovating a commercial property, or expanding your home, our team is committed to delivering a construction experience built around your project&apos;s needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
