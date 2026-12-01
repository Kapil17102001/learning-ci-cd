import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: mailto link handles direct outreach
    }
  };

  return (
    <footer id="contact" className="bg-[#141413] text-[#F5F4F0]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-10 border-b border-[#2E2D2A] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D94E28]">
              04 / Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F4F0] sm:text-4xl">
              Direct Engineering Inquiries
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#B5B3AB]">
              Available for conversations around full-stack backend systems, browser automation architecture, and cloud deployments.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 border border-[#F5F4F0] bg-[#F5F4F0] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#141413] transition-colors duration-150 ease-out hover:border-[#D94E28] hover:bg-[#D94E28] hover:text-[#F5F4F0]"
              >
                {PROFILE.email}
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="border border-[#3D3C38] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F4F0] transition-colors duration-150 ease-out hover:border-[#F5F4F0]"
              >
                {copied ? 'Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:self-end">
            <dl className="divide-y divide-[#2E2D2A] border border-[#2E2D2A]">
              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8C84]">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-xs text-[#F5F4F0] transition-colors duration-150 ease-out hover:text-[#D94E28]"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8C84]">
                  Phone
                </dt>
                <dd>
                  <a
                    href={`tel:${PROFILE.phone.replace(/-/g, '')}`}
                    className="font-mono text-xs text-[#F5F4F0] transition-colors duration-150 ease-out hover:text-[#D94E28]"
                  >
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8C84]">
                  LinkedIn
                </dt>
                <dd>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-mono text-xs text-[#F5F4F0] transition-colors duration-150 ease-out hover:text-[#D94E28]"
                  >
                    /in/kapil-dev-saini-1b10a0251 ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8C84] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
