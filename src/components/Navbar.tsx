import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ASSETS, PageRoute } from '../data/brandData';
import { BorderlessCta } from './BorderlessCta';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  hasDarkHero: boolean;
}

const SERVICE_SUBMENU = [
  { label: 'Residential Plumbing', hash: 'residential' },
  { label: 'Commercial Plumbing', hash: 'commercial' },
  { label: 'Kitchen & Bathroom Plumbing', hash: 'kitchen-bath' },
  { label: 'Plumbing Installations & Repairs', hash: 'install-repair' },
  { label: 'Drain Installations & Repairs', hash: 'drains' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  hasDarkHero,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownTimerRef = useRef<number | null>(null);
  const dropdownWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isLightText = hasDarkHero && !scrolled && !mobileOpen;

  const openDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
    }
    dropdownTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[13px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isLightText
        ? active
          ? 'text-[#2FA6A0]'
          : 'text-white/90 hover:text-white'
        : active
        ? 'text-[#2876A5]'
        : 'text-[#293943] hover:text-[#2876A5]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBFAF7]/96 backdrop-blur-md border-b border-[#17354D]/10 py-3'
          : hasDarkHero
          ? 'bg-gradient-to-b from-[#17354D]/70 via-[#17354D]/30 to-transparent py-5'
          : 'bg-[#FBFAF7]/90 backdrop-blur-sm border-b border-[#17354D]/10 py-4'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Large Original S1 Plumbing Inc. Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label="S1 Plumbing Inc. Home"
          className="relative flex items-center shrink-0 focus-visible:outline-offset-4"
        >
          <img
            src={isLightText ? ASSETS.logoWhite : ASSETS.logoColor}
            alt="S1 Plumbing Inc. Residential Commercial Kitchen & Bath"
            className="h-12 sm:h-14 md:h-[62px] w-auto object-contain transition-opacity duration-300"
          />
        </a>

        {/* Zone 2: Horizontal Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={navLinkClass(currentRoute === '/')}
          >
            Home
          </a>

          {/* Services Dropdown with seamless hover bridge & keyboard support */}
          <div
            ref={dropdownWrapperRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <div className="flex items-center gap-1">
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/services');
                }}
                className={navLinkClass(currentRoute === '/services')}
              >
                Services
              </a>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                aria-label="Toggle Plumbing Services menu"
                onClick={() => setDropdownOpen((prev) => !prev)}
                onFocus={openDropdown}
                className={`p-1 transition-transform duration-200 bg-transparent border-0 cursor-pointer ${
                  isLightText ? 'text-white/85 hover:text-white' : 'text-[#293943] hover:text-[#2876A5]'
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {dropdownOpen && (
              <div
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
                className="absolute left-0 top-full pt-3 w-72 z-50"
              >
                <div className="bg-[#FBFAF7] border-t-2 border-[#2876A5] shadow-[0_18px_40px_rgba(23,53,77,0.12)] py-3">
                  {SERVICE_SUBMENU.map((item) => (
                    <a
                      key={item.hash}
                      href={`/services#${item.hash}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick('/services', item.hash);
                      }}
                      className="block px-6 py-2.5 text-[13px] font-medium text-[#293943] hover:text-[#2876A5] hover:bg-[#E8F0F3]/60 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/services#kitchen-bath"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/services', 'kitchen-bath');
            }}
            className={navLinkClass(false)}
          >
            Kitchen &amp; Bath
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className={navLinkClass(currentRoute === '/about')}
          >
            About Us
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={navLinkClass(currentRoute === '/contact')}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Borderless Quote CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden lg:block">
            <BorderlessCta
              label="Get a Quote"
              to="/contact"
              onNavigate={handleLinkClick}
              variant={isLightText ? 'light' : 'dark'}
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2.5 bg-transparent border-0 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center ${
              isLightText ? 'text-white' : 'text-[#17354D]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-[#FBFAF7] z-40 overflow-y-auto border-t border-[#17354D]/10">
          <nav
            aria-label="Mobile Navigation"
            className="px-6 py-8 flex flex-col gap-1"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className={`py-4 border-b border-[#17354D]/10 font-['Manrope'] text-xl font-bold ${
                currentRoute === '/' ? 'text-[#2876A5]' : 'text-[#17354D]'
              }`}
            >
              Home
            </a>

            <div className="border-b border-[#17354D]/10 py-4">
              <div className="flex items-center justify-between">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/services');
                  }}
                  className={`font-['Manrope'] text-xl font-bold ${
                    currentRoute === '/services' ? 'text-[#2876A5]' : 'text-[#17354D]'
                  }`}
                >
                  Services
                </a>
                <button
                  type="button"
                  aria-label="Expand service categories"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((p) => !p)}
                  className="p-2 bg-transparent border-0 text-[#17354D] min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="mt-3 pl-4 flex flex-col gap-2">
                  {SERVICE_SUBMENU.map((item) => (
                    <a
                      key={item.hash}
                      href={`/services#${item.hash}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick('/services', item.hash);
                      }}
                      className="py-2 text-sm font-medium text-[#414B51] hover:text-[#2876A5]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/services#kitchen-bath"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/services', 'kitchen-bath');
              }}
              className="py-4 border-b border-[#17354D]/10 font-['Manrope'] text-xl font-bold text-[#17354D]"
            >
              Kitchen &amp; Bath
            </a>

            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/about');
              }}
              className={`py-4 border-b border-[#17354D]/10 font-['Manrope'] text-xl font-bold ${
                currentRoute === '/about' ? 'text-[#2876A5]' : 'text-[#17354D]'
              }`}
            >
              About Us
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact');
              }}
              className={`py-4 border-b border-[#17354D]/10 font-['Manrope'] text-xl font-bold ${
                currentRoute === '/contact' ? 'text-[#2876A5]' : 'text-[#17354D]'
              }`}
            >
              Contact
            </a>

            <div className="pt-8">
              <BorderlessCta
                label="Get a Plumbing Quote"
                to="/contact"
                onNavigate={handleLinkClick}
                variant="dark"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
