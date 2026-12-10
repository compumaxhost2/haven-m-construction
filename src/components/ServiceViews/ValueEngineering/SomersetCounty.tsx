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

const costOptimizationItems = [
  {
    title: 'Material selection',
    description:
      'Comparing suitable materials based on cost, durability, appearance, and maintenance requirements.',
  },
  {
    title: 'Construction methods',
    description:
      'Evaluating alternative building techniques that may improve efficiency.',
  },
  {
    title: 'Design considerations',
    description:
      'Reviewing design elements to identify unnecessary complexity or opportunities for simplification.',
  },
  {
    title: 'Building systems',
    description:
      'Comparing appropriate systems based on functionality, installation costs, and long-term performance.',
  },
  {
    title: 'Project scope',
    description:
      'Prioritizing essential requirements and evaluating optional features against available resources.',
  },
];

const valueBenefits = [
  'Identify potential opportunities to control construction expenses.',
  'Compare materials and building methods.',
  'Make more informed design and construction decisions.',
  'Reduce unnecessary complexity in project specifications.',
  'Consider long-term maintenance and operating costs.',
  'Align project priorities with the available construction budget.',
];

const valueApproachSteps = [
  {
    num: '01',
    title: 'Understand project requirements',
    description:
      'Establish the intended use, priorities, specifications, and budget considerations.',
  },
  {
    num: '02',
    title: 'Review available information',
    description:
      'Examine relevant plans, materials, construction details, and project requirements.',
  },
  {
    num: '03',
    title: 'Identify alternatives',
    description:
      'Consider practical options for materials, systems, and construction methods.',
  },
  {
    num: '04',
    title: 'Evaluate value',
    description:
      'Compare costs, functionality, durability, installation requirements, and potential long-term expenses.',
  },
  {
    num: '05',
    title: 'Consider recommendations',
    description:
      'Review suitable alternatives before making final project decisions.',
  },
];

const faqs = [
  {
    q: '1. What is construction value engineering?',
    a: 'Construction value engineering is a systematic process of evaluating materials, designs, building systems, and construction methods to identify opportunities for improved value. It focuses on meeting essential project requirements while considering initial costs, functionality, durability, safety, and long-term expenses.',
  },
  {
    q: '2. Can value engineering reduce construction costs?',
    a: 'Yes, value engineering can identify opportunities to reduce unnecessary expenses through alternative materials, simplified designs, or more efficient construction methods. However, savings depend on the project and available alternatives. The objective is to improve overall value rather than automatically select the cheapest option.',
  },
  {
    q: '3. Does construction value engineering compromise quality?',
    a: 'No. Properly conducted value engineering aims to maintain required functionality, safety, and performance while evaluating more cost-effective alternatives. Any proposed changes should be reviewed against the original project specifications and applicable requirements.',
  },
  {
    q: '4. When should value engineering be considered?',
    a: 'Value engineering is generally most beneficial during the early design and preconstruction stages. Reviewing alternatives before materials are purchased or construction begins provides greater flexibility to evaluate design changes and potential cost efficiencies.',
  },
  {
    q: '5. What factors are evaluated during value engineering?',
    a: "Common considerations include material costs, labor requirements, building systems, construction methods, design complexity, installation requirements, durability, and maintenance expenses. The specific factors depend on the project's requirements.",
  },
  {
    q: '6. Is value engineering suitable for residential construction?',
    a: "Yes. Residential projects can benefit from reviewing material selections, structural requirements, building systems, layouts, and construction methods. The goal is to identify appropriate alternatives that support the homeowner's priorities and budget.",
  },
  {
    q: '7. Does Haven M Construction provide value engineering in Somerset County, NJ?',
    a: 'Yes. Haven M Construction provides construction value engineering and preconstruction planning services for residential and commercial projects in Somerset County, New Jersey.',
  },
];

