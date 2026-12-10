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

const officeBuildOutServices = [
  {
    title: 'Office build-outs',
    description: 'Transforming commercial interior space into a functional workplace.',
  },
  {
    title: 'Office remodeling',
    description: 'Updating existing office layouts and interior environments.',
  },
  {
    title: 'Reception and lobby improvements',
    description: 'Creating a professional first impression for clients and visitors.',
  },
  {
    title: 'Conference room construction',
    description: 'Developing dedicated spaces for meetings and collaboration.',
  },
  {
    title: 'Private office layouts',
    description: 'Organizing workspaces to support privacy and daily operations.',
  },
  {
    title: 'Commercial interior improvements',
    description: 'Updating finishes, partitions, and other interior elements.',
  },
];

const planningConsiderations = [
  'Available square footage and space utilization.',
  'Employee workflow and room arrangement.',
  'Lighting and electrical requirements.',
  'Flooring, wall finishes, and interior materials.',
  'Accessibility and applicable building requirements.',
  'Conference rooms and client-facing areas.',
  'Future flexibility and business growth.',
];

const officeApproach = [
  {
    num: '01',
    title: 'Project discussion',
    description: 'Identify your business requirements, preferred layout, and construction goals.',
  },
  {
    num: '02',
    title: 'Project assessment',
    description: 'Review the existing space and determine the work required.',
  },
  {
    num: '03',
    title: 'Scope and planning',
    description: 'Establish project requirements, materials, and relevant construction considerations.',
  },
  {
    num: '04',
    title: 'Construction coordination',
    description: 'Organize the approved construction work and applicable trade requirements.',
  },
  {
    num: '05',
    title: 'Project completion',
    description: 'Review the completed work against the agreed project scope.',
  },
];

const faqs = [
  {
    q: '1. What does a boutique office construction contractor do?',
    a: 'A boutique office construction contractor helps businesses develop customized professional workspaces. Depending on the project, construction may include office layouts, reception areas, conference rooms, private offices, interior finishes, and commercial space improvements.',
  },
  {
    q: '2. How much does commercial office construction cost in Somerset County, NJ?',
    a: 'The cost depends on office size, existing conditions, construction requirements, material selections, labor, and the complexity of the proposed layout. A project assessment and clearly defined scope are important for obtaining an accurate estimate.',
  },
  {
    q: '3. What is included in a commercial office build-out?',
    a: "A commercial office build-out can include interior partitions, drywall, flooring, ceilings, lighting, reception areas, conference rooms, and other improvements. The exact scope depends on the property's existing condition and the business's requirements.",
  },
  {
    q: '4. Can an existing office be remodeled without changing the entire layout?',
    a: 'Yes. Some office renovation projects focus on improving finishes, updating individual rooms, replacing flooring, or modernizing reception and meeting areas without completely restructuring the existing floor plan.',
  },
  {
    q: '5. What is the difference between office renovation and office build-out?',
    a: 'Office renovation generally involves improving or updating an existing workspace. An office build-out typically involves preparing or transforming commercial interior space to accommodate a particular business or tenant.',
  },
  {
    q: '6. How long does an office construction project take?',
    a: 'The timeline depends on the size, scope, material availability, site conditions, design requirements, permits, and inspections. A project-specific schedule should be established after reviewing the proposed work.',
  },
  {
    q: '7. How do I choose a commercial general contractor in Somerset County, NJ?',
    a: "Review the contractor's relevant commercial project experience, insurance, applicable registrations and qualifications, references, written scope, pricing transparency, communication process, and ability to coordinate required trades and permits.",
  },
];

