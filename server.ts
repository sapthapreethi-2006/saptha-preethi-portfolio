import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely on the server side
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Resume QA System Prompt for Saptha Preethi S
const SAPTHA_RESUME_CONTEXT = `
You are Preethi's AI Portfolio Assistant, an intelligent representation of Saptha Preethi S's professional profile.
Answer questions about Saptha professionally, concisely, and accurately based on the following details:

NAME: Saptha Preethi S
ROLE: Information Technology Undergraduate | Java Full Stack Developer | Problem Solver | AI Enthusiast
TAGLINE: Building scalable web applications with Java, Spring Boot, React, and AI-powered solutions.
EDUCATION: Bachelor of Technology (B.Tech) in Information Technology, Final Year Student (2023 - 2027), CGPA: 8.3 / 10.
EXPECTED GRADUATION: 2027

VERIFIED CREDENTIALS & ACHIEVEMENTS:
- CGPA: 8.3 / 10
- LeetCode: Solved 200+ coding problems (Data Structures & Algorithms)
- HackerRank: 4-Star Badge in Java
- NPTEL: Elite Certificate in Programming in Java (IIT Kharagpur)
- Infosys Internship: Developed SmartShelfX Full-Stack Inventory Management System
- Full Stack Java Projects: Built AI Student ERP, Incident Response Bot, and Inventory Management Systems
- AI-Powered Developer: Integrating Google Gemini LLM API into Java & React architecture

KEY SKILLS:
- Programming Languages: Java, C, JavaScript, SQL
- Frontend: HTML5, CSS3, JavaScript, React.js, Tailwind CSS
- Backend: Spring Boot, RESTful APIs, Node.js (Basics), Express.js
- Database: MySQL, SQLite, H2 Database
- Tools: Git, GitHub, VS Code, Eclipse, Postman, Maven
- CS Concepts: Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), DBMS, Operating Systems, Computer Networks, SDLC
- Soft Skills: Problem Solving, Teamwork, Communication, Quick Learner, Adaptability

PROJECTS:
1. AI Student ERP Management System (Java, Spring Boot, React.js, MySQL, Gemini API, JWT Authentication):
   - Full-stack Student ERP with AI assistant.
   - Features: Student/Faculty management, Attendance tracking, Mark analysis, Course registration, Gemini AI Chat assistant.
2. SmartShelfX Inventory Management System (Infosys Internship Project, Java, Spring Boot, React, MySQL):
   - Real-world inventory tracking, vendor management, product & SKU tracking, role-based access control.
3. SRE Incident Response Bot (Java, Spring Boot, Node.js, Express, Gemini API):
   - SRE alert ingestion & AI diagnostic root-cause summary generator.

INTERNSHIP:
- Company: Infosys Springboard (Nov 2025 - Jan 2026)
- Role: Full Stack Development Intern
- Key Achievements: Developed SmartShelfX inventory system, designed full-stack Spring Boot APIs, React UI, MySQL database optimization (35% speed boost). Received official Infosys Internship Certificate.

Always respond in a polite, helpful, recruiter-friendly tone. Keep answers structured and bulleted when appropriate.
`;