export default function ValueEngineeringSomersetCountyPage() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <ServicePageWrapper>
      <PremiumHero
        badge="SOMERSET COUNTY, NJ"
        titleClassName="text-[clamp(2.2rem,5vw,4.25rem)] leading-[1.04] tracking-[-0.025em]"
        title={
          <>
            Construction Value Engineering Services in{' '}
            <span className="italic text-terracotta">Somerset County, NJ</span>
          </>
        }
        description="Construction projects require careful decisions about budgets, materials, design, and building methods. Finding the right balance between cost and quality is important to achieving a successful result. Haven M Construction focuses on construction solutions that consider project requirements, practical building methods, and overall value. For property owners and construction clients in Somerset County, NJ, value engineering provides an opportunity to evaluate different approaches, identify potential cost efficiencies, and make informed decisions before moving forward. If you are planning a construction project and want to make the most of your budget, contact Haven M Construction to discuss your project requirements."
        servingLabel="Back to:"
        servingLinks={[{ name: 'All Value Engineering', path: '/services/value-engineering' }]}
      />

      <ContentWrapper>
        {/* --- WHAT IS VALUE ENGINEERING & COST OPTIMIZATION --- */}
        <CinematicCard>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <motion.div
                variants={fadeIn}
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-terracotta mb-6"
              >
                <span className="inline-block h-px w-10 bg-terracotta/60" /> Budget &amp; Performance
              </motion.div>
              <motion.h2
                variants={fadeIn}
                className="font-display text-4xl sm:text-5xl text-linen mb-6 tracking-[-0.02em]"
              >
                What Is <span className="italic text-terracotta">Construction Value Engineering?</span>
              </motion.h2>
              <div className="space-y-4 text-[16px] leading-[1.8] text-linen/80 font-light">
                <p>
                  Construction value engineering is a structured approach to evaluating a building project&apos;s design, materials, systems, and construction methods to identify opportunities for better value.
                </p>
                <p>
                  The objective is not simply to choose the least expensive option. It is to find practical alternatives that meet the project&apos;s essential requirements while considering quality, functionality, durability, safety, and long-term costs.
                </p>
                <p>
                  For example, a project may have several material or construction-method options that provide similar functionality. Comparing their initial costs, installation requirements, maintenance needs, and expected performance can help determine which solution offers the best overall value.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl text-linen mb-4 tracking-[-0.02em]">
                Construction Cost Optimization and{' '}
                <span className="italic text-terracotta">Budget Planning</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-linen/75 font-light mb-6">
                Managing construction costs starts with understanding where the budget is allocated and which decisions have the greatest financial impact. A thoughtful value engineering review may consider:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {costOptimizationItems.map((item) => (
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
                Each recommendation should be considered in relation to the project&apos;s specifications and intended use.
              </p>
            </div>
          </div>
        </CinematicCard>

        {/* --- MATERIAL SELECTION, BENEFITS & APPROACH --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
        >
          <div className="space-y-8">
            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                Material Selection and{' '}
                <span className="italic text-terracotta">Cost-Effective Building Solutions</span>
              </h2>
              <div className="space-y-4 text-[15px] leading-[1.75] text-forest-deep/85 font-light">
                <p>
                  Materials have a significant influence on construction budgets, but the lowest purchase price does not always represent the best investment.
                </p>
                <p>
                  Factors such as product lifespan, installation requirements, maintenance, availability, and compatibility with other building components should also be considered.
                </p>
                <p>
                  Value engineering helps compare alternatives before decisions are finalized. The goal is to identify solutions that satisfy project requirements without introducing unnecessary expenses or compromising important performance standards.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                Benefits of <span className="italic text-terracotta">Construction Value Engineering</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-forest-deep/85 font-light mb-4">
                A well-planned value engineering review can help property owners and construction clients:
              </p>
              <ul className="space-y-2.5 text-[15px] text-forest-deep/85 font-light mb-5">
                {valueBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-terracotta flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm italic text-forest-deep/70">
                The potential benefits depend on the project&apos;s scope, existing plans, specifications, and available alternatives. Cost savings are not guaranteed, and proposed changes should be evaluated carefully.
              </p>
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                Our Approach to <span className="italic text-terracotta">Value Engineering</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-forest-deep/85 font-light mb-6">
                Value engineering is most useful when considered early, while design and material decisions can still be evaluated. A project review can generally involve the following considerations:
              </p>
              <div className="space-y-4">
                {valueApproachSteps.map((step) => (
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
              <p className="mt-5 text-sm italic text-forest-deep/70">
                The exact scope and responsibilities involved should be established for each project.
              </p>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                Who Can Benefit &amp; <span className="italic text-terracotta">Cost Considerations</span>
              </h2>
              <div className="space-y-4 text-[15px] leading-[1.75] text-forest-deep/85 font-light">
                <p>
                  Construction value engineering may be useful for homeowners planning renovations, property owners considering building improvements, developers evaluating project budgets, and clients planning commercial construction.
                </p>
                <p>
                  It can be particularly helpful when initial estimates exceed budget expectations, material selections need reconsideration, or alternative construction methods may offer better overall value.
                </p>
                <p>
                  The cost of a value engineering review depends on the scope of work, project size, design complexity, number of alternatives evaluated, availability of construction documents, and level of technical analysis required.
                </p>
              </div>
            </motion.div>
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
            Discuss Your Construction Project With <br className="hidden sm:block" />
            <span className="italic text-terracotta">Haven M Construction</span>
          </>
        }
        description={
          <>
            <p>
              Making informed construction decisions can help you balance project goals, budget considerations, and building performance. Haven M Construction invites property owners and construction clients in Somerset County, New Jersey, to discuss their project requirements and explore practical construction solutions.
            </p>
            <p className="mt-4">
              Contact Haven M Construction to discuss your construction value engineering needs and take the next step toward a well-planned project.
            </p>
          </>
        }
      />
    </ServicePageWrapper>
  );
}
