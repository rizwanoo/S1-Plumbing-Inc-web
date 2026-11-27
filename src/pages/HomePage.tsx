import React, { useRef, useState } from 'react';
import { ASSETS, BRAND, CONFIRMED_SERVICES, PageRoute } from '../data/brandData';
import { BorderlessCta } from '../components/BorderlessCta';
import { useCinematicReveal } from '../hooks/useCinematicReveal';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  useCinematicReveal(pageRef, []);

  const activeService = CONFIRMED_SERVICES[activeServiceIdx];

  return (
    <div ref={pageRef}>
      {/* 1. CINEMATIC OWNER-FOCUSED HERO (Background extends behind transparent navbar) */}
      <section className="relative bg-[#17354D] text-white min-h-[92vh] lg:min-h-[96vh] flex items-end lg:items-center overflow-hidden">
        {/* Background Ambient Architectural Photo with Controlled Scrim */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={ASSETS.supportingKitchen}
            alt="Architectural residential kitchen interior backdrop"
            className="w-full h-full object-cover opacity-20 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17354D] via-[#17354D]/92 to-[#17354D]/75" />
        </div>

        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 md:px-10 pt-28 pb-16 lg:pt-32 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Editorial Copy */}
            <div className="lg:col-span-6 space-y-7">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2FA6A0]">
                S1 Plumbing Inc. · Greater Toronto Area, Canada
              </p>

              <h1 className="font-['Manrope'] font-extrabold text-[clamp(2.35rem,4.4vw,3.95rem)] leading-[1.06] tracking-[-0.02em] text-white">
                Experienced Plumbing.
                <br />
                Personal Service.
                <br />
                Quality Work.
              </h1>

              <p className="text-[16px] md:text-[17px] leading-[1.7] text-[#E8F0F3]/90 max-w-xl">
                Residential and commercial plumbing across the Greater Toronto Area. More than 10
                years of licensed plumbing experience across kitchen and bathroom work, plumbing
                installations and repairs, and drain services.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-10 gap-y-4">
                <BorderlessCta
                  label="Get a Plumbing Quote"
                  to="/contact"
                  onNavigate={onNavigate}
                  variant="light"
                />
                <BorderlessCta
                  label="Explore Our Services"
                  to="/services"
                  onNavigate={onNavigate}
                  variant="light"
                />
              </div>

              <div className="pt-6 border-t border-white/15 flex flex-wrap gap-x-8 gap-y-2 text-xs font-medium tracking-[0.06em] uppercase text-[#B8C3CC]">
                <span>10+ Years Experience</span>
                <span aria-hidden="true">·</span>
                <span>Licensed Plumber</span>
                <span aria-hidden="true">·</span>
                <span>All Over GTA</span>
              </div>
            </div>

            {/* Hero Authentic Owners Portrait (Uncropped, Prominent Focal Point) */}
            <div className="lg:col-span-6">
              <div className="s1-media-wrap relative aspect-[4/4] sm:aspect-[10/9] lg:aspect-square max-h-[620px] w-full ml-auto shadow-[0_32px_80px_rgba(0,0,0,0.35)]">
                <img
                  src={ASSETS.ownerVanFront}
                  alt="George and Jeff, owners of S1 Plumbing Inc., standing in front of their S1 Plumbing service van"
                  className="w-full h-full object-cover object-[center_22%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#17354D]/85 via-[#17354D]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-baseline justify-between gap-2 text-white">
                  <span className="font-['Manrope'] font-bold text-base tracking-tight">
                    George &amp; Jeff — S1 Plumbing Inc.
                  </span>
                  <span className="text-xs tracking-[0.08em] uppercase text-[#2FA6A0] font-semibold">
                    @s1plumbing
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HAIRLINE CREDENTIALS & SCOPE STRIP (Zero Card Boxes) */}
      <section className="bg-[#FBFAF7] border-b border-[#17354D]/12">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="border-t border-[#17354D]/20 pt-4">
            <p className="font-['Manrope'] font-bold text-xl md:text-2xl text-[#17354D] tabular-nums">
              10+ Years
            </p>
            <p className="text-sm text-[#414B51] mt-1">Licensed Plumbing Experience</p>
          </div>
          <div className="border-t border-[#17354D]/20 pt-4">
            <p className="font-['Manrope'] font-bold text-xl md:text-2xl text-[#17354D]">
              Licensed Plumber
            </p>
            <p className="text-sm text-[#414B51] mt-1">Residential &amp; Commercial Work</p>
          </div>
          <div className="border-t border-[#17354D]/20 pt-4">
            <p className="font-['Manrope'] font-bold text-xl md:text-2xl text-[#17354D]">
              Kitchen &amp; Bath
            </p>
            <p className="text-sm text-[#414B51] mt-1">Plumbing &amp; Drain Install &amp; Repair</p>
          </div>
          <div className="border-t border-[#17354D]/20 pt-4">
            <p className="font-['Manrope'] font-bold text-xl md:text-2xl text-[#17354D]">
              All Over GTA
            </p>
            <p className="text-sm text-[#414B51] mt-1">Greater Toronto Area, Ontario</p>
          </div>
        </div>
      </section>

      {/* 3. DEDICATED OWNER INTRODUCTION SECTION */}
      <section className="bg-[#EEEFEA] py-24 lg:py-32">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Large Authentic Owner & Van Equipment Portrait */}
            <div className="lg:col-span-6" data-reveal>
              <div className="s1-media-wrap aspect-square w-full">
                <img
                  src={ASSETS.ownerVanTools}
                  alt="George and Jeff of S1 Plumbing Inc. standing inside their organized Milwaukee Packout service van"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
              <p className="mt-4 text-xs tracking-[0.06em] uppercase text-[#414B51]">
                Authentic S1 Plumbing Inc. · George &amp; Jeff inside their GTA service vehicle
              </p>
            </div>

            {/* Editorial Story */}
            <div className="lg:col-span-6 space-y-6" data-reveal>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2876A5]">
                Meet the Brothers Behind S1 Plumbing Inc.
              </p>

              <h2 className="font-['Manrope'] font-bold text-[clamp(1.9rem,3.2vw,2.85rem)] leading-[1.14] tracking-[-0.015em] text-[#17354D]">
                Two perspectives.
                <br />
                One standard of workmanship.
              </h2>

              <p className="text-[16px] leading-[1.75] text-[#414B51]">
                {BRAND.ownerPostQuote}
              </p>

              <div className="pt-4 border-t border-[#17354D]/15 space-y-3">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#17354D]">
                  Verified Trade Background
                </p>
                <p className="text-[15px] leading-[1.65] text-[#414B51]">
                  {BRAND.threadsBioSummary}
                </p>
              </div>

              <div className="pt-3 flex flex-wrap gap-8">
                <BorderlessCta
                  label="Meet the Owners & View Work"
                  to="/about"
                  onNavigate={onNavigate}
                  variant="dark"
                />
                <BorderlessCta
                  label="Message @s1plumbing"
                  href={BRAND.instagramUrl}
                  external
                  variant="blue"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE ARCHITECTURAL SERVICE INDEX (Borderless, Zero Cards) */}
      <section className="bg-[#FBFAF7] py-24 lg:py-32">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#17354D]/12"
            data-reveal
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2FA6A0] mb-3">
                Confirmed Services
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.14] text-[#17354D]">
                Residential, commercial, kitchen, bath &amp; drain plumbing
              </h2>
            </div>
            <BorderlessCta
              label="Explore All Services"
              to="/services"
              onNavigate={onNavigate}
              variant="dark"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-12 items-start">
            {/* Hairline Service Rows */}
            <div className="lg:col-span-6 divide-y divide-[#17354D]/12 border-b border-[#17354D]/12">
              {CONFIRMED_SERVICES.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    className="py-6 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      className="w-full text-left bg-transparent border-0 p-0 cursor-pointer group flex items-start justify-between gap-6"
                    >
                      <div className="space-y-2">
                        <div className="flex items-baseline gap-4">
                          <span className="font-['Manrope'] text-sm font-bold text-[#B97851] tabular-nums">
                            {service.index}.
                          </span>
                          <h3
                            className={`font-['Manrope'] text-xl md:text-2xl font-bold transition-colors ${
                              isActive
                                ? 'text-[#2876A5]'
                                : 'text-[#17354D] group-hover:text-[#2876A5]'
                            }`}
                          >
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-[15px] leading-relaxed text-[#414B51] pl-8 max-w-xl">
                          {service.summary}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`text-lg font-bold transition-transform duration-200 mt-1 ${
                          isActive
                            ? 'text-[#2876A5] translate-x-1'
                            : 'text-[#17354D]/40 group-hover:translate-x-1'
                        }`}
                      >
                        →
                      </span>
                    </button>
                    <div className="pl-8 pt-3">
                      <a
                        href={`/services#${service.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/services', service.id);
                        }}
                        className="text-xs font-semibold tracking-[0.1em] uppercase text-[#2876A5] hover:text-[#17354D] transition-colors"
                      >
                        View {service.title} Details →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Editorial Image Panel */}
            <div className="lg:col-span-6 lg:sticky lg:top-28" data-reveal>
              <div className="s1-media-wrap aspect-[4/3] w-full bg-[#EEEFEA]">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#414B51]">
                <span className="font-semibold text-[#17354D] uppercase tracking-[0.08em]">
                  {activeService.isAuthenticWork
                    ? 'Authentic S1 Plumbing Inc. Photo'
                    : 'Illustrative Service Environment'}
                </span>
                <span>{activeService.visualCaption}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KITCHEN & BATHROOM EDITORIAL SPREAD (Deep Navy Anchor) */}
      <section className="bg-[#17354D] text-white py-24 lg:py-32">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14" data-reveal>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B97851]">
                Kitchen &amp; Bathroom Plumbing
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.9rem,3.3vw,2.9rem)] leading-[1.12] text-white">
                Clean fixture connections and dependable rough-in plumbing for GTA kitchens and
                bathrooms
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <BorderlessCta
                label="Explore Kitchen & Bath"
                to="/services"
                hash="kitchen-bath"
                onNavigate={onNavigate}
                variant="light"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="md:col-span-7" data-reveal>
              <div className="s1-media-wrap aspect-[16/10] w-full">
                <img
                  src={ASSETS.supportingKitchen}
                  alt="Illustrative modern kitchen plumbing environment with stainless sink and gooseneck faucet"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
                <h3 className="font-['Manrope'] font-semibold text-lg text-white">
                  Kitchen Plumbing Installations &amp; Repairs
                </h3>
                <span className="text-xs text-[#B8C3CC] uppercase tracking-[0.08em]">
                  Illustrative Visual
                </span>
              </div>
            </div>

            <div className="md:col-span-5 md:mt-14" data-reveal>
              <div className="s1-media-wrap aspect-[4/3] w-full">
                <img
                  src={ASSETS.supportingBathroom}
                  alt="Illustrative modern bathroom plumbing environment with shower fixture and vanity faucet"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
                <h3 className="font-['Manrope'] font-semibold text-lg text-white">
                  Bathroom Fixtures, Showers &amp; Drains
                </h3>
                <span className="text-xs text-[#B8C3CC] uppercase tracking-[0.08em]">
                  Illustrative Visual
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AUTHENTIC FIELD WORK & GTA COVERAGE CLOSING BAND */}
      <section className="bg-[#E8F0F3] py-24 lg:py-32">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6" data-reveal>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2876A5]">
                In the Field · @s1plumbing
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] text-[#17354D]">
                Serving homeowners and commercial properties all over the Greater Toronto Area.
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#414B51]">
                From floor-to-floor leak investigations to full residential and commercial plumbing
                and drain work, reach S1 Plumbing Inc. directly to discuss your project in the GTA.
              </p>
              <div className="pt-2 flex flex-wrap gap-8">
                <BorderlessCta
                  label="Contact S1 Plumbing"
                  to="/contact"
                  onNavigate={onNavigate}
                  variant="dark"
                />
                <BorderlessCta
                  label="View Authentic Gallery"
                  to="/about"
                  onNavigate={onNavigate}
                  variant="blue"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start" data-reveal>
              <div>
                <div className="s1-media-wrap aspect-[3/4] w-full">
                  <img
                    src={ASSETS.projectLeakInvestigation}
                    alt="S1 Plumbing Inc. performing a floor-to-floor ceiling leak investigation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-[#414B51]">
                  Authentic @s1plumbing — Floor-to-floor leak investigation
                </p>
              </div>
              <div className="sm:mt-10">
                <div className="s1-media-wrap aspect-square w-full">
                  <img
                    src={ASSETS.ownerVanSmile}
                    alt="George and Jeff smiling in front of their S1 Plumbing Inc. service van"
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-[#414B51]">
                  Authentic @s1plumbing — George &amp; Jeff with the S1 Plumbing service van
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
