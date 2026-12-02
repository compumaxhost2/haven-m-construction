"use client";
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { testimonials } from '../../data/siteData';

const MAX_PREVIEW_CHARS = 185;
const AUTO_SLIDE_MS = 5000;

function GoogleBadgeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState(testimonials);
  const [rating, setRating] = useState<number>(5.0);
  const [reviewCount, setReviewCount] = useState<number>(testimonials.length);
  const [googleMapsUri, setGoogleMapsUri] = useState<string>('https://g.page/r/CbQEE19GUtZAEBI/review');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let active = true;
    fetch('/api/reviews')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.rating === 'number') setRating(data.rating);
        if (typeof data.userRatingCount === 'number') setReviewCount(data.userRatingCount);
        if (data.googleMapsUri) setGoogleMapsUri(data.googleMapsUri);
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Keep static verified fallback seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const updateView = () => {
      setCardsPerView(window.innerWidth < 768 ? 1 : 2);
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const totalSlides = Math.ceil(reviews.length / cardsPerView);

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
    reviews.slice(slideIdx * cardsPerView, slideIdx * cardsPerView + cardsPerView)
  );

  return (
    <section
      className="relative overflow-hidden bg-linen py-28 sm:py-36"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Row */}
        <header className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-olive">
              <span className="inline-block h-px w-10 bg-olive/60" />
              05 — Voices
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] tracking-[-0.02em] text-forest">
              Trusted by <span className="italic text-terracotta">clients</span> across New Jersey.
            </h2>
          </div>

          {/* Minimalist Architectural Google Trust Block (Clickable) */}
          <a
            href={googleMapsUri}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 self-start rounded-2xl border border-forest/10 bg-white/80 px-5 py-3.5 shadow-[0_8px_30px_-12px_rgba(28,58,42,0.12)] backdrop-blur-sm transition-all hover:border-terracotta/50 hover:shadow-md md:self-auto"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linen border border-forest/10">
              <GoogleBadgeIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-semibold leading-none text-forest">
                  {rating.toFixed(1)}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-terracotta">
                  Rating
                </span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-forest-deep/70 group-hover:text-terracotta transition-colors">
                <span>{reviewCount} Verified Google Reviews</span>
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </div>
          </a>
        </header>

        {/* Carousel Track */}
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
                      className={`group relative flex h-full flex-col justify-between rounded-[28px] p-8 sm:p-10 transition-colors ${
                        t.dark
                          ? 'bg-forest text-linen shadow-[0_24px_60px_-24px_rgba(20,39,28,0.45)]'
                          : 'bg-white/90 text-forest border border-forest/10 shadow-[0_18px_50px_-24px_rgba(28,58,42,0.14)]'
                      }`}
                    >
                      <div>
                        {/* Card Top Bar */}
                        <div className="flex items-center justify-between gap-4">
                          <a
                            href={t.url || 'https://g.page/r/CbQEE19GUtZAEBI/review'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] transition-opacity hover:opacity-80 ${
                              t.dark
                                ? 'bg-white/10 text-linen/90'
                                : 'bg-linen text-forest-deep border border-forest/10'
                            }`}
                          >
                            <GoogleBadgeIcon className="h-3.5 w-3.5" />
                            <span>Google Review</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                          <span
                            className={`font-display text-4xl leading-none ${
                              t.dark ? 'text-clay/70' : 'text-terracotta/50'
                            }`}
                            aria-hidden="true"
                          >
                            &ldquo;
                          </span>
                        </div>

                        {/* Review Quote */}
                        <blockquote
                          className={`mt-6 text-[17px] leading-[1.75] sm:text-[18px] ${
                            t.dark ? 'text-linen/90' : 'text-forest-deep'
                          }`}
                        >
                          {displayedQuote}
                        </blockquote>

                        {isLong && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(globalIdx)}
                            className={`mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-[0.2em] underline underline-offset-4 transition-opacity hover:opacity-80 ${
                              t.dark ? 'text-clay' : 'text-terracotta'
                            }`}
                          >
                            {isExpanded ? 'Show less' : 'Read more'}
                          </button>
                        )}
                      </div>

                      {/* Author Footer */}
                      <figcaption
                        className={`mt-8 flex items-center gap-4 border-t pt-6 ${
                          t.dark ? 'border-linen/15' : 'border-forest/10'
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold ${
                            t.dark
                              ? 'bg-clay/20 text-clay border border-clay/30'
                              : 'bg-forest text-linen'
                          }`}
                        >
                          {getInitials(t.author)}
                        </div>
                        <div className="min-w-0">
                          <div className={`font-display text-base font-medium truncate ${t.dark ? 'text-linen' : 'text-forest'}`}>
                            {t.author}
                          </div>
                          <div className={`mt-0.5 text-[11px] uppercase tracking-[0.2em] ${t.dark ? 'text-linen/65' : 'text-forest-deep/65'}`}>
                            {t.role}
                          </div>
                        </div>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Unified Bottom Slider Controls (Arrows + Dots) */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to review slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'w-10 bg-terracotta'
                    : 'w-2 bg-forest/20 hover:bg-forest/40'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous reviews"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-white/80 text-forest transition-all hover:border-forest hover:bg-forest hover:text-linen"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next reviews"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-white/80 text-forest transition-all hover:border-forest hover:bg-forest hover:text-linen"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

