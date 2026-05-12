import { db } from "./firebase-admin.js";

async function seed() {
  const data = {
    profile: {
      main: {
        name: "Pentakota Bala Murali Krishna",
        title: "Full-Stack Developer",
        tagline: "Building modern web experiences with React, TypeScript, and Node.js",
        bio: "I'm a passionate full-stack developer with experience building scalable web applications. I love turning complex problems into simple, beautiful, and intuitive solutions.",
        avatar: "",
        location: "India",
        email: "balamurali@example.com",
        socialLinks: [
          { platform: "GitHub", url: "https://github.com/balamurali" },
          { platform: "LinkedIn", url: "https://linkedin.com/in/balamurali" },
        ],
        resumeUrl: "",
      },
    },
    skills: [
      { name: "JavaScript", category: "languages", proficiency: 90 },
      { name: "TypeScript", category: "languages", proficiency: 85 },
      { name: "Python", category: "languages", proficiency: 70 },
      { name: "React", category: "frontend", proficiency: 90 },
      { name: "Next.js", category: "frontend", proficiency: 80 },
      { name: "Tailwind CSS", category: "frontend", proficiency: 85 },
      { name: "HTML/CSS", category: "frontend", proficiency: 95 },
      { name: "Node.js", category: "backend", proficiency: 85 },
      { name: "Express", category: "backend", proficiency: 80 },
      { name: "Firebase", category: "backend", proficiency: 75 },
      { name: "PostgreSQL", category: "databases", proficiency: 70 },
      { name: "MongoDB", category: "databases", proficiency: 75 },
      { name: "Git", category: "tools", proficiency: 85 },
      { name: "Docker", category: "tools", proficiency: 65 },
      { name: "VS Code", category: "tools", proficiency: 90 },
    ],
    projects: [
      {
        title: "E-Commerce Platform",
        description:
          "A full-stack e-commerce platform with product management, cart functionality, payment integration, and admin dashboard.",
        technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
        liveUrl: "",
        githubUrl: "https://github.com/balamurali/ecommerce",
        featured: true,
      },
      {
        title: "Task Management App",
        description:
          "A collaborative task management tool with real-time updates, drag-and-drop boards, and team workflows.",
        technologies: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS"],
        liveUrl: "",
        githubUrl: "https://github.com/balamurali/taskman",
        featured: true,
      },
      {
        title: "Portfolio Website",
        description:
          "A modern portfolio built with React Router, TypeScript, and Tailwind CSS with Firebase backend.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
        liveUrl: "",
        githubUrl: "https://github.com/balamurali/profile",
        featured: false,
      },
    ],
    experience: [
      {
        company: "Tech Company",
        role: "Full-Stack Developer",
        location: "Remote",
        startDate: "2023-01",
        current: true,
        description:
          "Building and maintaining web applications using React, Node.js, and cloud services.",
        highlights: [
          "Developed a customer-facing dashboard serving 10k+ users",
          "Optimized API response times by 40%",
          "Led migration from JavaScript to TypeScript",
        ],
      },
      {
        company: "Startup Inc.",
        role: "Frontend Developer",
        location: "India",
        startDate: "2021-06",
        endDate: "2022-12",
        current: false,
        description:
          "Built responsive UIs and contributed to the component library.",
        highlights: [
          "Created a reusable component library used across 3 products",
          "Implemented CI/CD pipeline reducing deployment time",
        ],
      },
    ],
    education: [
      {
        institution: "University",
        degree: "Bachelor of Technology",
        field: "Computer Science",
        startDate: "2017",
        endDate: "2021",
        gpa: "8.5/10",
        description:
          "Focused on software engineering, data structures, and web technologies.",
      },
    ],
    testimonials: [
      {
        name: "John Doe",
        role: "Engineering Manager",
        company: "Tech Company",
        content:
          "Bala is an exceptional developer who delivers high-quality work consistently. His problem-solving skills and attention to detail make him a valuable asset to any team.",
      },
      {
        name: "Jane Smith",
        role: "Product Designer",
        company: "Startup Inc.",
        content:
          "Working with Bala was a great experience. He has a keen eye for UI/UX details and always brings creative solutions to the table.",
      },
    ],
  };

  // Seed profile
  await db.collection("profile").doc("main").set(data.profile.main);
  console.log("✓ Profile seeded");

  // Seed skills
  const skillsCol = db.collection("skills");
  for (const skill of data.skills) {
    await skillsCol.add(skill);
  }
  console.log(`✓ ${data.skills.length} skills seeded`);

  // Seed projects
  const projectsCol = db.collection("projects");
  for (const project of data.projects) {
    await projectsCol.add(project);
  }
  console.log(`✓ ${data.projects.length} projects seeded`);

  // Seed experience
  const expCol = db.collection("experience");
  for (const exp of data.experience) {
    await expCol.add(exp);
  }
  console.log(`✓ ${data.experience.length} experiences seeded`);

  // Seed education
  const eduCol = db.collection("education");
  for (const edu of data.education) {
    await eduCol.add(edu);
  }
  console.log(`✓ ${data.education.length} education entries seeded`);

  // Seed testimonials
  const testCol = db.collection("testimonials");
  for (const t of data.testimonials) {
    await testCol.add(t);
  }
  console.log(`✓ ${data.testimonials.length} testimonials seeded`);

  console.log("\n✅ All data seeded successfully!");
}

seed().catch(console.error);
