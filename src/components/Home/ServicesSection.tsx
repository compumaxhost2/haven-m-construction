import Link from 'next/link';
import Image from 'next/image';

import img31 from '../../assets/31.webp';
import addition6 from '../../assets/6.webp';
import asset5 from '../../assets/asset-5.webp';
import asset7 from '../../assets/asset-7.webp';

const homepageServices = [
  {
    num: '01',
    title: 'Veterinary Hospital Construction',
    description:
      'Specialized construction for veterinary hospitals, animal clinics, surgical suites and healthcare facilities.',
    buttonText: 'Explore Veterinary Construction',
    href: '/services/veterinary-hospital-construction-nj',
    image: img31,
    alt: 'Completed veterinary hospital and animal clinic interior built by Haven M Construction in New Jersey',
  },
  {
    num: '02',
    title: 'Residential Construction & Home Additions',
    description:
      "Custom home additions and residential construction designed around your property's needs and lifestyle.",
    buttonText: 'Explore Residential Services',
    href: '/services/whole-home-additions',
    image: addition6,
    alt: 'Custom residential construction and home addition project in Northern New Jersey',
  },
  {
    num: '03',
    title: 'Commercial Construction',
    description:
      'Commercial renovations, office build-outs and thoughtfully planned business environments.',
    buttonText: 'Explore Commercial Services',
    href: '/services/boutique-office-construction',
    image: asset5,
    alt: 'Commercial renovation and office build-out by Haven M Construction in New Jersey',
  },
  {
    num: '04',
    title: 'Design-Build Services',
    description:
      'Coordinated project planning, design collaboration and construction management.',
    buttonText: 'Explore Design-Build',
    href: '/services/design-build',
    image: asset7,
    alt: 'Architectural planning and coordinated design-build construction services',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-sand py-14 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-6%] h-[380px] w-[380px] rounded-full bg-sage/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <header className="mb-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="col-span-12 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest-deep">
            <span className="inline-block h-px w-10 bg-forest-deep/60" />
            What We Build
          </div>

          <div className="col-span-12 lg:col-span-8">
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[1.02] tracking-[-0.02em] text-forest">
              Our Construction &amp;{' '}
              <span className="italic text-terracotta">Design-Build Services</span>
            </h2>
          </div>

          <p className="col-span-12 text-sm sm:text-base leading-relaxed text-forest-deep lg:col-span-4">
            Every project is led with careful planning, transparent communication, and attention to detail across Northern New Jersey.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {homepageServices.map((service) => (
            <article
              key={service.num}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-forest/10 bg-linen transition-all duration-300 hover:border-clay/60 hover:shadow-[0_24px_60px_-24px_rgba(28,58,42,0.18)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest/10">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-linen/90 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.2em] text-forest backdrop-blur-sm">
                  {service.num}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl leading-tight text-forest">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-forest-deep">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-forest/10">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-forest px-3.5 py-2 text-[12px] font-medium text-linen transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {service.buttonText} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
