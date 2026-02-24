import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

app.use(cors());
app.use(express.json());

let projects: any[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description:
      "A full-featured online shopping platform with cart, checkout, and payment integration.",
    fullDescription:
      "A comprehensive e-commerce solution built with the MERN stack. Features include user authentication, product browsing, shopping cart, secure checkout with Stripe integration, order management, and an admin dashboard for inventory management.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux",
      "Tailwind CSS",
      "Stripe",
    ],
    features: [
      "User authentication with JWT",
      "Product catalog with search and filters",
      "Shopping cart with persistent state",
      "Secure payment processing",
      "Order tracking system",
      "Admin dashboard for product management",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/ecommerce",
    imageUrl: "/projects/ecommerce.jpg",
    featured: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates.",
    fullDescription:
      "A productivity application that helps teams manage projects and tasks efficiently. Features real-time collaboration, drag-and-drop task organization, and comprehensive reporting tools.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Socket.io",
      "Tailwind CSS",
    ],
    features: [
      "Real-time collaboration",
      "Drag-and-drop task management",
      "Team workspaces",
      "Progress tracking and analytics",
      "File attachments",
      "Notification system",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/taskmanager",
    imageUrl: "/projects/taskmanager.jpg",
    featured: true,
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media management.",
    fullDescription:
      "A powerful analytics tool that aggregates data from multiple social media platforms. Provides insights into engagement, follower growth, and content performance.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Chart.js",
      "Facebook Graph API",
      "Twitter API",
    ],
    features: [
      "Multi-platform analytics",
      "Engagement metrics visualization",
      "Scheduled posting",
      "Competitor analysis",
      "Custom reports",
      "Export to PDF/CSV",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/socialdashboard",
    imageUrl: "/projects/social.jpg",
    featured: true,
    createdAt: "2024-03-10",
  },
];

let contacts: any[] = [];

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
    req.user = user;
    next();
  });
};

app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== ADMIN_EMAIL) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isValidPassword = password === ADMIN_PASSWORD;
    if (!isValidPassword) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "24h" });

    res.json({ success: true, token, message: "Login successful" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.get("/api/projects", (req, res) => {
  const featured = req.query.featured;
  let filteredProjects = projects;

  if (featured === "true") {
    filteredProjects = projects.filter((p) => p.featured);
  }

  res.json({ success: true, data: filteredProjects });
});

app.get("/api/projects/:id", (req, res) => {
  const project = projects.find((p) => p.id === req.params.id);

  if (!project) {
    return res
      .status(404)
      .json({ success: false, message: "Project not found" });
  }

  res.json({ success: true, data: project });
});

app.post("/api/projects", authenticateToken, (req, res) => {
  const newProject = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
  };

  projects.push(newProject);
  res.status(201).json({ success: true, data: newProject });
});

app.put("/api/projects/:id", authenticateToken, (req, res) => {
  const index = projects.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Project not found" });
  }

  projects[index] = { ...projects[index], ...req.body };
  res.json({ success: true, data: projects[index] });
});

app.delete("/api/projects/:id", authenticateToken, (req, res) => {
  const index = projects.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Project not found" });
  }

  projects.splice(index, 1);
  res.json({ success: true, message: "Project deleted successfully" });
});

app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid email address" });
  }

  const newContact = {
    id: Date.now().toString(),
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
  };

  contacts.push(newContact);

  console.log("New contact form submission:", newContact);

  res.json({ success: true, message: "Message sent successfully!" });
});

app.get("/api/contacts", authenticateToken, (req, res) => {
  res.json({ success: true, data: contacts });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
