import type { Education as EducationType } from "~/types/portfolio";
import { SectionWrapper } from "./SectionWrapper";

interface Props {
  education: EducationType[];
}

export function Education({ education }: Props) {
  return (
    <SectionWrapper
      id="education"
      title="Education"
      subtitle="My academic background"
      className="bg-gray-50 dark:bg-gray-900"
    >
      <div className="space-y-8">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {edu.degree} in {edu.field}
                </h3>
                <p className="text-blue-600 font-medium">{edu.institution}</p>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                {edu.startDate} — {edu.endDate || "Present"}
              </div>
            </div>
            {edu.gpa && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                GPA: {edu.gpa}
              </p>
            )}
            {edu.description && (
              <p className="mt-2 text-gray-700 dark:text-gray-300">{edu.description}</p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