export default function BoutiqueOfficeSomersetCountyPage() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <ServicePageWrapper>
      <PremiumHero
        badge="SOMERSET COUNTY, NJ"
        titleClassName="text-[clamp(2.5rem,5.8vw,5rem)] leading-[1.02] tracking-[-0.025em]"
        title={
          <>
            Boutique Office Construction &amp; Commercial Office Renovation in{' '}
            <span className="italic text-terracotta">Somerset County, NJ</span>
          </>
        }
        description="Haven M Construction provides a point of contact for businesses exploring boutique office construction, commercial office renovations, and customized office build-outs in Somerset County, New Jersey. Whether you are planning a new professional workspace, updating an existing office, or transforming commercial interior space, the right construction approach starts with understanding your business requirements, available space, and project goals. If you are searching for an office construction contractor in Somerset County, NJ, contact Haven M Construction to discuss your project and explore the next steps."
        servingLabel="Back to:"
        servingLinks={[{ name: 'All Boutique Offices', path: '/services/boutique-office-construction' }]}
      />

      <ContentWrapper>
        {/* --- DESIGNED AROUND YOUR BUSINESS & SERVICES --- */}
        <CinematicCard>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <motion.div
                variants={fadeIn}
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-terracotta mb-6"
              >
                <span className="inline-block h-px w-10 bg-terracotta/60" /> Commercial Workspaces
              </motion.div>
              <motion.h2
                variants={fadeIn}
                className="font-display text-4xl sm:text-5xl text-linen mb-6 tracking-[-0.02em]"
              >
                Boutique Office Construction{' '}
                <span className="italic text-terracotta">Designed Around Your Business</span>
              </motion.h2>
              <div className="space-y-4 text-[16px] leading-[1.8] text-linen/80 font-light">
                <p>
                  Boutique office construction focuses on creating professional workspaces that reflect a company&apos;s identity, operational needs, and preferred environment. Unlike a generic office layout, a customized office construction project considers how employees, clients, and visitors will use the space.
                </p>
                <p>
                  A thoughtfully planned office can incorporate private offices, reception areas, conference rooms, collaborative workspaces, and functional common areas.
                </p>
                <p>
                  The objective is to create an office environment that balances appearance, functionality, and practical use of available space.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl text-linen mb-4 tracking-[-0.02em]">
                Commercial Office Renovation and <span className="italic text-terracotta">Office Build-Out Services</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-linen/75 font-light mb-6">
                Businesses often need more than a basic interior update. A commercial office renovation or tenant improvement project may involve reconfiguring existing space, updating finishes, or preparing a commercial suite for a new business. Depending on the approved project scope, office construction and renovation work may include:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {officeBuildOutServices.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors hover:bg-white/10"
                  >
                    <h3 className="font-display text-xl text-linen mb-2">{item.title}</h3>
                    <p className="text-[14px] text-linen/75 leading-[1.6] font-light">{item.description}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-linen/60 italic">
                The appropriate scope depends on the property&apos;s existing condition, business requirements, and construction plans.
              </p>
            </div>
          </div>
        </CinematicCard>

        {/* --- CUSTOMIZED PLANNING & APPROACH --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
        >
          <motion.div
            variants={fadeIn}
            className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
          >
            <h2 className="font-display text-3xl sm:text-4xl text-forest mb-4 tracking-[-0.02em]">
              Customized Office Construction for{' '}
              <span className="italic text-terracotta">Professional Businesses</span>
            </h2>
            <p className="text-[15px] leading-[1.75] text-forest-deep/85 font-light mb-5">
              Every business has different workspace requirements. A professional services office may prioritize private offices and meeting rooms, while another company may need open work areas, collaborative spaces, and an efficient reception layout. Boutique office construction considers these differences when planning a commercial interior.
            </p>
            <h3 className="font-display text-xl text-forest mb-3">Important planning considerations include:</h3>
            <ul className="space-y-2.5 text-[15px] text-forest-deep/85 font-light">
              {planningConsiderations.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-terracotta flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm italic text-forest-deep/70">
              Considering these details early can help establish a clearer construction scope.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
          >
            <h2 className="font-display text-3xl sm:text-4xl text-forest mb-4 tracking-[-0.02em]">
              Our Approach to <span className="italic text-terracotta">Commercial Office Construction</span>
            </h2>
            <p className="text-[15px] leading-[1.75] text-forest-deep/85 font-light mb-6">
              A successful office construction project begins with understanding the property and the intended result.
            </p>
            <div className="space-y-4">
              {officeApproach.map((step) => (
                <div key={step.num} className="flex gap-4 border-b border-forest/10 pb-3.5 last:border-b-0 last:pb-0">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta pt-1">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-forest">{step.title}</h3>
                    <p className="text-[14px] text-forest-deep/85 font-light leading-[1.6]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm italic text-forest-deep/70">
              The exact process depends on the size and complexity of the project.
            </p>
          </motion.div>
        </motion.div>

        {/* --- COST FACTORS & WHY CONSIDER --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        >
          <motion.div
            variants={fadeIn}
            className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
          >
            <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
              What Affects the Cost of Office Construction in{' '}
              <span className="italic text-terracotta">Somerset County, NJ?</span>
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.75] text-forest-deep/85 font-light">
              <p>
                Commercial office construction costs depend on several project-specific factors. These may include the size of the office, existing building conditions, material selections, interior layout changes, electrical and plumbing requirements, HVAC modifications, and permit requirements.
              </p>
              <p>
                A basic interior refresh may require a different investment than a complete commercial office build-out.
              </p>
              <p>
                For an accurate project estimate, the contractor should evaluate the proposed work, property conditions, and material requirements before establishing pricing.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
          >
            <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
              Why Consider Haven M Construction for{' '}
              <span className="italic text-terracotta">Your Office Project?</span>
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.75] text-forest-deep/85 font-light">
              <p>
                Choosing a commercial construction contractor is an important decision for any business. You want a construction partner who understands the purpose of the space, the importance of practical planning, and the details involved in commercial interior improvements.
              </p>
              <p>
                Haven M Construction is the business to contact to discuss your boutique office construction and commercial renovation requirements in Somerset County, NJ.
              </p>
              <p>
                Before starting, discuss your expected scope, project priorities, schedule, material preferences, and any building or landlord requirements.
              </p>
            </div>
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
              {faqs.map((faq, i) => {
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
            Start Planning Your <br className="hidden sm:block" />
            <span className="italic text-terracotta">Office Construction Project</span>
          </>
        }
        description={
          <>
            <p>
              Planning a boutique office renovation, commercial office build-out, or professional workspace improvement in Somerset County, New Jersey?
            </p>
            <p className="mt-4">
              Contact Haven M Construction to discuss your construction goals and determine the appropriate next steps for your commercial property. Ready to discuss your project? Get in touch with Haven M Construction today.
            </p>
          </>
        }
      />
    </ServicePageWrapper>
  );
}
