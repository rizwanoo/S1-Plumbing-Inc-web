import React, { useRef } from 'react';
import { ASSETS, AUTHENTIC_GALLERY, BRAND, PageRoute } from '../data/brandData';
import { BorderlessCta } from '../components/BorderlessCta';
import { useCinematicReveal } from '../hooks/useCinematicReveal';

interface AboutOwnersPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const VERIFIED_TIMELINE = [
  {
    period: 'Education',
    role: 'George Brown College — Building Renovation Diploma',
    detail:
      'Formal Canadian building renovation training providing structural context behind walls, floors, kitchens, and bathrooms.',
  },
  {
    period: '3.5 Years',
    role: 'Drain Layer',
    detail:
      'Hands-on groundwork and drain installation expertise across residential and commercial systems.',
  },
  {
    period: '3.5 Years',
    role: 'Service Plumbing Technician',
    detail:
      'Frontline diagnostics, leak investigation, fixture installation, and residential/commercial plumbing repairs.',
  },
  {
    period: '4 Years',
    role: 'Sub-Contractor Service Plumber',
    detail:
      'Independent field execution across residential and commercial plumbing scopes throughout the GTA.',
  },
  {
    period: 'S1 Plumbing Inc.',
    role: 'Brothers George & Jeff — 11 Years Plumber & 11 Years Renovator',
    detail:
      'Teaming up to approach every project from both plumbing and renovation perspectives to deliver clean, practical outcomes.',
  },
];

export const AboutOwnersPage: React.FC<AboutOwnersPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useCinematicReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      {/* MAIN OWNER FEATURE HERO — Soft Stone Split */}
      <section className="bg-[#EEEFEA] pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Owner Portrait (Uncropped, Main Focal Point) */}
            <div className="lg:col-span-6">
              <div className="s1-media-wrap aspect-square w-full shadow-[0_24px_60px_rgba(23,53,77,0.12)]">
                <img
                  src={ASSETS.ownerVanSmile}
                  alt="George and Jeff, brothers and owners of S1 Plumbing Inc., smiling beside their branded S1 Plumbing van"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#414B51]">
                <span className="font-semibold text-[#17354D] uppercase tracking-[0.08em]">
                  Official Instagram · @s1plumbing
                </span>
                <span>George &amp; Jeff — S1 Plumbing Inc., Greater Toronto Area</span>
              </div>
            </div>

            {/* Verified Owner Story */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2876A5]">
                About the Owners · S1 Plumbing Inc.
              </p>
              <h1 className="font-['Manrope'] font-extrabold text-[clamp(2.15rem,3.8vw,3.35rem)] leading-[1.08] tracking-[-0.02em] text-[#17354D]">
                George &amp; Jeff.
                <br />
                Two brothers built on real trade experience.
              </h1>
              <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#414B51]">
                {BRAND.ownerPostQuote}
              </p>
              <p className="text-[15px] leading-[1.7] text-[#414B51]">
                Operating as S1 Plumbing Inc. across the Greater Toronto Area, the company is led by
                a licensed plumber with more than 10 years of confirmed field experience across
                residential and commercial plumbing, kitchen and bathroom plumbing, and drain
                installations and repairs.
              </p>

              <div className="pt-4 flex flex-wrap gap-8">
                <BorderlessCta
                  label="Get a Plumbing Quote"
                  to="/contact"
                  onNavigate={onNavigate}
                  variant="dark"
                />
                <BorderlessCta
                  label="View Original Instagram Post"
                  href={BRAND.ownerPostUrl}
                  external
                  variant="blue"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED EXPERIENCE TIMELINE — Warm White */}
      <section className="bg-[#FBFAF7] py-24 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4" data-reveal>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2FA6A0]">
                Verified Background
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.75rem,2.8vw,2.45rem)] leading-[1.15] text-[#17354D]">
                11 years across drains, service plumbing &amp; renovation.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#414B51]">
                Every detail below comes directly from the official @s1plumbing Instagram and Threads
                profiles.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#17354D]/12 border-t border-b border-[#17354D]/12">
              {VERIFIED_TIMELINE.map((item) => (
                <div
                  key={item.role}
                  data-reveal
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="sm:col-span-3">
                    <span className="font-['Manrope'] font-bold text-sm uppercase tracking-[0.08em] text-[#B97851] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <div className="sm:col-span-9 space-y-1.5">
                    <h3 className="font-['Manrope'] font-bold text-lg text-[#17354D]">
                      {item.role}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#414B51]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OPEN AUTHENTIC PROJECT & FIELD GALLERY — Deep Navy */}
      <section className="bg-[#17354D] text-white py-24 lg:py-32">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-white/15"
            data-reveal
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2FA6A0]">
                Authentic @s1plumbing Photography
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.9rem,3.2vw,2.85rem)] leading-[1.12]">
                Real owners, real service van, real GTA field work.
              </h2>
            </div>
            <BorderlessCta
              label="Follow @s1plumbing on Instagram"
              href={BRAND.instagramUrl}
              external
              variant="light"
            />
          </div>

          {/* Asymmetric Editorial Masonry / Open Spread (Zero Boxed Cards) */}
          <div className="pt-16 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
            {AUTHENTIC_GALLERY.map((item, idx) => {
              const spanClasses =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                  ? 'md:col-span-5 md:mt-16'
                  : idx === 2
                  ? 'md:col-span-4'
                  : idx === 3
                  ? 'md:col-span-4 md:mt-12'
                  : 'md:col-span-4 md:mt-4';

              return (
                <article key={item.id} className={spanClasses} data-reveal>
                  <div className={`s1-media-wrap ${item.aspectClass} w-full bg-[#293943]`}>
                    <img
                      src={item.image}
                      alt={item.alt}
                      style={{ objectPosition: item.objectPosition || 'center center' }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/15 space-y-2">
                    <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#2FA6A0]">
                      {item.sourceLabel}
                    </p>
                    <h3 className="font-['Manrope'] font-bold text-xl text-white">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#E8F0F3]/80">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA BAND — Pale Blue Grey */}
      <section className="bg-[#E8F0F3] py-20 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3" data-reveal>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2876A5]">
              Ready to Start a Project?
            </p>
            <h2 className="font-['Manrope'] font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#17354D]">
              Speak directly with S1 Plumbing Inc. about your GTA plumbing project.
            </h2>
          </div>
          <div className="flex flex-wrap gap-8 shrink-0" data-reveal>
            <BorderlessCta
              label="Go to Contact Page"
              to="/contact"
              onNavigate={onNavigate}
              variant="dark"
            />
            <BorderlessCta
              label="Explore Services"
              to="/services"
              onNavigate={onNavigate}
              variant="blue"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
