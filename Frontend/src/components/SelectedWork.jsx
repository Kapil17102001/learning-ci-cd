import { useState } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export default function SelectedWork() {
  const [expandedId, setExpandedId] = useState(PROJECTS[0].id);

  const toggleProject = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section id="work" className="border-b border-[#D4D2CA]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#D4D2CA] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D94E28]">
              01 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#141413] sm:text-3xl">
              Production Systems & Engineering Builds
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#5A5955]">
            Problem statements, architectural contributions, and stack choices across personal systems and client deliveries.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-[#D4D2CA] border border-[#D4D2CA]">
          {PROJECTS.map((project) => {
            const isExpanded = expandedId === project.id;

            return (
              <article
                key={project.id}
                className="group bg-[#F5F4F0] p-6 transition-colors duration-200 ease-out hover:bg-[#ECEAE3]/75 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#D94E28]">
                        PROJECT {project.id}
                      </span>
                      <span className="border border-[#D4D2CA] px-2 py-0.5 font-mono text-[11px] text-[#5A5955] transition-colors duration-150 ease-out group-hover:border-[#141413] group-hover:text-[#141413]">
                        {project.metric}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-[#141413] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#5A5955]">
                      {project.context}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#D4D2CA] bg-[#F5F4F0] px-2 py-1 font-mono text-[11px] text-[#141413]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 lg:col-span-8">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5955]">
                          Problem
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#141413]">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5955]">
                          Technical Contribution
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#141413]">
                          {project.contribution}
                        </p>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border border-[#D4D2CA] bg-[#ECEAE3]/65 p-4 transition-all duration-200 ease-out">
                        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D94E28]">
                          Execution Architecture
                        </div>
                        <ol className="mt-3 space-y-2">
                          {project.architecture.map((step, index) => (
                            <li
                              key={step}
                              className="flex items-start gap-3 text-xs leading-relaxed text-[#141413] sm:text-sm"
                            >
                              <span className="mt-0.5 font-mono text-[11px] text-[#5A5955]">
                                0{index + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D4D2CA] pt-4">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                        className="font-mono text-xs uppercase tracking-[0.1em] text-[#141413] transition-colors duration-150 ease-out hover:text-[#D94E28]"
                      >
                        {isExpanded ? '− Hide Architecture' : '+ Inspect Architecture'}
                      </button>

                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          project.inquirySubject
                        )}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#141413] transition-colors duration-150 ease-out hover:text-[#D94E28]"
                      >
                        Request Code Walkthrough
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

