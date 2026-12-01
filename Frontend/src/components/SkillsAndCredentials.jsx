import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsAndCredentials() {
  return (
    <section id="about" className="border-b border-[#D4D2CA]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#D4D2CA] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D94E28]">
              03 / Capabilities & Credentials
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#141413] sm:text-3xl">
              Technical Matrix, Education & Certifications
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#5A5955]">
            8 Domains · 3 Verified Credentials
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#5A5955]">
              Technical Skills
            </h3>
            <dl className="divide-y divide-[#D4D2CA] border border-[#D4D2CA]">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 gap-2 px-4 py-3.5 transition-colors duration-150 ease-out hover:bg-[#ECEAE3]/60 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono text-xs font-medium text-[#141413] sm:col-span-5">
                    {group.category}
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 sm:col-span-7">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-[#D4D2CA] bg-[#F5F4F0] px-2 py-0.5 font-mono text-[11px] text-[#5A5955]"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-10 lg:col-span-5">
            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#5A5955]">
                Education
              </h3>
              <div className="border border-[#D4D2CA] bg-[#ECEAE3]/50 p-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94E28]">
                  {EDUCATION.period}
                </p>
                <h4 className="mt-2 font-display text-lg font-semibold text-[#141413]">
                  {EDUCATION.institution}
                </h4>
                <p className="mt-1 text-sm text-[#141413]">{EDUCATION.degree}</p>
                <p className="mt-2 font-mono text-xs text-[#5A5955]">
                  {EDUCATION.location}
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#5A5955]">
                Certifications
              </h3>
              <ul className="divide-y divide-[#D4D2CA] border border-[#D4D2CA]">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.id}
                    className="p-4 transition-colors duration-150 ease-out hover:bg-[#ECEAE3]/60"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-sm font-medium text-[#141413]">
                        {cert.name}
                      </span>
                      <span className="shrink-0 border border-[#141413] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#141413]">
                        {cert.code}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-[#5A5955]">
                      Credential ID: {cert.id}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

