import { Project, SkillCategory } from "@/types";

export const sampleProjects: Project[] = [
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
  {
    id: "4",
    title: "Restaurant Reservation System",
    description: "Table booking and management system for restaurants.",
    fullDescription:
      "An intuitive reservation system that helps restaurants manage table bookings, walk-ins, and customer preferences. Includes a customer-facing booking widget and admin management panel.",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Twilio",
    ],
    features: [
      "Online table reservations",
      "Table layout visualization",
      "SMS confirmations",
      "Waitlist management",
      "Customer preference tracking",
      "Analytics dashboard",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/restaurant-reservation",
    imageUrl: "/projects/restaurant.jpg",
    featured: false,
    createdAt: "2024-04-05",
  },
  {
    id: "5",
    title: "Blog Platform",
    description: "Content management system for bloggers and content creators.",
    fullDescription:
      "A modern blogging platform with rich text editing, SEO optimization, and social sharing capabilities. Features include markdown support, image optimization, and newsletter integration.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Prisma",
      "Tailwind CSS",
      "NextAuth",
    ],
    features: [
      "Rich text editor with markdown",
      "SEO optimization tools",
      "Social media sharing",
      "Newsletter integration",
      "Comment system",
      "Analytics",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/blog-platform",
    imageUrl: "/projects/blog.jpg",
    featured: false,
    createdAt: "2024-05-15",
  },
  {
    id: "6",
    title: "Real Estate Marketplace",
    description: "Property listing and search platform for buyers and sellers.",
    fullDescription:
      "A comprehensive real estate marketplace connecting property buyers, sellers, and agents. Features include advanced property search, virtual tours, and agent profiles.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Google Maps API",
      "Cloudinary",
      "Socket.io",
    ],
    features: [
      "Advanced property search",
      "Virtual tour integration",
      "Agent profiles and ratings",
      "Favorites and comparisons",
      "Mortgage calculator",
      "Chat with agents",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/realestate",
    imageUrl: "/projects/realestate.jpg",
    featured: false,
    createdAt: "2024-06-20",
  },
];

export const skillsData: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Tailwind CSS", level: 95 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Redux / Context API", level: 88 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "RESTful APIs", level: 92 },
      { name: "Authentication (JWT)", level: 85 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    name: "Database",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "Supabase", level: 88 },
      { name: "Redis", level: 75 },
      { name: "Mongoose ODM", level: 88 },
    ],
  },
  {
    name: "Tools & Others",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Docker", level: 75 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 80 },
      { name: "AWS Basics", level: 70 },
    ],
  },
];

export const personalInfo = {
  name: "Ahmed Ali",
  title: "MERN Stack Developer",
  tagline: "Building modern, scalable web applications with clean code",
  bio: `I'm a passionate MERN Stack Developer with expertise in building full-stack web applications. 
  I specialize in creating responsive, user-friendly interfaces and robust backend systems.
  
  With a strong foundation in JavaScript and modern frameworks, I transform ideas into 
  elegant digital solutions. I believe in writing clean, maintainable code and delivering 
  exceptional user experiences.`,
  email: "aahmedali4123@gmail.com",
  github: "https://github.com/ahmedali41",
  linkedin: "https://www.linkedin.com/in/ahmed-ali-0878962aa/",
  mailTo: "aahmedali4123@gmail.com",
  location: "Lahore, Pakistan",
  availability: "Open to work",
};

export const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];
