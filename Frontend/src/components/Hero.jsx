import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="border-b border-[#D4D2CA]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-2 border border-[#D4D2CA] bg-[#ECEAE3] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#141413]">
            <span className="h-2 w-2 bg-[#D94E28]" aria-hidden="true" />
            Based in {PROFILE.location}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5955]">
            {PROFILE.role} @ {PROFILE.company}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#141413] sm:text-5xl lg:text-[3.35rem]">
              {PROFILE.positioning}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#5A5955] sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 border border-[#141413] bg-[#141413] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F4F0] transition-colors duration-150 ease-out hover:border-[#D94E28] hover:bg-[#D94E28]"
              >
                Selected Work
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 border border-[#D4D2CA] bg-transparent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#141413] transition-colors duration-150 ease-out hover:border-[#141413]"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          <aside
            aria-label="Engineering profile metadata"
            className="border border-[#D4D2CA] bg-[#ECEAE3]/60 lg:col-span-4 lg:self-end"
          >
            <div className="border-b border-[#D4D2CA] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5955]">
              Profile Specification
            </div>
            <dl className="divide-y divide-[#D4D2CA]">
              {PROFILE.specs.map((item) => (
                <div key={item.label} className="px-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5A5955]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#141413]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

