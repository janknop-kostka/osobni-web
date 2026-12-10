import { ArrowRight, ShieldCheck } from 'lucide-react';
import {
  AI_PRACTICE,
  EDUCATION,
  EXCEL_CAPABILITIES,
  EXCEL_SUMMARY,
  EXPERIENCES,
  FINANCE_SKILLS,
  LANGUAGES,
  TECH_SKILLS,
} from '../data/portfolioData';

function ProficiencySegments({
  filled,
  total,
  label,
}: {
  filled: number;
  total: number;
  label: string;
}) {
  return (
    <div
      className="flex items-center gap-1 shrink-0"
      aria-label={`Úroveň: ${label} (${filled} z ${total})`}
    >
      {Array.from({ length: total }, (_, idx) => (
        <span
          key={idx}
          className={`h-1.5 w-3.5 rounded-xs ${
            idx < filled ? 'bg-ink-800' : 'bg-sand-300/45'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function SkillsAndAiSection() {
  return (
    <section
      id="dovednosti"
      className="mx-auto max-w-[1200px] border-t border-line px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl text-balance">
          Dovednosti, jazyky, praxe & AI v analytice
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-800 sm:text-base">
          Přehled analytických a technických dovedností z VŠB-TUO a praxe — od pokročilého modelování v Excelu přes ekonometrii v Pythonu a R až po práci s klienty.
        </p>
      </div>

      {/* Part 1A: Expanded Microsoft Excel Spotlight + Programming & BI */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7 lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div>
                <p className="text-xs font-medium text-umber-600">
                  {EXCEL_SUMMARY.subtitle}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-ink-950">
                  {EXCEL_SUMMARY.title}
                </h3>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <ProficiencySegments filled={4} total={5} label={EXCEL_SUMMARY.level} />
                <span className="text-xs font-semibold text-umber-600">
                  {EXCEL_SUMMARY.level}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-800">
              {EXCEL_SUMMARY.description}
            </p>

            <div className="mt-4 divide-y divide-line/70">
              {EXCEL_CAPABILITIES.map((cap) => (
                <div key={cap.code} className="py-3.5 last:pb-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-umber-600 tabular-nums">
                      {cap.code}.
                    </span>
                    <h4 className="text-sm font-semibold text-ink-950">
                      {cap.title}
                    </h4>
                  </div>
                  <p className="mt-1 pl-6 text-sm leading-relaxed text-ink-800">
                    {cap.detail}
                  </p>
                  <p className="mt-1.5 pl-6 font-mono text-[11px] text-umber-600">
                    {cap.toolsLine}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="border-b border-line pb-4">
              <p className="text-xs font-medium text-umber-600">
                Programování & datové nástroje
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink-950">
                Python, jazyk R & Power BI
              </h3>
            </div>

            <dl className="mt-4 divide-y divide-line/70">
              {TECH_SKILLS.map((skill) => (
                <div key={skill.name} className="py-4 first:pt-1 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-sm font-semibold text-ink-950">
                      {skill.name}
                    </dt>
                    <div className="flex items-center gap-2">
                      <ProficiencySegments
                        filled={skill.proficiency}
                        total={skill.maxProficiency}
                        label={skill.level}
                      />
                      <span className="text-xs font-medium text-umber-600">
                        {skill.level}
                      </span>
                    </div>
                  </div>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-800">
                    {skill.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Part 1B: Financial & Risk Domains + Separate Dedicated Languages Card */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7 lg:col-span-8">
          <div className="border-b border-line pb-4">
            <p className="text-xs font-medium text-umber-600">
              Odborné znalosti z VŠB-TUO a praxe
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink-950">
              Finanční, investiční a riziková analytika
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {FINANCE_SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="border-b border-line/70 pb-4 sm:border-b-0 sm:pb-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-ink-950">
                    {skill.name}
                  </h4>
                  <span className="text-xs font-medium text-umber-600 shrink-0">
                    {skill.level}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-800">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated separate column/card for Languages */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7 lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="border-b border-line pb-4">
              <p className="text-xs font-medium text-umber-600">
                Jazyková vybavenost (CEFR)
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink-950">
                Jazyky
              </h3>
            </div>

            <dl className="mt-4 divide-y divide-line/70">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="py-3.5 first:pt-1 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-sm font-semibold text-ink-950">
                      {lang.name}
                    </dt>
                    <div className="flex items-center gap-2">
                      <ProficiencySegments
                        filled={lang.levelIndex}
                        total={6}
                        label={lang.cefr}
                      />
                      <span className="font-mono text-xs font-semibold text-umber-600 tabular-nums w-6 text-right">
                        {lang.cefr}
                      </span>
                    </div>
                  </div>
                  <dd className="mt-1 text-xs leading-relaxed text-ink-800">
                    {lang.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Part 2: Real Experience & Education from CV */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7 lg:col-span-7">
          <div className="border-b border-line pb-4">
            <p className="text-xs font-medium text-umber-600">Ověřená praxe</p>
            <h3 className="mt-1 text-lg font-semibold text-ink-950">
              Pracovní a organizační zkušenosti
            </h3>
          </div>

          <div className="mt-4 divide-y divide-line/70">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.company}-${exp.role}`} className="py-4 first:pt-1 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-semibold text-ink-950">
                    {exp.role} · <span className="font-normal text-ink-800">{exp.company}</span>
                  </h4>
                  <span className="font-mono text-xs text-umber-600 tabular-nums">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-800">
                  {exp.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7 lg:col-span-5">
          <div className="border-b border-line pb-4">
            <p className="text-xs font-medium text-umber-600">VŠB-TUO Ostrava</p>
            <h3 className="mt-1 text-lg font-semibold text-ink-950">
              Vzdělání v oboru Finance
            </h3>
          </div>

          <div className="mt-4 divide-y divide-line/70">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="py-4 first:pt-1 last:pb-0">
                <span className="font-mono text-xs text-umber-600 tabular-nums">
                  {edu.period}
                </span>
                <h4 className="mt-1 text-sm font-semibold text-ink-950">
                  {edu.degree}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-ink-800">{edu.school}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-umber-600">
                  Klíčové předměty: {edu.courses}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part 3: AI v mé praxi — 4-Step Visual Workflow & Trust Micro-copy */}
      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <div className="border-b border-line pb-5">
          <p className="text-xs font-medium text-umber-600">
            Pracovní workflow 01 → 04 · Rychlost s věcnou kontrolou
          </p>
          <h3 className="mt-1 text-lg font-semibold text-ink-950 sm:text-xl">
            {AI_PRACTICE.heading}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-800 sm:text-base">
            {AI_PRACTICE.intro}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {AI_PRACTICE.steps.map((step, index) => (
            <div
              key={step.code}
              className="flex flex-col justify-between border-b border-line/70 pb-5 last:border-b-0 last:pb-0 lg:border-b-0 lg:border-r lg:pr-6 lg:pb-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-umber-600 tabular-nums">
                    {step.code} · {step.phase}
                  </span>
                  {index < AI_PRACTICE.steps.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-brass-500 lg:block shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h4 className="mt-2.5 text-sm font-semibold text-ink-950 sm:text-base">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-800">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-surface-soft p-4 text-xs leading-relaxed text-ink-800 sm:text-sm">
          <ShieldCheck className="mt-0.5 h-4 w-4 text-umber-600 shrink-0" aria-hidden="true" />
          <p>{AI_PRACTICE.assurance}</p>
        </div>
      </div>
    </section>
  );
}
