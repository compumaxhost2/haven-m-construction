"use client";
import React from 'react';
import { motion } from 'framer-motion';
import {
  ServicePageWrapper,
  PremiumHero,
  ContentWrapper,
  CinematicCard,
  GlassCard,
  PremiumCTA,
  fadeIn,
  staggerContainer,
} from '../../../components/ServiceLayouts';

const veterinaryServices = [
  'New veterinary hospital and animal hospital construction',
  'Veterinary clinic construction and renovation',
  'Custom design-build construction',
  'Examination rooms and treatment areas',
  'Clinical and surgical suite construction',
  'Hospital expansions and additions',
  'Interior improvements and construction management',
];

const whyChooseItems = [
  {
    title: 'Integrated Design-Build',
    description: 'Coordinated planning and construction.',
  },
  {
    title: 'Thoughtful Planning',
    description: 'Budgeting, materials, and project preparation.',
  },
  {
    title: 'Quality Craftsmanship',
    description: 'Attention to construction details and finishes.',
  },
  {
    title: 'Owner-Led Management',
    description: 'Direct principal involvement and project oversight.',
  },
  {
    title: 'Personalized Service',
    description: 'Solutions based on your facility’s needs and goals.',
  },
];

const somersetTowns = [
  'Bridgewater',
  'Somerville',
  'Hillsborough',
  'Bernardsville',
  'Basking Ridge',
  'Warren',
  'Branchburg',
  'Bedminster',
  'Franklin Township',
  'Watchung',
  'Raritan',
  'Bound Brook',
];

const somersetFaqs = [
  {
    q: 'Do you provide veterinary hospital construction in Somerset County, NJ?',
    a: 'Yes. Haven M Construction provides veterinary hospital construction and design-build services in Somerset County and surrounding communities.',
  },
  {
    q: 'Can you build a new animal hospital?',
    a: 'Yes. Services include new veterinary hospital construction, custom animal hospital projects, and specialized clinical spaces.',
  },
  {
    q: 'Do you renovate existing veterinary clinics?',
    a: 'Yes. Renovation services include interior improvements, remodeling, facility expansions, and space upgrades.',
  },
  {
    q: 'What is included in veterinary design-build services?',
    a: 'Design-build coordinates project planning, budgeting, material selection, and construction through one streamlined process.',
  },
  {
    q: 'How can I discuss my veterinary construction project?',
    a: 'Contact Haven M Construction by phone to discuss your project requirements and construction goals.',
  },
];

