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

const residentialCategories = [
  {
    title: 'Home Additions',
    description: 'Expand existing living areas with additional rooms or functional space.',
  },
  {
    title: 'Whole Home Additions',
    description: 'Plan larger residential expansions that change the overall layout or usable space of a home.',
  },
  {
    title: 'Home Remodeling',
    description: 'Update existing interiors and improve how different areas of the property function.',
  },
  {
    title: 'Kitchen and Bathroom Renovations',
    description: 'Reconfigure or improve important living spaces.',
  },
  {
    title: 'Custom Residential Construction',
    description: "Develop construction plans around a property's requirements and the homeowner's objectives.",
  },
];

const processStages = [
  {
    num: '01',
    title: 'Initial Project Discussion',
    description: 'Identify your goals, preferred improvements, property requirements, and approximate budget.',
  },
  {
    num: '02',
    title: 'Project Evaluation',
    description: 'Review the existing property and determine the scope of the proposed work.',
  },
  {
    num: '03',
    title: 'Design Development',
    description: 'Establish project layouts, material considerations, and design requirements.',
  },
  {
    num: '04',
    title: 'Budget and Planning',
    description: 'Evaluate anticipated construction costs, project details, and scheduling considerations.',
  },
  {
    num: '05',
    title: 'Construction',
    description: 'Complete the approved work according to the agreed project scope and applicable requirements.',
  },
  {
    num: '06',
    title: 'Project Completion',
    description: 'Review the completed work and address any outstanding project items.',
  },
];

const designBuildBenefits = [
  {
    title: 'Coordinated Planning',
    description: 'Design and construction considerations can be evaluated together.',
  },
  {
    title: 'Clearer Communication',
    description: 'Project expectations and decisions can be discussed through an integrated process.',
  },
  {
    title: 'Budget Awareness',
    description: 'Construction requirements and design choices can be considered together when developing a project budget.',
  },
  {
    title: 'Project Organization',
    description: 'Planning, design decisions, and construction activities can follow an established project scope.',
  },
  {
    title: 'Customized Solutions',
    description: "Residential improvements can be planned around the property's layout and the homeowner's needs.",
  },
];

const faqs = [
  {
    q: '1. What is a design-build contractor?',
    a: 'A design-build contractor coordinates the design and construction aspects of a project through an integrated delivery approach. This can simplify communication and help align design decisions with construction requirements.',
  },
  {
    q: '2. What types of residential projects use design-build construction?',
    a: "Design-build can be used for home additions, whole home expansions, remodeling, kitchen renovations, bathroom improvements, and other residential construction projects, depending on the contractor's services.",
  },
  {
    q: '3. What are the benefits of hiring a design-build contractor?',
    a: "Potential benefits include coordinated planning, communication, budget discussions, and construction management. The specific benefits depend on the contractor's responsibilities and the project's agreement.",
  },
  {
    q: '4. How much does design-build construction cost in Somerset County, NJ?',
    a: 'Costs depend on project size, design complexity, materials, labor, structural requirements, property conditions, and permitting. A project-specific estimate is necessary to establish realistic costs.',
  },
  {
    q: '5. How long does a residential design-build project take?',
    a: 'Project timelines vary based on design development, approvals, material availability, construction complexity, and site conditions. Ask the contractor for a proposed schedule based on your project.',
  },
  {
    q: '6. Do design-build projects require building permits in New Jersey?',
    a: 'Many residential construction projects require permits and inspections. Requirements depend on the scope of work and the municipality. Homeowners should confirm applicable requirements with their local construction office.',
  },
  {
    q: '7. How do I choose a design-build contractor in Somerset County?',
    a: 'Review relevant project experience, licensing where applicable, insurance, references, contract responsibilities, communication practices, pricing details, and the proposed construction schedule.',
  },
];

