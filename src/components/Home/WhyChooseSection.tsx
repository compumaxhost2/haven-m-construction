const whyChoosePoints = [
  {
    num: '01',
    title: 'Specialized Construction Experience',
    description:
      'Knowledge of veterinary, commercial and residential construction requirements.',
  },
  {
    num: '02',
    title: 'Thoughtful Project Planning',
    description:
      'Careful consideration of project goals, functionality and construction requirements.',
  },
  {
    num: '03',
    title: 'Quality Craftsmanship',
    description: 'Attention to materials, finishes and construction details.',
  },
  {
    num: '04',
    title: 'Coordinated Project Management',
    description:
      'A structured approach to project communication and construction.',
  },
  {
    num: '05',
    title: 'Northern New Jersey Service',
    description: 'Serving clients throughout Northern New Jersey.',
  },
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative overflow-hidden bg-linen border-t border-forest/10 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest-deep">
              <span className="inline-block h-px w-10 bg-forest-deep/60" />
              Why Haven M
            </div>

            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.04] tracking-[-0.02em] text-forest">
              Why Choose{' '}
              <span className="italic text-terracotta">Haven M Construction</span>?
            </h2>

            <p className="mt-6 text-[16px] sm:text-[17px] leading-relaxed text-forest-deep">
              Choosing the right construction partner is an important decision. Haven M Construction approaches every project with a focus on quality, thoughtful planning, communication and attention to detail.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {whyChoosePoints.map((point, idx) => (
                <div
                  key={point.num}
                  className={`rounded-2xl border border-forest/10 bg-card p-6 transition-colors hover:border-clay/60 ${
                    idx === whyChoosePoints.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-clay">
                    {point.num}
                  </div>
                  <h3 className="font-display text-xl text-forest">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-deep">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 border-t border-forest/10 pt-6 text-[16px] leading-relaxed text-forest font-medium">
              Our goal is to create spaces that work beautifully, function effectively and provide lasting value.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
