import React, { useRef, useState } from 'react';
import { ASSETS, BRAND } from '../data/brandData';
import { BorderlessCta } from '../components/BorderlessCta';
import { useCinematicReveal } from '../hooks/useCinematicReveal';

interface EnquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  propertyType: 'Residential' | 'Commercial';
  roomScope: 'Kitchen' | 'Bathroom' | 'Both Kitchen & Bathroom' | 'Other / Whole Property';
  plumbingWork: 'Plumbing Installation' | 'Plumbing Repair' | 'Both' | 'Not Needed';
  drainWork: 'Drain Installation' | 'Drain Repair' | 'Both' | 'Not Needed';
  preferredContact: 'Instagram Direct Message' | 'Phone' | 'Email';
  description: string;
}

const INITIAL_FORM: EnquiryFormState = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  propertyType: 'Residential',
  roomScope: 'Kitchen',
  plumbingWork: 'Plumbing Installation',
  drainWork: 'Not Needed',
  preferredContact: 'Instagram Direct Message',
  description: '',
};

export const ContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useCinematicReveal(pageRef, []);

  const handleChange = <K extends keyof EnquiryFormState>(key: K, value: EnquiryFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handlePrepareEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setErrorMsg('Please enter your name so S1 Plumbing Inc. knows who is messaging.');
      return;
    }
    if (!form.description.trim()) {
      setErrorMsg('Please include a brief description of your plumbing or drain project.');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address or leave the optional field blank.');
      return;
    }

    const lines = [
      'S1 Plumbing Inc. — GTA Plumbing Enquiry',
      `Name: ${form.fullName.trim()}`,
      form.location.trim() ? `Project Location (GTA): ${form.location.trim()}` : null,
      `Property Type: ${form.propertyType}`,
      `Area: ${form.roomScope}`,
      `Plumbing Scope: ${form.plumbingWork}`,
      `Drain Scope: ${form.drainWork}`,
      `Preferred Reply Method: ${form.preferredContact}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Project Notes: ${form.description.trim()}`,
    ].filter(Boolean);

    const summaryText = lines.join('\n');
    setPreparedSummary(summaryText);

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyAgain = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={pageRef}>
      {/* HERO HEADER — Deep Navy Split with Authentic Owners & Van */}
      <section className="bg-[#17354D] text-white pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2FA6A0]">
                Contact &amp; GTA Plumbing Enquiries
              </p>
              <h1 className="font-['Manrope'] font-extrabold text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.06] tracking-[-0.02em]">
                Message S1 Plumbing Inc. directly on Instagram.
              </h1>
              <p className="text-[16px] md:text-[17px] leading-[1.7] text-[#E8F0F3]/90">
                Serving residential and commercial clients across the Greater Toronto Area. Direct
                enquiries go straight to George &amp; Jeff via the official @s1plumbing Instagram
                profile.
              </p>

              <div className="pt-2">
                <BorderlessCta
                  label="Message S1 Plumbing"
                  href={BRAND.instagramUrl}
                  external
                  variant="light"
                />
              </div>

              <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#B8C3CC]">
                    Service Region
                  </p>
                  <p className="font-semibold text-white mt-1">
                    Greater Toronto Area, Ontario, Canada
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#B8C3CC]">
                    Credentials &amp; Experience
                  </p>
                  <p className="font-semibold text-white mt-1">
                    10+ Years Experience · Licensed Plumber
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="s1-media-wrap aspect-square w-full max-w-[560px] ml-auto">
                <img
                  src={ASSETS.ownerVanFront}
                  alt="George and Jeff standing in front of their S1 Plumbing Inc. service van"
                  className="w-full h-full object-cover object-[center_22%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GTA ENQUIRY COMPOSER & SERVICE REGION — Warm White & Pale Blue Grey */}
      <section className="bg-[#FBFAF7] py-24 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* Left: Honest Quote Enquiry Composer */}
            <div className="lg:col-span-7" data-reveal>
              <div className="pb-8 border-b border-[#17354D]/12 space-y-3">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2876A5]">
                  Project Brief Builder
                </p>
                <h2 className="font-['Manrope'] font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#17354D]">
                  Prepare your plumbing enquiry for @s1plumbing
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#414B51]">
                  No direct email address or phone line has been configured on this site, so this
                  tool does not transmit messages silently. Instead, it organizes your project
                  details into a clean summary you can paste directly into an Instagram Direct
                  Message to{' '}
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2876A5] font-semibold underline underline-offset-4"
                  >
                    @s1plumbing
                  </a>
                  .
                </p>
              </div>

              <form onSubmit={handlePrepareEnquiry} noValidate className="pt-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your name"
                      className="s1-field-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Project Location (GTA)
                    </label>
                    <input
                      id="location"
                      type="text"
                      value={form.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      placeholder="Community or neighbourhood in GTA"
                      className="s1-field-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="Optional contact number"
                      className="s1-field-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Optional email address"
                      className="s1-field-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="propertyType"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Residential or Commercial
                    </label>
                    <select
                      id="propertyType"
                      value={form.propertyType}
                      onChange={(e) =>
                        handleChange('propertyType', e.target.value as 'Residential' | 'Commercial')
                      }
                      className="s1-field-input"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="roomScope"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Kitchen or Bathroom
                    </label>
                    <select
                      id="roomScope"
                      value={form.roomScope}
                      onChange={(e) =>
                        handleChange('roomScope', e.target.value as EnquiryFormState['roomScope'])
                      }
                      className="s1-field-input"
                    >
                      <option value="Kitchen">Kitchen</option>
                      <option value="Bathroom">Bathroom</option>
                      <option value="Both Kitchen & Bathroom">Both Kitchen &amp; Bathroom</option>
                      <option value="Other / Whole Property">Other / Whole Property</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  <div>
                    <label
                      htmlFor="plumbingWork"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Plumbing Install / Repair
                    </label>
                    <select
                      id="plumbingWork"
                      value={form.plumbingWork}
                      onChange={(e) =>
                        handleChange(
                          'plumbingWork',
                          e.target.value as EnquiryFormState['plumbingWork']
                        )
                      }
                      className="s1-field-input"
                    >
                      <option value="Plumbing Installation">Plumbing Installation</option>
                      <option value="Plumbing Repair">Plumbing Repair</option>
                      <option value="Both">Both Install &amp; Repair</option>
                      <option value="Not Needed">Not Needed</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="drainWork"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Drain Install / Repair
                    </label>
                    <select
                      id="drainWork"
                      value={form.drainWork}
                      onChange={(e) =>
                        handleChange('drainWork', e.target.value as EnquiryFormState['drainWork'])
                      }
                      className="s1-field-input"
                    >
                      <option value="Not Needed">Not Needed</option>
                      <option value="Drain Installation">Drain Installation</option>
                      <option value="Drain Repair">Drain Repair</option>
                      <option value="Both">Both Install &amp; Repair</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredContact"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                    >
                      Preferred Contact
                    </label>
                    <select
                      id="preferredContact"
                      value={form.preferredContact}
                      onChange={(e) =>
                        handleChange(
                          'preferredContact',
                          e.target.value as EnquiryFormState['preferredContact']
                        )
                      }
                      className="s1-field-input"
                    >
                      <option value="Instagram Direct Message">Instagram Direct Message</option>
                      <option value="Phone">Phone</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#17354D]"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    value={form.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Describe what needs to be installed, repaired, or investigated..."
                    className="s1-field-input resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-[#B94A38]">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-8">
                  <BorderlessCta
                    type="submit"
                    label="Format & Copy Project Summary"
                    variant="dark"
                  />
                  <BorderlessCta
                    label="Open @s1plumbing Directly"
                    href={BRAND.instagramUrl}
                    external
                    variant="blue"
                  />
                </div>
              </form>

              {preparedSummary && (
                <div className="mt-10 pt-8 border-t-2 border-[#2FA6A0] space-y-5">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2FA6A0]">
                      {copied
                        ? 'Summary Copied to Clipboard — Ready to Paste'
                        : 'Project Summary Ready'}
                    </p>
                    <p className="text-sm text-[#414B51]">
                      This form does not send email automatically. Open @s1plumbing on Instagram
                      below and paste this formatted brief into a Direct Message.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#17354D] py-5 border-t border-b border-[#17354D]/15">
                    {preparedSummary}
                  </pre>

                  <div className="flex flex-wrap gap-8">
                    <BorderlessCta
                      label="Send via @s1plumbing Instagram"
                      href={BRAND.instagramUrl}
                      external
                      variant="dark"
                    />
                    <BorderlessCta
                      type="button"
                      onClick={handleCopyAgain}
                      label={copied ? 'Copied Again' : 'Copy Summary'}
                      variant="blue"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right: Greater Toronto Area Coverage & Official Details */}
            <div className="lg:col-span-5 space-y-10" data-reveal>
              <div className="border-t-2 border-[#17354D] pt-8 space-y-6">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2876A5]">
                  Service Area
                </p>
                <h2 className="font-['Manrope'] font-bold text-2xl md:text-3xl text-[#17354D]">
                  Greater Toronto Area
                  <br />
                  Ontario, Canada
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#414B51]">
                  Confirmed service coverage all over the GTA across residential and commercial
                  plumbing, kitchen and bathroom plumbing, and drain installation and repair.
                </p>

                {/* Clearly Labelled Regional Coverage Illustration (No Unverified Address or Map Pin) */}
                <div className="pt-2">
                  <svg
                    viewBox="0 0 420 220"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Greater Toronto Area regional service coverage illustration"
                  >
                    <rect width="420" height="220" fill="#17354D" />
                    <path
                      d="M0 170 Q 120 148 230 162 T 420 140 L 420 220 L 0 220 Z"
                      fill="#2876A5"
                      opacity="0.35"
                    />
                    <circle
                      cx="210"
                      cy="112"
                      r="74"
                      fill="none"
                      stroke="#2FA6A0"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <circle cx="210" cy="112" r="40" fill="none" stroke="#B8C3CC" strokeWidth="1" opacity="0.5" />
                    <text
                      x="210"
                      y="106"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Manrope, sans-serif"
                      fontWeight="800"
                      fontSize="16"
                      letterSpacing="2"
                    >
                      GREATER TORONTO AREA
                    </text>
                    <text
                      x="210"
                      y="128"
                      textAnchor="middle"
                      fill="#2FA6A0"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                      fontSize="11"
                      letterSpacing="2.5"
                    >
                      ONTARIO · CANADA
                    </text>
                  </svg>
                  <p className="mt-3 text-xs text-[#414B51]">
                    Regional coverage illustration — S1 Plumbing Inc. operates mobile service across
                    the GTA with no public street address listed.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#17354D]/15 pt-8 space-y-4">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B97851]">
                  Official Channels
                </p>
                <div className="space-y-3 text-[15px] text-[#293943]">
                  <p>
                    <span className="font-semibold text-[#17354D]">Business Name:</span> S1 Plumbing
                    Inc.
                  </p>
                  <p>
                    <span className="font-semibold text-[#17354D]">Experience:</span> 10+ Years
                    (Licensed Plumber)
                  </p>
                  <p>
                    <span className="font-semibold text-[#17354D]">Services:</span> Residential ·
                    Commercial · Kitchen &amp; Bath · Plumbing &amp; Drain Install &amp; Repair
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-8">
                  <BorderlessCta
                    label="Instagram @s1plumbing"
                    href={BRAND.instagramUrl}
                    external
                    variant="dark"
                  />
                  <BorderlessCta
                    label="Threads @s1plumbing"
                    href={BRAND.threadsUrl}
                    external
                    variant="blue"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
