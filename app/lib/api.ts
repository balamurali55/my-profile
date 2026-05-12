import type {
  Profile,
  Skill,
  Project,
  Experience,
  Education,
  Testimonial,
} from "~/types/portfolio";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

async function fetchData<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error(`Failed to fetch ${endpoint}`);
  return res.json();
}

export const api = {
  profile: () => fetchData<Profile>("/profile"),
  skills: () => fetchData<Skill[]>("/skills"),
  projects: () => fetchData<Project[]>("/projects"),
  experience: () => fetchData<Experience[]>("/experience"),
  education: () => fetchData<Education[]>("/education"),
  testimonials: () => fetchData<Testimonial[]>("/testimonials"),
  contact: (data: { name: string; email: string; message: string }) =>
    fetch(`${API_BASE}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
};
