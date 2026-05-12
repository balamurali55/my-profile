import type { Experience as ExperienceType } from "~/types/portfolio";
import { SectionWrapper } from "./SectionWrapper";

interface Props {
  experience: ExperienceType[];
}

export function Experience({ experience }: Props) {
  return (
    <SectionWrapper id="experience" title="Experience" subtitle="Where I've worked">
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 -translate-x-1/2" />
        <div className="space-y-12">
          {experience.map((exp) => (
            <div key={exp.id} className="relative">
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full -translate-x-1/2 mt-6 border-4 border-white dark:border-gray-950" />
              <div className="ml-10 md:ml-0 md:w-1/2 md:mr-auto md:pr-10">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-blue-600 font-medium">
                    {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-1">
                    {exp.role}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {exp.company}{exp.location ? ` — ${exp.location}` : ""}
                  </p>
                  <p className="mt-3 text-gray-700 dark:text-gray-300 text-sm">
                    {exp.description}
                  </p>
                  {exp.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
