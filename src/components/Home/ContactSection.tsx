"use client";
import { useState, useRef } from 'react';
import Image from 'next/image';
import qrImage from '../../assets/qr.jpeg';
import { Loader2 } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send inquiry. Please try again.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please call us directly at 201 264-3506.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="mesh-warm relative py-16 sm:py-28 lg:py-40" style={{ overflow: 'clip' }}>
      {/* Glows — kept inside but clipped so they never cause horizontal scroll */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#9dbd90] to-[#c7e3bb] opacity-40 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-tl from-[#e58a5b] to-[#f3cbab] opacity-40 blur-[120px]" />
      <div className="pointer-events-none absolute -top-20 left-0 h-[380px] w-[380px] rounded-full bg-terracotta/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">

          {/* ── Left: copy & review QR ── */}
          <div className="min-w-0 flex flex-col justify-between h-full space-y-6">
            <div>
              <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-olive font-medium">
                <span className="inline-block h-px w-10 bg-olive/60" /> 06 — Begin
              </div>

              <h2
                className="font-display leading-[0.98] tracking-[-0.02em] text-forest"
                style={{
                  fontSize: 'clamp(2rem, 4.8vw, 4rem)',
                }}
              >
                Tell us about<br />
                <span className="whitespace-nowrap">the <span className="italic text-terracotta">project</span> you&apos;re</span><br />
                imagining.
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-forest-deep max-w-lg">
                We take on a small number of new projects each season. Share a
                few details — we reply personally within two business days.
              </p>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.28em] text-olive font-medium">Phone</dt>
                  <dd className="font-display mt-1 text-base sm:text-lg text-forest">
                    <a href="tel:+12012643506" className="hover:text-terracotta transition-colors whitespace-nowrap">
                      201 264-3506
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.28em] text-olive font-medium">Email</dt>
                  <dd className="font-display mt-1 text-base sm:text-lg text-forest">
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=gus@havenmconstruction.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-terracotta transition-colors whitespace-nowrap inline-block"
                      title="Email Haven M Construction on Gmail"
                    >
                      gus@havenmconstruction.com
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Review QR Code Badge - Large, Prominent & Proportionate */}
            <div className="mt-auto rounded-[24px] sm:rounded-[28px] border border-forest/15 bg-white/75 backdrop-blur-sm p-4 sm:p-6 shadow-[0_12px_40px_rgba(35,53,40,0.06)] flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
              <a
                href="https://g.page/r/CbQEE19GUtZAEBI/review"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 bg-white rounded-[20px] border border-forest/10 shadow-[0_4px_20px_rgba(0,0,0,0.04)] shrink-0 block hover:scale-105 hover:shadow-[0_12px_35px_rgba(35,53,40,0.12)] transition-all duration-300"
                title="Click or scan to leave a review on Google"
              >
                <Image
                  src={qrImage}
                  alt="Scan or click QR code to leave a review for Haven M Construction"
                  width={340}
                  height={380}
                  priority
                  className="w-40 sm:w-44 md:w-48 h-auto object-contain rounded-xl"
                />
              </a>
              <div className="min-w-0 text-center sm:text-left flex-1 flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] bg-terracotta/10 text-terracotta px-2.5 py-0.5 rounded-full font-semibold">
                      Google Review
                    </span>
                    <span className="text-amber-500 text-xs font-semibold flex items-center gap-1">
                      ★★★★★ <span className="text-[11px] text-forest/75 font-sans font-medium">5.0</span>
                    </span>
                  </div>
                  <div className="font-display text-xl sm:text-2xl text-forest leading-tight mb-1">
                    Worked with Haven M?
                  </div>
                  <p className="text-xs sm:text-sm text-forest-deep leading-relaxed">
                    Scan the QR code to leave a review and share your project experience on Google.
                  </p>
                </div>

                <div className="mt-2.5 pt-2.5 border-t border-forest/10 flex items-center justify-center sm:justify-start">
                  <a
                    href="https://g.page/r/CbQEE19GUtZAEBI/review"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-forest transition-colors group"
                  >
                    <span>Open Google review link</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </a>
                </div>

                <div className="mt-3 pt-2.5 border-t border-forest/10 flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-olive font-semibold text-center sm:text-left">
                    Follow us:
                  </span>
                  <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-center sm:justify-start">
                    <a
                      href="https://www.instagram.com/havenmconstruction/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      title="Follow Haven M on Instagram"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#f9ce3f] via-[#e1306c] to-[#833ab4] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:shadow-md shrink-0"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </a>
                    <a
                      href="https://www.facebook.com/profile.php?id=61592782718700"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      title="Follow Haven M on Facebook"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:shadow-md shrink-0"
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 8H6v4h3v12h5V12h3.64l.36-4h-4V6.33c0-.95.19-1.33 1.11-1.33h2.89V0h-3.81C11.6 0 10 1.58 10 4.62V8z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.yelp.com/biz/haven-m-construction-verona"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Yelp"
                      title="View Haven M on Yelp"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF1A1A] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:shadow-md shrink-0"
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.16 12.594l-4.995 1.433c-.96.276-1.74-.8-1.176-1.63l2.905-4.308a1.072 1.072 0 0 1 1.596-.206 9.194 9.194 0 0 1 2.364 3.252 1.073 1.073 0 0 1-.694 1.459zm-3.285 5.458l-3.095-4.173c-.595-.802.155-1.91 1.123-1.662l5.035 1.294a1.073 1.073 0 0 1 .746 1.43 9.166 9.166 0 0 1-2.25 3.33 1.072 1.072 0 0 1-1.559-.219zm-5.41-1.829l.35 5.188a1.072 1.072 0 0 1-1.158 1.137 9.17 9.17 0 0 1-3.68-1.084 1.073 1.073 0 0 1-.312-1.58l3.153-4.13c.604-.792 1.874-.415 1.647.469zm-2.463-3.448L4.04 14.327a1.073 1.073 0 0 1-1.369-.84 9.218 9.218 0 0 1-.066-3.84 1.073 1.073 0 0 1 1.44-.832l4.872 1.816c.932.348.774 1.718-.225 1.844h.3zm2.685-10.222l.822 7.515c.11 1.004-1.154 1.568-1.855.828L5.39 5.388a1.074 1.074 0 0 1 .166-1.63 9.185 9.185 0 0 1 4.864-1.456 1.072 1.072 0 0 1 1.267.951z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.tiktok.com/@havenmconstruction?lang=en"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="TikTok"
                      title="Follow Haven M on TikTok"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white shadow-sm transition-all duration-200 hover:scale-110 hover:shadow-md shrink-0"
                    >
                      <svg className="h-4 w-4 overflow-visible" viewBox="0 0 24 24">
                        <path d="M12.525 0h3.08c0 3.32 2.5 5.86 5.86 5.86v3.2a8.88 8.88 0 0 1-5.86-2.14v8.52a6.44 6.44 0 1 1-6.44-6.44c.48 0 .94.06 1.38.16V12.4a3.22 3.22 0 1 0 1.98 2.98V0z" fill="#25F4EE" transform="translate(-0.4, -0.3)" />
                        <path d="M12.525 0h3.08c0 3.32 2.5 5.86 5.86 5.86v3.2a8.88 8.88 0 0 1-5.86-2.14v8.52a6.44 6.44 0 1 1-6.44-6.44c.48 0 .94.06 1.38.16V12.4a3.22 3.22 0 1 0 1.98 2.98V0z" fill="#FE2C55" transform="translate(0.4, 0.3)" />
                        <path d="M12.525 0h3.08c0 3.32 2.5 5.86 5.86 5.86v3.2a8.88 8.88 0 0 1-5.86-2.14v8.52a6.44 6.44 0 1 1-6.44-6.44c.48 0 .94.06 1.38.16V12.4a3.22 3.22 0 1 0 1.98 2.98V0z" fill="#FFFFFF" />
                      </svg>
                    </a>
                    <a
                      href="https://g.page/r/CbQEE19GUtZAEBI/review"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Google Review"
                      title="Review Haven M on Google"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-forest/15 shadow-sm transition-all duration-200 hover:scale-110 hover:shadow-md shrink-0"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: form ── */}
          <form
            onSubmit={handleSubmit}
            className="glass min-w-0 rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full shadow-[0_12px_40px_rgba(35,53,40,0.06)] border border-forest/15"
          >
            {submitted ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-4 text-center my-auto">
                <div className="font-display text-4xl text-forest">Thank you.</div>
                <p className="text-forest-deep">We&apos;ll be in touch within two business days.</p>
              </div>
            ) : (
              <div className="flex flex-col h-full justify-between gap-5">
                <div className="space-y-4 flex-1 flex flex-col">
                  <div>
                    <label htmlFor="contact-name" className="text-[10px] uppercase tracking-[0.28em] text-forest/75 font-medium block mb-1.5">Your name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ada Lovelace"
                      className="w-full rounded-full border border-forest/15 bg-linen/60 px-5 py-3 text-sm text-forest placeholder:text-forest/40 focus:border-clay focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="text-[10px] uppercase tracking-[0.28em] text-forest/75 font-medium block mb-1.5">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ada@studio.com"
                      className="w-full rounded-full border border-forest/15 bg-linen/60 px-5 py-3 text-sm text-forest placeholder:text-forest/40 focus:border-clay focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-location" className="text-[10px] uppercase tracking-[0.28em] text-forest/75 font-medium block mb-1.5">Project location</label>
                    <input
                      id="contact-location"
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, state (e.g. Verona, Montclair, Paramus)"
                      className="w-full rounded-full border border-forest/15 bg-linen/60 px-5 py-3 text-sm text-forest placeholder:text-forest/40 focus:border-clay focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex-1 flex flex-col min-h-[140px]">
                    <label htmlFor="contact-message" className="text-[10px] uppercase tracking-[0.28em] text-forest/75 font-medium block mb-1.5">A few words</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about the space, the timeline, the feeling you want."
                      className="w-full flex-1 resize-none rounded-2xl border border-forest/15 bg-linen/60 p-4 text-sm text-forest placeholder:text-forest/40 focus:border-clay focus:outline-none transition-colors min-h-[130px]"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 text-xs font-medium">
                      {errorMsg}
                    </div>
                  )}
                </div>

                <div className="pt-2 mt-auto">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-sm font-medium text-linen transition-all hover:bg-forest-deep hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send inquiry</span>
                        <span aria-hidden="true">&rarr;</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