export default function VeterinaryHospitalSomersetCountyPage() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <ServicePageWrapper>
      <PremiumHero
        badge="SOMERSET COUNTY, NJ"
        title={
          <>
            Veterinary Hospital Construction in <br />
            <span className="italic text-terracotta">Somerset County, NJ</span>
          </>
        }
        description="Haven M Construction provides veterinary hospital construction and design-build services in Somerset County, NJ. We work with veterinary practice owners to plan and build functional animal hospitals, veterinary clinics, treatment areas, and specialized clinical spaces. Whether you are building a new facility, expanding an existing hospital, or renovating a veterinary clinic, we focus on thoughtful planning, quality craftsmanship, and construction tailored to your facility's needs. Call Haven M Construction: 201-264-3506"
        servingLabel="Back to:"
        servingLinks={[
          { name: 'All Veterinary Hospital', path: '/services/veterinary-hospital-construction-nj' },
        ]}
      />

      <ContentWrapper>
        {/* --- VETERINARY HOSPITAL CONSTRUCTION SERVICES --- */}
        <CinematicCard>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <motion.div
                variants={fadeIn}
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-terracotta mb-8"
              >
                <span className="inline-block h-px w-10 bg-terracotta/60" /> Clinical Construction
              </motion.div>
              <motion.h2
                variants={fadeIn}
                className="font-display text-4xl sm:text-5xl text-linen mb-8 tracking-[-0.02em]"
              >
                Veterinary Hospital <br />
                <span className="italic text-terracotta">Construction Services</span>
              </motion.h2>
              <p className="text-[16px] leading-[1.8] text-linen/80 font-light border-t border-white/10 pt-6">
                Our veterinary construction services include:
              </p>
            </div>

            <div className="lg:col-span-7">
              <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                {veterinaryServices.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors hover:bg-white/10"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-terracotta/80 flex-shrink-0" />
                    <span className="text-[15px] text-linen/90 leading-[1.6]">{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </CinematicCard>

        {/* --- DESIGN-BUILD, RENOVATION & WHY CHOOSE HAVEN M --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
        >
          <motion.div variants={fadeIn} className="bg-white/50 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm">
            <div className="w-16 h-px bg-terracotta/30 mb-8" />
            <h2 className="font-display text-3xl sm:text-4xl text-forest mb-6 tracking-[-0.02em]">
              Veterinary Hospital <span className="italic text-terracotta">Design-Build and Renovation</span>
            </h2>
            <div className="space-y-5 text-[16px] leading-[1.8] text-forest-deep/85 font-light">
              <p>
                Our integrated design-build approach coordinates project planning, budgeting, material selection, and construction. We help create practical spaces that support veterinary staff, daily operations, and patient care.
              </p>
              <p>
                For existing facilities, our veterinary hospital remodeling services can improve layouts, update interiors, expand treatment areas, and make better use of available space.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeIn} className="bg-white/50 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm">
            <div className="w-16 h-px bg-terracotta/30 mb-8" />
            <h2 className="font-display text-3xl sm:text-4xl text-forest mb-6 tracking-[-0.02em]">
              Why Choose <span className="italic text-terracotta">Haven M Construction?</span>
            </h2>
            <ul className="space-y-4">
              {whyChooseItems.map((item) => (
                <li key={item.title} className="border-b border-forest/10 pb-3 last:border-b-0 last:pb-0">
                  <span className="font-medium text-forest">{item.title}:</span>{' '}
                  <span className="text-[15px] text-forest-deep/85 font-light">{item.description}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* --- SERVING SOMERSET COUNTY --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="bg-white/60 backdrop-blur-sm p-8 sm:p-12 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
        >
          <motion.div variants={fadeIn} className="max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl text-forest mb-4 tracking-[-0.02em]">
              Serving <span className="italic text-terracotta">Somerset County, NJ</span>
            </h2>
            <p className="text-[16px] leading-[1.8] text-forest-deep/85 font-light">
              Haven M Construction serves veterinary construction projects in Bridgewater, Somerville, Hillsborough, Bernardsville, Basking Ridge, Warren, Branchburg, Bedminster, Franklin Township, Watchung, Raritan, Bound Brook, and surrounding Somerset County communities.
            </p>
          </motion.div>

          <motion.div variants={fadeIn} className="mt-8 flex flex-wrap gap-2.5">
            {somersetTowns.map((town) => (
              <span
                key={town}
                className="rounded-full border border-forest/15 bg-linen px-4 py-2 text-xs sm:text-sm font-medium text-forest"
              >
                {town}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* --- FAQ --- */}
        <GlassCard>
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.h2
              variants={fadeIn}
              className="font-display text-4xl sm:text-5xl text-forest mb-6 tracking-[-0.02em] text-center"
            >
              Frequently Asked <span className="italic text-terracotta">Questions</span>
            </motion.h2>
            <div className="border-t border-forest/15 mt-8">
              {somersetFaqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.q} className="border-b border-forest/10 overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full text-left py-6 sm:py-8 flex items-start sm:items-center justify-between focus:outline-none group gap-6"
                    >
                      <h3 className="font-display text-[18px] sm:text-[22px] leading-snug text-forest group-hover:text-terracotta transition-colors pt-1 sm:pt-0">
                        {faq.q}
                      </h3>
                      <span
                        className={`flex-shrink-0 w-10 h-10 rounded-full border border-forest/15 flex items-center justify-center text-forest transition-transform duration-500 mt-1 sm:mt-0 ${
                          isOpen ? 'rotate-45 bg-forest/5' : ''
                        }`}
                      >
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: [0.2, 0.65, 0.3, 0.9] }}
                    >
                      <p className="text-forest-deep/80 text-[15px] sm:text-[16px] leading-[1.8] font-light pb-8 pr-4 sm:pr-20">
                        {faq.a}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </GlassCard>
      </ContentWrapper>

      <PremiumCTA
        title={
          <>
            Start Your Veterinary Hospital <br className="hidden sm:block" />
            <span className="italic text-terracotta">Construction Project</span>
          </>
        }
        description={
          <>
            <p>
              Planning a new animal hospital or renovating an existing veterinary clinic in Somerset County, NJ? Contact Haven M Construction to discuss your project.
            </p>
            <p className="font-medium text-linen/90 border-t border-white/10 pt-6 mt-6">
              Phone:{' '}
              <a href="tel:+12012643506" className="underline decoration-terracotta/60 hover:text-terracotta transition-colors">
                201-264-3506
              </a>
              {' · '}
              Website:{' '}
              <a href="https://www.havenmconstruction.com/" className="underline decoration-terracotta/60 hover:text-terracotta transition-colors">
                https://www.havenmconstruction.com/
              </a>
            </p>
          </>
        }
      />
    </ServicePageWrapper>
  );
}
