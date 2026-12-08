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

const additionTypes = [
  {
    title: 'First-Floor Home Additions',
    description:
      'Expand the existing footprint to accommodate additional bedrooms, family rooms, kitchens, or other living areas.',
  },
  {
    title: 'Second-Story Home Additions',
    description:
      'Create additional living space above the existing structure when expanding outward is not practical.',
  },
  {
    title: 'Multi-Room Additions',
    description:
      'Add several connected rooms to support changing household requirements.',
  },
  {
    title: 'Master Suite Additions',
    description:
      'Create a larger primary bedroom, bathroom, and additional private living space.',
  },
  {
    title: 'Family Room Additions',
    description:
      'Provide more room for everyday activities, relaxation, and entertaining.',
  },
  {
    title: 'Whole Home Expansions',
    description:
      'Combine larger additions with improvements to the existing home to create a more functional and cohesive floor plan.',
  },
];

const additionBenefits = [
  {
    title: 'More Living Space',
    description:
      'Additional rooms can make everyday activities more comfortable and provide room for growing families.',
  },
  {
    title: 'Improved Home Functionality',
    description:
      'Expanding your floor plan creates opportunities to improve how different areas of your home connect and function.',
  },
  {
    title: 'Long-Term Flexibility',
    description:
      'Additional bedrooms, bathrooms, and living areas can help accommodate changing household needs.',
  },
  {
    title: 'Remain in Your Existing Neighborhood',
    description:
      'Expanding your current home may allow you to stay in a familiar community rather than relocate.',
  },
  {
    title: 'A More Cohesive Home Design',
    description:
      "Thoughtful planning can help new construction complement the existing home's exterior appearance and interior layout.",
  },
];

const costFactors = [
  'Overall addition size and number of rooms.',
  'Foundation and structural requirements.',
  'Building materials and finish selections.',
  'Electrical, plumbing, and HVAC modifications.',
  'Site accessibility and existing property conditions.',
  'Design complexity and permit requirements.',
];

const faqs = [
  {
    q: '1. What are whole home additions?',
    a: "Whole home additions are residential construction projects that expand an existing home's living space. They can involve adding multiple rooms, extending the first floor, constructing a second story, or combining several expansion options to create a larger and more functional home.",
  },
  {
    q: '2. How much do whole home additions cost in Somerset County, NJ?',
    a: "Costs depend on the addition's size, foundation requirements, structural work, materials, finishes, plumbing, electrical systems, and site conditions. Larger and more complex projects generally require more construction planning and resources. A project-specific assessment is necessary to establish an accurate estimate.",
  },
  {
    q: '3. How long does a whole home addition take to complete?',
    a: 'Project timelines depend on the size of the addition, design complexity, permitting, construction requirements, and material availability. Larger residential expansions typically require more planning and coordination than smaller room additions.',
  },
  {
    q: '4. Do I need permits for whole home additions in Somerset County?',
    a: 'Residential additions generally require applicable construction permits. Depending on the municipality and project scope, zoning approvals and additional trade permits may also be necessary. Homeowners should confirm requirements with their local building department before beginning construction.',
  },
  {
    q: '5. What types of custom home additions are available?',
    a: 'Common options include first-floor expansions, second-story additions, master suite additions, family room expansions, multi-room additions, and larger whole home expansions. The best option depends on your property, available space, structural conditions, and household requirements.',
  },
  {
    q: '6. Is a whole home addition better than moving?',
    a: 'A home addition may be worth considering if you like your current neighborhood but need more living space. Expanding an existing home can provide an opportunity to adapt the property to your needs. However, construction costs, zoning limitations, and project complexity should be evaluated before deciding.',
  },
  {
    q: '7. How do I choose home addition contractors in Somerset County, NJ?',
    a: 'Look for appropriately registered contractors with relevant residential construction capabilities, clear written estimates, transparent communication, and a defined project scope. Ask about permits, inspections, project coordination, and examples of comparable completed work.',
  },
];

