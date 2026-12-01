"use client";
import { useEffect, useState } from 'react';
import { Star, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../../data/siteData';

const MAX_PREVIEW_CHARS = 190;
const AUTO_SLIDE_MS = 5000;

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const updateView = () => {
      setCardsPerView(window.innerWidth < 768 ? 1 : 2);
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const totalSlides = Math.ceil(testimonials.length / cardsPerView);

  useEffect(() => {
    setCurrentIndex((prev) => (prev >= totalSlides ? 0 : prev));
  }, [totalSlides]);

  const hasExpandedCard = Object.values(expanded).some(Boolean);

  useEffect(() => {
    if (isPaused || hasExpandedCard || totalSlides <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, hasExpandedCard, totalSlides]);

  const toggleExpand = (idx: number) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const slides = Array.from({ length: totalSlides }, (_, slideIdx) =>
    testimonials.slice(slideIdx * cardsPerView, slideIdx * cardsPerView + cardsPerView)
  );

  return (
    <section
      className="relative overflow-hidden bg-linen py-28 sm:py-36"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <header className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-olive">
              <span className="inline-block h-px w-10 bg-olive/60" />
              05 — Voices
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] tracking-[-0.02em] text-forest">
              Trusted by <span className="italic text-terracotta">clients</span> across New Jersey.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <a
              href="https://g.page/r/CbQEE19GUtZAEBI/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-card px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-forest transition-colors hover:border-terracotta/50 hover:text-terracotta"
            >
              <span className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span>5.0 on Google</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous reviews"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-card text-forest transition-colors hover:border-terracotta/50 hover:text-terracotta"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next reviews"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-card text-forest transition-colors hover:border-terracotta/50 hover:text-terracotta"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {slides.map((group, slideIdx) => (
              <div
                key={slideIdx}
                className="grid w-full flex-shrink-0 grid-cols-1 gap-6 md:grid-cols-2"
              >
                {group.map((t, itemIdx) => {
                  const globalIdx = slideIdx * cardsPerView + itemIdx;
                  const isLong = t.quote.length > MAX_PREVIEW_CHARS;
                  const isExpanded = !!expanded[globalIdx];
                  const displayedQuote =
                    isLong && !isExpanded
                      ? `${t.quote.slice(0, MAX_PREVIEW_CHARS).trimEnd()}...`
                      : t.quote;

                  return (
                    <figure
                      key={t.author}
                      className={`relative flex flex-col justify-between rounded-[24px] p-8 ${
                        t.dark ? 'bg-forest text-linen' : 'bg-card text-forest'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div className={`font-display text-5xl leading-none ${t.dark ? 'text-clay' : 'text-terracotta'}`}>
                            &ldquo;
                          </div>
                          <div
                            className="flex items-center gap-1 text-amber-400"
                            aria-label={`${t.rating} out of 5 stars`}
                          >
                            {Array.from({ length: t.rating }).map((_, s) => (
                              <Star key={s} className="h-4 w-4 fill-current" />
                            ))}
                          </div>
                        </div>

                        <blockquote className="font-display mt-4 text-xl leading-relaxed tracking-tight sm:text-2xl sm:leading-snug">
                          {displayedQuote}
                        </blockquote>

                        {isLong && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(globalIdx)}
                            className={`mt-3 inline-flex items-center text-xs font-semibold uppercase tracking-[0.2em] underline underline-offset-4 transition-opacity hover:opacity-80 ${
                              t.dark ? 'text-clay' : 'text-terracotta'
                            }`}
                          >
                            {isExpanded ? 'Show less' : 'Read more'}
                          </button>
                        )}
                      </div>

                      <figcaption
                        className={`mt-8 flex items-center justify-between gap-4 border-t pt-4 text-sm ${
                          t.dark ? 'border-linen/20 text-linen/80' : 'border-forest/15 text-forest-deep'
                        }`}
                      >
                        <div>
                          <div className="font-medium">{t.author}</div>
                          <div className="mt-1 text-xs uppercase tracking-[0.22em] opacity-80">{t.role}</div>
                        </div>
                        {t.url && (
                          <a
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] opacity-75 transition-opacity hover:opacity-100 ${
                              t.dark ? 'text-linen' : 'text-forest'
                            }`}
                            aria-label={`View ${t.author}'s Google review`}
                          >
                            Google <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Slide Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to review slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-8 bg-terracotta'
                  : 'w-2 bg-forest/20 hover:bg-forest/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