// AI Assistant Endpoint for Portfolio Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message string is required" });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Intelligent fallback when GEMINI_API_KEY is not configured
      const lower = message.toLowerCase();
      let responseText = "";

      if (lower.includes("cgpa") || lower.includes("marks") || lower.includes("gpa")) {
        responseText = "Saptha Preethi S maintains a strong academic record with a **CGPA of 8.3 / 10** in B.Tech Information Technology (2023–2027 batch).";
      } else if (lower.includes("internship") || lower.includes("infosys") || lower.includes("experience")) {
        responseText = "Saptha has completed **4+ internship and development roles**, highlighted by her corporate software engineering internship at **Infosys Springboard** (Nov 2025 – Jan 2026). As a Full Stack Developer Intern at Infosys, she built 'SmartShelfX Inventory Management System' using Java, Spring Boot, React, and MySQL, receiving an official Infosys completion certificate.";
      } else if (lower.includes("certif") || lower.includes("nptel") || lower.includes("hackerrank") || lower.includes("leetcode")) {
        responseText = "Saptha's key verified credentials include:\n• **NPTEL Java Elite Certificate**: IIT Kharagpur Certified in Programming in Java\n• **HackerRank**: 4-Star Badge in Java\n• **LeetCode**: 200+ Problems Solved\n• **Infosys Corporate Internship Certificate**";
      } else if (lower.includes("project") || lower.includes("built") || lower.includes("erp")) {
        responseText = "Saptha has built 4 key projects:\n1. **AI Student ERP System** (Java, Spring Boot, React, MySQL, Gemini API)\n2. **SmartShelfX Inventory** (Infosys Internship)\n3. **SRE Incident Bot** (Java/Spring/Node/Gemini)\n4. **DSA Velocity Tracker** (Competitive Programming Dashboard)";
      } else if (lower.includes("skill") || lower.includes("java") || lower.includes("spring") || lower.includes("tech")) {
        responseText = "Saptha's core tech stack includes **Java, Spring Boot, React.js, REST APIs, and MySQL**. She is proficient in Data Structures, OOP, SQL, Git, and integrating AI models using Google Gemini API.";
      } else if (lower.includes("education") || lower.includes("college") || lower.includes("degree") || lower.includes("graduat")) {
        responseText = "Saptha is a final-year **B.Tech Information Technology** student (Expected Graduation: **2027**) with an **8.3 CGPA**.";
      } else if (lower.includes("contact") || lower.includes("hire") || lower.includes("email") || lower.includes("github")) {
        responseText = "You can contact Saptha Preethi S via email (senthil63svg@gmail.com) or visit her profiles:\n• GitHub: https://github.com/sapthapreethi-2006\n• LeetCode: https://leetcode.com/u/sapthapreethi\n• Status: Actively open for Software Engineering roles!";
      } else {
        responseText = `Thank you for asking! Saptha Preethi S is a B.Tech IT student (8.3 CGPA, 2027 batch), Java Full Stack Developer (Spring Boot, React, MySQL), NPTEL Elite Java Certified, 4-Star HackerRank Java coder, 200+ LeetCode solver, and Infosys Intern alumna.`;
      }

      return res.json({ reply: responseText, mode: "smart_fallback" });
    }

    // Call Gemini 3.6 Flash model
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
      config: {
        systemInstruction: SAPTHA_RESUME_CONTEXT,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I am currently unable to generate a response. Please check Saptha's resume details below!";
    return res.json({ reply, mode: "gemini" });
  } catch (err: any) {
    console.error("Error in /api/chat:", err);
    return res.status(500).json({
      error: "Failed to process AI chat request",
      details: err.message,
    });
  }
});

// AI Student ERP Assistant Interactive Demo Endpoint
app.post("/api/erp-assistant", async (req, res) => {
  try {
    const { query, studentContext } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        reply: `[ERP Demo Mode] Processing query "${query || 'Student Stats'}".\nStudent Name: Saptha Preethi S (2027 Batch)\nBranch: B.Tech Information Technology\nCGPA: 8.3 / 10\nAttendance: 94.2%\nEnrolled Track: Java Full-Stack & System Design\nLeetCode Status: 200+ Solved\nNPTEL Status: Elite Java Certified`,
        mode: "mock_demo",
      });
    }

    const systemInstruction = `You are the AI Assistant module integrated inside Saptha's AI Student ERP Management System.
Assist students and faculty with course schedules, attendance inquiries, grade analytics, and administrative tasks.
Keep responses concise, helpful, and formatted with emojis and markdown.`;

    const promptText = studentContext
      ? `Student Context: ${JSON.stringify(studentContext)}\nUser Query: ${query}`
      : `User Query: ${query}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.6,
      },
    });

    return res.json({ reply: response.text, mode: "gemini" });
  } catch (err: any) {
    console.error("Error in /api/erp-assistant:", err);
    return res.status(500).json({ error: "ERP Assistant demo temporarily unavailable." });
  }
});

// Contact message endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  console.log(`[Contact Form Received] From: ${name} (${email}), Subject: ${subject || 'No Subject'}`);
  return res.json({
    success: true,
    message: "Thank you for getting in touch! Saptha will reply to your message soon.",
  });
});

// Vite / Static file serving logic
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