export default function WholeHomeAdditionsSomersetCountyPage() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <ServicePageWrapper>
      <PremiumHero
        badge="SOMERSET COUNTY, NJ"
        title={
          <>
            Whole Home Additions in <br />
            <span className="italic text-terracotta">Somerset County, NJ</span>
          </>
        }
        description="Expand Your Home with Custom Residential Additions. When your existing home no longer provides the space or functionality your family needs, a whole home addition can be a practical alternative to moving. Haven M Construction provides residential construction services for homeowners considering additional living space, larger rooms, and custom home expansions in Somerset County, NJ. Whether you are planning to expand your existing floor plan, add new living areas, or accommodate changing family needs, a thoughtfully planned home addition can help make your property more functional. Contact Haven M Construction to discuss your residential construction plans and explore potential options."
        servingLabel="Back to:"
        servingLinks={[{ name: 'All Whole-Home Additions', path: '/services/whole-home-additions' }]}
      />

      <ContentWrapper>
        {/* --- WHAT ARE WHOLE HOME ADDITIONS & TYPES --- */}
        <CinematicCard>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <motion.div
                variants={fadeIn}
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-terracotta mb-6"
              >
                <span className="inline-block h-px w-10 bg-terracotta/60" /> Residential Expansions
              </motion.div>
              <motion.h2
                variants={fadeIn}
                className="font-display text-4xl sm:text-5xl text-linen mb-6 tracking-[-0.02em]"
              >
                What Are <span className="italic text-terracotta">Whole Home Additions?</span>
              </motion.h2>
              <div className="space-y-4 text-[16px] leading-[1.8] text-linen/80 font-light">
                <p>
                  Whole home additions involve expanding an existing residential property by adding new living space that connects with the original structure. Depending on the property and project requirements, an addition may extend the home&apos;s footprint, create another level, or combine new construction with improvements to existing areas.
                </p>
                <p>
                  Larger home additions may involve foundation work, structural modifications, roofing, electrical systems, plumbing, and heating and cooling adjustments. The goal is to create additional space that works naturally with the existing home&apos;s layout and design.
                </p>
                <p>
                  The right approach depends on your property&apos;s characteristics, available space, structural conditions, and intended use of the additional living area.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl text-linen mb-4 tracking-[-0.02em]">
                Types of <span className="italic text-terracotta">Whole Home Additions</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-linen/75 font-light mb-6">
                Homeowners in Somerset County can consider different residential expansion options based on their space requirements and long-term plans.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {additionTypes.map((type) => (
                  <div
                    key={type.title}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors hover:bg-white/10"
                  >
                    <h3 className="font-display text-xl text-linen mb-2">{type.title}</h3>
                    <p className="text-[14px] text-linen/75 leading-[1.6] font-light">{type.description}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-linen/60 italic">
                The appropriate addition depends on the property&apos;s layout, available lot space, structural requirements, and your construction objectives.
              </p>
            </div>
          </div>
        </CinematicCard>

        {/* --- BENEFITS & PLANNING --- */}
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
              Benefits of <span className="italic text-terracotta">Custom Home Additions</span>
            </h2>
            <p className="text-[15px] leading-[1.7] text-forest-deep/85 font-light mb-6">
              A well-planned residential expansion can address several common homeowner needs.
            </p>
            <ul className="space-y-4">
              {additionBenefits.map((b) => (
                <li key={b.title} className="border-b border-forest/10 pb-3 last:border-b-0 last:pb-0">
                  <span className="font-medium text-forest">{b.title}:</span>{' '}
                  <span className="text-[15px] text-forest-deep/85 font-light">{b.description}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                Planning Whole Home Additions in{' '}
                <span className="italic text-terracotta">Somerset County, NJ</span>
              </h2>
              <div className="space-y-4 text-[15px] leading-[1.75] text-forest-deep/85 font-light">
                <p>
                  Every home expansion begins with understanding the property and defining the project&apos;s objectives.
                </p>
                <p>
                  Important considerations include available lot space, existing foundation conditions, structural requirements, utility connections, and local zoning restrictions.
                </p>
                <p>
                  Building permits, zoning approvals, and other applicable authorizations may be required depending on the project and municipality. Homeowners should verify local requirements before construction begins.
                </p>
                <p>
                  Establishing a clear project scope and realistic budget helps create a better understanding of the work involved.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                What Affects the Cost of{' '}
                <span className="italic text-terracotta">Whole Home Additions?</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-forest-deep/85 font-light mb-4">
                The cost of a residential addition depends on several project-specific factors, including:
              </p>
              <ul className="space-y-2 text-[15px] text-forest-deep/85 font-light mb-4">
                {costFactors.map((factor) => (
                  <li key={factor} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-terracotta flex-shrink-0" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm italic text-forest-deep/70">
                Because every property is different, an accurate estimate requires an understanding of the proposed construction scope and site conditions.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* --- WHY CONSIDER HAVEN M --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="bg-white/60 backdrop-blur-sm p-8 sm:p-12 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
        >
          <h2 className="font-display text-3xl sm:text-4xl text-forest mb-4 tracking-[-0.02em]">
            Why Consider <span className="italic text-terracotta">Haven M Construction?</span>
          </h2>
          <div className="space-y-4 text-[16px] leading-[1.8] text-forest-deep/85 font-light max-w-4xl">
            <p>
              Choosing the right home addition contractor is an important part of planning a residential expansion. Homeowners should consider construction capabilities, communication, project scope, written estimates, and an understanding of applicable building requirements.
            </p>
            <p>
              Haven M Construction is available to discuss residential construction needs in Somerset County, NJ. Share your ideas, explain the additional space you need, and discuss your project requirements to begin evaluating the next steps.
            </p>
          </div>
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
            Discuss Your <br className="hidden sm:block" />
            <span className="italic text-terracotta">Whole Home Addition Project</span>
          </>
        }
        description={
          <>
            <p>
              Planning a whole home addition requires careful consideration of your property, available space, and long-term needs. Whether you are considering a larger living area, additional bedrooms, a second-story expansion, or a substantial residential addition, start by defining what you want your home to accomplish.
            </p>
            <p className="mt-4">
              Contact Haven M Construction to discuss whole home additions in Somerset County, NJ, and explore the possibilities for expanding your existing home.
            </p>
          </>
        }
      />
    </ServicePageWrapper>
  );
}
