import type { Route } from "./+types/home";
import { Header } from "~/components/Header";
import { Hero } from "~/components/Hero";
import { About } from "~/components/About";
import { Skills } from "~/components/Skills";
import { Projects } from "~/components/Projects";
import { Experience } from "~/components/Experience";
import { Education } from "~/components/Education";
import { Testimonials } from "~/components/Testimonials";
import { Contact } from "~/components/Contact";
import { Footer } from "~/components/Footer";
import { api } from "~/lib/api";
import type { Profile, Skill, Project, Experience as Exp, Education as Edu, Testimonial } from "~/types/portfolio";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pentakota Bala Murali Krishna | Portfolio" },
    { name: "description", content: "Full-stack developer portfolio" },
  ];
}

export async function loader() {
  try {
    const [profile, skills, projects, experience, education, testimonials] = await Promise.all([
      api.profile(),
      api.skills(),
      api.projects(),
      api.experience(),
      api.education(),
      api.testimonials(),
    ]);
    return { profile, skills, projects, experience, education, testimonials };
  } catch {
    return null;
  }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const data = loaderData;

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Unable to load portfolio data. Please check that the API server is running.
          </p>
          <pre className="text-xs text-gray-400">
            Run: npm run dev:api
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      <Header />
      <Hero profile={data.profile} />
      <About profile={data.profile} />
      <Skills skills={data.skills} />
      <Projects projects={data.projects} />
      <Experience experience={data.experience} />
      <Education education={data.education} />
      <Testimonials testimonials={data.testimonials} />
      <Contact />
      <Footer />
    </div>
  );
}
