import React, { useRef } from 'react';
import { ASSETS, BRAND, PageRoute } from '../data/brandData';
import { BorderlessCta } from '../components/BorderlessCta';
import { useCinematicReveal } from '../hooks/useCinematicReveal';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useCinematicReveal(pageRef, []);

  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={pageRef}>
      {/* PAGE HERO — Deep Navy Architectural Intro */}
      <section className="relative bg-[#17354D] text-white pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={ASSETS.supportingPipework}
            alt="Precision copper and drain rough-in pipework backdrop"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#17354D]/90 via-[#17354D]/92 to-[#17354D]" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2FA6A0]">
              Plumbing Services · Greater Toronto Area
            </p>
            <h1 className="font-['Manrope'] font-extrabold text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.02em]">
              Licensed residential, commercial, kitchen, bath &amp; drain plumbing.
            </h1>
            <p className="text-[16px] md:text-[17px] leading-[1.7] text-[#E8F0F3]/90">
              Every service category offered by S1 Plumbing Inc. is grounded in more than 10 years
              of hands-on plumbing, drain-laying, and renovation field experience across the GTA.
            </p>
          </div>

          {/* Section Anchor Links (No Pill Boxes) */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold tracking-[0.1em] uppercase">
            {[
              { id: 'residential', label: '01. Residential' },
              { id: 'commercial', label: '02. Commercial' },
              { id: 'kitchen-bath', label: '03. Kitchen & Bath' },
              { id: 'install-repair', label: '04. Installations & Repairs' },
              { id: 'drains', label: '05. Drain Services' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="bg-transparent border-0 p-0 text-[#B8C3CC] hover:text-[#2FA6A0] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 01. RESIDENTIAL PLUMBING — Warm White */}
      <section id="residential" className="bg-[#FBFAF7] py-24 lg:py-28 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6" data-reveal>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B97851]">
                01 · Residential Plumbing
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] text-[#17354D]">
                Personal, owner-led residential plumbing for GTA homes.
              </h2>
              <p className="text-[16px] leading-[1.75] text-[#414B51]">
                Homeowners work directly with George &amp; Jeff — bringing together licensed service
                plumbing and building renovation perspective so installations and repairs fit your
                home cleanly.
              </p>
              <ul className="pt-2 divide-y divide-[#17354D]/12 border-t border-b border-[#17354D]/12 text-[15px] text-[#293943]">
                <li className="py-3.5">Residential plumbing installations and fixture connections</li>
                <li className="py-3.5">Household plumbing repairs and leak investigation</li>
                <li className="py-3.5">Kitchen and bathroom plumbing upgrades</li>
                <li className="py-3.5">Residential drain installations and repairs</li>
              </ul>
              <div className="pt-2">
                <BorderlessCta
                  label="Request Residential Quote"
                  to="/contact"
                  onNavigate={onNavigate}
                  variant="dark"
                />
              </div>
            </div>

            <div className="lg:col-span-6" data-reveal>
              <div className="s1-media-wrap aspect-square w-full">
                <img
                  src={ASSETS.ownerVanTools}
                  alt="George and Jeff of S1 Plumbing Inc. with stocked service van equipment"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.08em] text-[#414B51]">
                Authentic @s1plumbing — Fully equipped service van for residential GTA calls
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02. COMMERCIAL PLUMBING — Soft Stone */}
      <section id="commercial" className="bg-[#EEEFEA] py-24 lg:py-28 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 items-end" data-reveal>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2876A5]">
                02 · Commercial Plumbing
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] text-[#17354D]">
                Dependable plumbing installations and repairs for commercial properties.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.7] text-[#414B51]">
                Confirmed commercial plumbing service across the Greater Toronto Area — executed with
                disciplined preparation, clean staging, and licensed accountability.
              </p>
            </div>
          </div>

          <div className="s1-media-wrap aspect-[16/8] w-full" data-reveal>
            <img
              src={ASSETS.supportingCommercial}
              alt="Illustrative commercial building washroom with modern trough sink and porcelain fixtures"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.08em] text-[#414B51]">
            Illustrative Commercial Environment — Modern commercial washroom fixture &amp; piping
            layout
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#17354D]/12 mt-10">
            <div>
              <h3 className="font-['Manrope'] font-bold text-lg text-[#17354D]">
                Commercial Installations
              </h3>
              <p className="text-[15px] text-[#414B51] mt-2 leading-relaxed">
                Fixture installations, washroom supply connections, and clean commercial rough-ins.
              </p>
            </div>
            <div>
              <h3 className="font-['Manrope'] font-bold text-lg text-[#17354D]">
                Commercial Repairs
              </h3>
              <p className="text-[15px] text-[#414B51] mt-2 leading-relaxed">
                Targeted troubleshooting, leak investigation, and repair of commercial plumbing lines.
              </p>
            </div>
            <div className="flex flex-col justify-between items-start gap-4">
              <div>
                <h3 className="font-['Manrope'] font-bold text-lg text-[#17354D]">
                  Commercial Drains
                </h3>
                <p className="text-[15px] text-[#414B51] mt-2 leading-relaxed">
                  Drain line installation and repair for commercial spaces across the GTA.
                </p>
              </div>
              <BorderlessCta
                label="Enquire About Commercial Work"
                to="/contact"
                onNavigate={onNavigate}
                variant="blue"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 03. KITCHEN & BATHROOM PLUMBING — Deep Navy */}
      <section id="kitchen-bath" className="bg-[#17354D] text-white py-24 lg:py-32 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 space-y-20">
          <div className="max-w-3xl space-y-4" data-reveal>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2FA6A0]">
              03 · Kitchen &amp; Bathroom Plumbing
            </p>
            <h2 className="font-['Manrope'] font-bold text-[clamp(1.95rem,3.4vw,2.95rem)] leading-[1.12]">
              Kitchen &amp; bathroom plumbing built around clean fixtures and reliable drainage.
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#E8F0F3]/85">
              With a Building Renovation diploma and 11 years of combined plumbing and renovation
              perspective, S1 Plumbing Inc. integrates cleanly into kitchen and bathroom plumbing
              projects across the GTA.
            </p>
          </div>

          {/* Kitchen Plumbing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" data-reveal>
            <div className="lg:col-span-7">
              <div className="s1-media-wrap aspect-[16/10] w-full">
                <img
                  src={ASSETS.supportingKitchen}
                  alt="Illustrative modern kitchen sink, quartz island, and stainless faucet"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.08em] text-[#B8C3CC]">
                Illustrative Service Visual — Modern residential kitchen plumbing
              </p>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B97851]">
                Kitchen Plumbing
              </p>
              <h3 className="font-['Manrope'] font-bold text-2xl md:text-3xl">
                Kitchen Sinks, Faucets &amp; Drain Connections
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#E8F0F3]/85">
                Reliable kitchen supply lines, shut-off valves, sink and faucet installations, and
                kitchen drain installation and repair tailored to residential and commercial
                kitchens.
              </p>
              <div className="pt-2">
                <BorderlessCta
                  label="Quote Kitchen Plumbing"
                  to="/contact"
                  onNavigate={onNavigate}
                  variant="light"
                />
              </div>
            </div>
          </div>

          {/* Bathroom Plumbing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 border-t border-white/15" data-reveal>
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2FA6A0]">
                Bathroom Plumbing
              </p>
              <h3 className="font-['Manrope'] font-bold text-2xl md:text-3xl">
                Showers, Vanities, Faucets &amp; Rough-Ins
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#E8F0F3]/85">
                Clean installation and repair of bathroom sinks, faucets, showers, bathtubs,
                valves, and bathroom drain connections — working alongside homeowners and renovators
                for dependable water delivery and drainage.
              </p>
              <div className="pt-2">
                <BorderlessCta
                  label="Quote Bathroom Plumbing"
                  to="/contact"
                  onNavigate={onNavigate}
                  variant="light"
                />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="s1-media-wrap aspect-[16/10] w-full">
                <img
                  src={ASSETS.supportingBathroom}
                  alt="Illustrative modern bathroom shower valve, freestanding tub, and oak vanity faucet"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.08em] text-[#B8C3CC]">
                Illustrative Service Visual — Modern bathroom fixture &amp; shower plumbing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04. PLUMBING INSTALLATIONS & REPAIRS — Pale Blue Grey */}
      <section id="install-repair" className="bg-[#E8F0F3] py-24 lg:py-28 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5" data-reveal>
              <div className="s1-media-wrap aspect-[3/4] w-full max-w-md mx-auto lg:mx-0">
                <img
                  src={ASSETS.projectLeakInvestigation}
                  alt="S1 Plumbing Inc. conducting a floor-to-floor leak investigation"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.08em] text-[#414B51]">
                Authentic @s1plumbing — Floor-to-floor leak investigation in progress
              </p>
            </div>

            <div className="lg:col-span-7 space-y-7" data-reveal>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2876A5]">
                04 · Plumbing Installations &amp; Repairs
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] text-[#17354D]">
                Methodical diagnostics and durable plumbing repairs.
              </h2>
              <p className="text-[16px] leading-[1.75] text-[#414B51]">
                Whether installing new plumbing fixtures and piping or tracing a complex
                floor-to-floor leak, S1 Plumbing Inc. inspects the full system carefully before
                executing clean, lasting repairs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-[#17354D]/15">
                <div>
                  <h3 className="font-['Manrope'] font-bold text-lg text-[#17354D]">
                    Plumbing Installations
                  </h3>
                  <p className="text-[15px] text-[#414B51] mt-2 leading-relaxed">
                    New residential and commercial plumbing installations, fixture upgrades, and
                    renovation rough-ins.
                  </p>
                </div>
                <div>
                  <h3 className="font-['Manrope'] font-bold text-lg text-[#17354D]">
                    Plumbing Repairs
                  </h3>
                  <p className="text-[15px] text-[#414B51] mt-2 leading-relaxed">
                    Floor-to-floor leak investigations, fixture repairs, and general service
                    plumbing repairs across the GTA.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <BorderlessCta
                  label="Book an Investigation or Repair"
                  to="/contact"
                  onNavigate={onNavigate}
                  variant="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. DRAIN INSTALLATIONS & REPAIRS — Warm White */}
      <section id="drains" className="bg-[#FBFAF7] py-24 lg:py-28 scroll-mt-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6" data-reveal>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B97851]">
                05 · Drain Installations &amp; Repairs
              </p>
              <h2 className="font-['Manrope'] font-bold text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] text-[#17354D]">
                Founded on 3.5 years of dedicated drain-layer experience.
              </h2>
              <p className="text-[16px] leading-[1.75] text-[#414B51]">
                Before expanding across full residential and commercial service plumbing, S1 Plumbing
                Inc.’s foundation included 3.5 years working directly as a drain layer — ensuring
                proper slope, clean joints, and dependable long-term flow on drain installations and
                repairs.
              </p>
              <div className="pt-4 border-t border-[#17354D]/12 flex flex-wrap gap-8">
                <BorderlessCta
                  label="Request a Drain Quote"
                  to="/contact"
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

            <div className="lg:col-span-6" data-reveal>
              <div className="s1-media-wrap aspect-[4/3] w-full">
                <img
                  src={ASSETS.supportingPipework}
                  alt="Illustrative supply manifold and ABS drain pipework installation"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.08em] text-[#414B51]">
                Illustrative Service Visual — Supply lines and ABS drain rough-in assembly
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
