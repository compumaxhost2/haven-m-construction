import Link from 'next/link';
import Image from 'next/image';
import img31 from '../../assets/31.webp';
import addition6 from '../../assets/6.webp';
import asset5 from '../../assets/asset-5.webp';

const featuredProjects = [
  {
    name: 'Animal Healthcare Facility',
    location: 'New Jersey',
    type: 'Veterinary Hospital Construction',
    description:
      'A specialized animal healthcare facility designed to support veterinary professionals, staff and patients.',
    image: img31,
    alt: 'Completed veterinary hospital interior constructed by Haven M Construction in New Jersey',
    href: '/showcase',
  },
  {
    name: 'Whole-Home Residential Addition',
    location: 'New Jersey',
    type: 'Residential Home Addition',
    description:
      'A thoughtfully planned residential expansion focused on functionality, space and craftsmanship.',
    image: addition6,
    alt: 'Completed luxury residential home addition in New Jersey by Haven M Construction',
    href: '/showcase',
  },
  {
    name: 'Commercial Office Build-Out',
    location: 'New Jersey',
    type: 'Commercial Office Construction',
    description:
      "A professional commercial space developed around the client's operational needs.",
    image: asset5,
    alt: 'Completed commercial office interior built by Haven M Construction in New Jersey',
    href: '/showcase',
  },
];

export default function PortfolioSection() {
  return (
    <section
      id="work"
      className="mesh-sage relative overflow-hidden py-14 sm:py-20"
    >
      <div className="pointer-events-none absolute -top-40 -right-48 h-[650px] w-[650px] rounded-full bg-gradient-to-bl from-[#9dbd90] to-[#c7e3bb] opacity-45 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[650px] w-[650px] rounded-full bg-gradient-to-tr from-[#e58a5b] to-[#f3cbab] opacity-45 blur-[130px]" />
      <div className="pointer-events-none absolute right-[-6%] top-24 h-[420px] w-[420px] rounded-full bg-clay/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <header className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="col-span-12 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest sm:text-olive">
            <span className="inline-block h-px w-10 bg-forest/60 sm:bg-olive/60" />
            Selected Work
          </div>

          <div className="col-span-12 lg:col-span-8">
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[1.02] tracking-[-0.02em] text-forest">
              Featured Construction Projects in{' '}
              <span className="italic text-clay">New Jersey</span>
            </h2>
          </div>

          <p className="col-span-12 max-w-md text-sm leading-relaxed sm:text-base text-forest lg:col-span-4">
            Completed veterinary, residential, and commercial spaces built across Northern New Jersey with careful planning and craftsmanship.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link
              key={project.name}
              href={project.href}
              aria-label={`${project.name} — ${project.type}`}
              className="group relative overflow-hidden rounded-[24px] border border-forest/15 bg-forest/10 aspect-[4/3] shadow-[0_20px_50px_-24px_rgba(28,58,42,0.22)] transition-all duration-300 hover:border-clay/60"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/showcase"
            className="inline-flex items-center justify-center gap-4 rounded-full !bg-forest px-10 py-4 min-w-[260px] text-lg font-semibold !text-white !opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
          >
            Explore Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
