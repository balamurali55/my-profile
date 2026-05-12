import type { Skill } from "~/types/portfolio";
import { SectionWrapper } from "./SectionWrapper";

interface Props {
  skills: Skill[];
}

export function Skills({ skills }: Props) {
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <SectionWrapper id="skills" title="Skills" subtitle="Technologies and tools I work with">
      <div className="space-y-10">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 capitalize">
              {category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {skills
                .filter((s) => s.category === category)
                .map((skill) => (
                  <div
                    key={skill.id}
                    className="group relative bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all"
                  >
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center mb-3">
                      {skill.name}
                    </p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 mt-1 block text-center">
                      {skill.proficiency}%
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
