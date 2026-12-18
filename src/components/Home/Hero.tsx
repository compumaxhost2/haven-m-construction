"use client";
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import img31 from '../../assets/31.webp';
import asset5 from '../../assets/asset-5.webp';
import asset8 from '../../assets/asset-8.webp';

import HeroBackground from './Hero/HeroBackground';
import HeroStats from './Hero/HeroStats';

const HERO_IMG = asset8;
const CLINIC_IMG = img31;
const OFFICE_IMG = asset5;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-48 pb-14 sm:pt-52 sm:pb-16 lg:pt-56"
      style={{
        backgroundColor: '#F6F4EE',
        backgroundImage: [
          'radial-gradient(ellipse 140% 120% at -10% 90%, rgba(210,125,85,0.50) 0%, rgba(210,125,85,0.18) 40%, transparent 70%)',
          'radial-gradient(ellipse 120% 140% at 110% 10%, rgba(138,168,125,0.45) 0%, rgba(138,168,125,0.15) 40%, transparent 70%)',
          'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(246,244,238,0.7) 0%, transparent 100%)',
        ].join(', '),
      }}
    >
      <HeroBackground />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="col-span-12 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest-deep">
            <span className="inline-block h-px w-10 bg-forest-deep/60" />
            Est. 2000 · Veterinary &amp; Design-Build Studio
          </div>

          <h1 className="font-display col-span-12 text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.08] tracking-[-0.02em] text-forest lg:col-span-7">
            Veterinary Hospital Construction &amp;{' '}
            <span className="italic text-terracotta">Design-Build Contractor</span>{' '}
            in Northern New Jersey
          </h1>

          <div className="col-span-12 flex flex-col justify-start gap-5 lg:col-span-5 lg:pt-0">
            <p className="max-w-xl text-[15px] leading-relaxed text-forest-deep">
              Haven M Construction specializes in veterinary hospital construction, commercial design-build, and custom residential construction throughout Northern New Jersey. From specialized animal healthcare facilities to thoughtfully designed home additions and commercial spaces, we bring careful planning, quality craftsmanship, and a detail-driven approach to every project.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-linen transition-transform hover:scale-[1.03] active:scale-[0.97]">
                Discuss Your Project <span aria-hidden="true">→</span>
              </Link>
              <Link href="/showcase" className="inline-flex items-center gap-1 text-sm font-medium text-forest-deep hover:text-forest transition-colors">
                Explore Our Work <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-8">
            <figure className="relative overflow-hidden rounded-[24px] aspect-[16/10] lg:aspect-auto lg:h-[420px] shadow-[0_32px_80px_-24px_rgba(28,58,42,0.35)] bg-[#1C3A2A]/10">
              <Image
                src={HERO_IMG}
                alt="Sunlit residence interior — Ridgemont Residence"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 800px"
                quality={70}
                className="h-full w-full object-cover origin-center"
              />
            </figure>
          </div>

          <div className="col-span-12 grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
            <figure className="relative overflow-hidden rounded-[18px] aspect-[4/3] lg:aspect-auto lg:h-[202px] bg-[#1C3A2A]/10">
              <Image
                src={CLINIC_IMG}
                alt="Pine Grove Animal Hospital interior"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="h-full w-full object-cover origin-center"
              />
            </figure>
            <figure className="relative overflow-hidden rounded-[18px] aspect-[4/3] lg:aspect-auto lg:h-[202px] bg-[#1C3A2A]/10">
              <Image
                src={OFFICE_IMG}
                alt="Cedar & Stone boutique office interior"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="h-full w-full object-cover origin-center"
              />
            </figure>
          </div>
        </div>

        <HeroStats />
      </div>
    </section>
  );
}

