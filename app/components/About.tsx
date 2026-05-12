import type { Profile } from "~/types/portfolio";

interface Props {
  profile: Profile;
}

export function About({ profile }: Props) {
  return (
    <section id="about" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 bg-blue-600 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 items-center">
          {profile.avatar && (
            <div className="flex justify-center">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-48 h-48 rounded-2xl object-cover shadow-lg"
              />
            </div>
          )}
          <div className={profile.avatar ? "md:col-span-2" : "md:col-span-3"}>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {profile.bio}
            </p>

            {profile.location && (
              <p className="mt-6 text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {profile.location}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