export default function DesignBuildSomersetCountyPage() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <ServicePageWrapper>
      <PremiumHero
        badge="SOMERSET COUNTY, NJ"
        title={
          <>
            Design-Build Contractors in <br />
            <span className="italic text-terracotta">Somerset County, NJ</span>
          </>
        }
        description="Planning a home construction or remodeling project requires careful consideration of the design, materials, budget, and construction process. Working with a design-build contractor can help homeowners coordinate these important stages through a more integrated project approach. Haven M Construction provides a point of contact for homeowners exploring residential construction and improvement projects in Somerset County, New Jersey. If you are considering a home addition, remodeling project, or a larger residential improvement, discuss your goals, property requirements, and project scope to determine the right approach. Interested in a residential construction project? Contact Haven M Construction to discuss your plans."
        servingLabel="Back to:"
        servingLinks={[{ name: 'All Design-Build', path: '/services/design-build' }]}
      />

      <ContentWrapper>
        {/* --- WHAT IS DESIGN-BUILD + RESIDENTIAL DESIGN-BUILD SERVICES --- */}
        <CinematicCard>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <motion.div
                variants={fadeIn}
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-terracotta mb-6"
              >
                <span className="inline-block h-px w-10 bg-terracotta/60" /> Integrated Delivery
              </motion.div>
              <motion.h2
                variants={fadeIn}
                className="font-display text-4xl sm:text-5xl text-linen mb-6 tracking-[-0.02em]"
              >
                What Is <span className="italic text-terracotta">Design-Build Construction?</span>
              </motion.h2>
              <div className="space-y-4 text-[16px] leading-[1.8] text-linen/80 font-light">
                <p>
                  Design-build construction is a project delivery method that brings design and construction coordination together under one arrangement. Instead of managing separate design and construction contracts independently, homeowners work through an integrated process.
                </p>
                <p>
                  This approach can help establish clearer communication between the planning and building stages. It also allows project requirements, design considerations, construction methods, and budget expectations to be discussed together before work begins.
                </p>
                <p>
                  For homeowners in Somerset County, design-build may be worth considering when planning a home expansion, renovation, or customized residential construction project.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl text-linen mb-4 tracking-[-0.02em]">
                Residential Design-Build <span className="italic text-terracotta">Services</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-linen/75 font-light mb-6">
                Design-build construction can accommodate different residential project requirements, depending on the contractor&apos;s actual service offerings and project scope. Potential project categories include:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {residentialCategories.map((cat) => (
                  <div
                    key={cat.title}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors hover:bg-white/10"
                  >
                    <h3 className="font-display text-xl text-linen mb-2">{cat.title}</h3>
                    <p className="text-[14px] text-linen/75 leading-[1.6] font-light">{cat.description}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-linen/60 italic">
                The appropriate approach depends on the existing property, desired improvements, design requirements, and construction feasibility.
              </p>
            </div>
          </div>
        </CinematicCard>

        {/* --- HOW DOES THE DESIGN-BUILD PROCESS WORK --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="max-w-3xl mb-10">
            <div className="w-16 h-px bg-terracotta/30 mb-6" />
            <h2 className="font-display text-4xl sm:text-5xl text-forest mb-4 tracking-[-0.02em]">
              How Does the <span className="italic text-terracotta">Design-Build Process</span> Work?
            </h2>
            <p className="text-[16px] leading-[1.8] text-forest-deep/85 font-light">
              A residential design-build project generally involves several coordinated stages:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processStages.map((stage) => (
              <motion.div
                key={stage.num}
                variants={fadeIn}
                className="bg-white/60 backdrop-blur-sm p-7 rounded-[24px] border border-white shadow-sm"
              >
                <div className="font-mono text-xs uppercase tracking-[0.26em] text-terracotta mb-3">
                  {stage.num}
                </div>
                <h3 className="font-display text-2xl text-forest mb-2">{stage.title}</h3>
                <p className="text-[15px] leading-[1.7] text-forest-deep/85 font-light">{stage.description}</p>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-sm italic text-forest-deep/75">
            The actual process, responsibilities, and timeline should be established with the contractor before the project begins.
          </p>
        </motion.div>

        {/* --- BENEFITS & COSTS --- */}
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
              Benefits of <span className="italic text-terracotta">Design-Build Construction</span>
            </h2>
            <p className="text-[15px] leading-[1.7] text-forest-deep/85 font-light mb-6">
              Choosing an integrated design and construction approach can offer several practical advantages:
            </p>
            <ul className="space-y-4">
              {designBuildBenefits.map((b) => (
                <li key={b.title} className="border-b border-forest/10 pb-3 last:border-b-0 last:pb-0">
                  <span className="font-medium text-forest">{b.title}:</span>{' '}
                  <span className="text-[15px] text-forest-deep/85 font-light">{b.description}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm italic text-forest-deep/70">
              The actual benefits depend on the project team, contract structure, and scope of work.
            </p>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                What Affects <span className="italic text-terracotta">Design-Build Construction Costs?</span>
              </h2>
              <div className="space-y-4 text-[15px] leading-[1.75] text-forest-deep/85 font-light">
                <p>
                  Design-build project costs vary depending on the size, complexity, and requirements of the work. Important considerations include property conditions, design complexity, structural modifications, material selections, labor, site accessibility, and required permits.
                </p>
                <p>
                  A home addition, for example, may involve different structural and construction requirements than an interior remodeling project. Discussing these factors early can help establish realistic project expectations.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm p-8 sm:p-10 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
            >
              <h2 className="font-display text-3xl text-forest mb-4 tracking-[-0.02em]">
                Why Consider <span className="italic text-terracotta">Haven M Construction?</span>
              </h2>
              <div className="space-y-4 text-[15px] leading-[1.75] text-forest-deep/85 font-light">
                <p>
                  Choosing a contractor is an important decision when planning residential construction. Homeowners should understand who is responsible for design coordination, construction management, budgeting, scheduling, and communication throughout the project.
                </p>
                <p>
                  Haven M Construction is the company to contact to discuss your proposed residential construction needs in Somerset County, NJ. Ask about the available design-build services, project responsibilities, planning process, and whether your particular project is within its scope.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* --- SOMERSET COUNTY SERVICE NOTE --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="bg-white/60 backdrop-blur-sm p-8 sm:p-12 rounded-[24px] sm:rounded-[32px] border border-white shadow-sm"
        >
          <h2 className="font-display text-3xl sm:text-4xl text-forest mb-4 tracking-[-0.02em]">
            Design-Build Construction in <span className="italic text-terracotta">Somerset County, NJ</span>
          </h2>
          <div className="space-y-4 text-[16px] leading-[1.8] text-forest-deep/85 font-light max-w-4xl">
            <p>
              Homeowners throughout Somerset County may be considering residential improvements that require thoughtful planning and construction coordination. Before starting, review your property&apos;s requirements, local permitting considerations, project budget, and intended improvements.
            </p>
            <p>
              If you are planning a residential construction or remodeling project, contact Haven M Construction to discuss your goals and determine whether its services are appropriate for your needs.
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
            Start Planning Your <br className="hidden sm:block" />
            <span className="italic text-terracotta">Residential Project</span>
          </>
        }
        description={
          <p>
            Contact Haven M Construction to discuss your design-build construction requirements in Somerset County, New Jersey.
          </p>
        }
      />
    </ServicePageWrapper>
  );
}
