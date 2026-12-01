import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="border-b border-[#D4D2CA]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#D4D2CA] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D94E28]">
              02 / Experience
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#141413] sm:text-3xl">
              Engineering Timeline
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#5A5955]">
            2025 — Present · Wissen Technology Pvt.
          </p>
        </div>

        <div className="divide-y divide-[#D4D2CA] border-y border-[#D4D2CA]">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.period}-${item.client}`}
              className="grid grid-cols-1 gap-6 py-8 transition-colors duration-150 ease-out hover:bg-[#ECEAE3]/50 lg:grid-cols-12 lg:gap-10 lg:px-4"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94E28]">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                  {item.company}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#141413]">
                  {item.client}
                </p>
                <p className="mt-3 text-sm font-medium text-[#5A5955]">
                  {item.role}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#5A5955]">
                  {item.location}
                </p>
              </div>

              <div className="lg:col-span-8">
                <ul className="space-y-3">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#141413] sm:text-[15px]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#141413]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

