import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4D2CA] bg-[#F5F4F0]/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 text-sm font-medium tracking-tight text-[#141413] transition-colors duration-150 ease-out hover:text-[#D94E28]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center border border-[#141413] font-mono text-xs font-medium transition-colors duration-150 ease-out group-hover:border-[#D94E28] group-hover:bg-[#D94E28] group-hover:text-[#F5F4F0]">
            {PROFILE.monogram}
          </span>
          <span className="font-display font-semibold tracking-tight">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#5A5955] transition-colors duration-150 ease-out hover:text-[#141413]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="inline-flex items-center border border-[#D4D2CA] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#141413] transition-colors duration-150 ease-out hover:border-[#141413] sm:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#D4D2CA] bg-[#F5F4F0] px-5 py-4 sm:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#D4D2CA]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#141413] transition-colors duration-150 ease-out hover:text-[#D94E28]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

