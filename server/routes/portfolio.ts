import { Router } from "express";
import { db } from "../firebase-admin.js";
import nodemailer from "nodemailer";

export const portfolioRouter = Router();

const getCollection = <T>(name: string): Promise<T[]> =>
  db
    .collection(name)
    .get()
    .then((snapshot) => snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as T)));

portfolioRouter.get("/profile", async (_req, res) => {
  try {
    const doc = await db.collection("profile").doc("main").get();
    if (!doc.exists) return res.status(404).json({ error: "Profile not found" });
    res.json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

portfolioRouter.get("/skills", async (_req, res) => {
  try {
    const skills = await getCollection<any>("skills");
    res.json(skills);
  } catch {
    res.status(500).json({ error: "Failed to fetch skills" });
  }
});

portfolioRouter.get("/projects", async (_req, res) => {
  try {
    const projects = await getCollection<any>("projects");
    res.json(projects);
  } catch {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

portfolioRouter.get("/experience", async (_req, res) => {
  try {
    const experiences = await getCollection<any>("experience");
    res.json(experiences);
  } catch {
    res.status(500).json({ error: "Failed to fetch experience" });
  }
});

portfolioRouter.get("/education", async (_req, res) => {
  try {
    const education = await getCollection<any>("education");
    res.json(education);
  } catch {
    res.status(500).json({ error: "Failed to fetch education" });
  }
});

portfolioRouter.get("/testimonials", async (_req, res) => {
  try {
    const testimonials = await getCollection<any>("testimonials");
    res.json(testimonials);
  } catch {
    res.status(500).json({ error: "Failed to fetch testimonials" });
  }
});

portfolioRouter.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required" });
    }

    await db.collection("messages").add({
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    });

    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || email,
        to: process.env.CONTACT_EMAIL,
        subject: `Portfolio Contact: ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      });
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to send message" });
  }
});
