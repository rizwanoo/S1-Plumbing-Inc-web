import React from 'react';
import { ASSETS, BRAND, PageRoute } from '../data/brandData';
import { BorderlessCta } from './BorderlessCta';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#17354D] text-white">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="S1 Plumbing Inc. Home"
            >
              <img
                src={ASSETS.logoWhite}
                alt="S1 Plumbing Inc. official logo"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </a>
            <p className="text-[#B8C3CC] text-[15px] leading-relaxed max-w-md">
              Licensed residential and commercial plumbing across the Greater Toronto Area. More
              than 10 years of hands-on plumbing, kitchen and bathroom, and drain installation and
              repair experience.
            </p>
            <div className="pt-1">
              <BorderlessCta
                label="Message @s1plumbing on Instagram"
                href={BRAND.instagramUrl}
                external
                variant="light"
              />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2FA6A0] mb-5">
              Navigation
            </p>
            <ul className="space-y-3.5 text-[15px]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Plumbing Services
                </a>
              </li>
              <li>
                <a
                  href="/services#kitchen-bath"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services', 'kitchen-bath');
                  }}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Kitchen &amp; Bath Plumbing
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  About the Owners &amp; Projects
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  Contact &amp; GTA Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Confirmed Services & Region */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2FA6A0] mb-5">
              Confirmed Scope &amp; Region
            </p>
            <div className="space-y-3 text-[15px] text-white/85">
              <p>Residential &amp; Commercial Plumbing</p>
              <p>Kitchen &amp; Bathroom Plumbing</p>
              <p>Plumbing &amp; Drain Install &amp; Repair</p>
              <p className="pt-2 text-[#B97851] font-medium">
                Greater Toronto Area (GTA), Ontario, Canada
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-6 text-xs font-semibold tracking-[0.08em] uppercase text-[#B8C3CC]">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram · @s1plumbing
              </a>
              <a
                href={BRAND.threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Threads · @s1plumbing
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8C3CC]">
          <p>&copy; {new Date().getFullYear()} S1 Plumbing Inc. All rights reserved.</p>
          <p>10+ Years Experience · Licensed Plumber · Greater Toronto Area, Canada</p>
        </div>
      </div>
    </footer>
  );
};
