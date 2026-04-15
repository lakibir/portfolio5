export type SocialLink = {
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
};

export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  image: string;
  categories: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
};

export type Metric = {
  label: string;
  value: string;
};

export const siteConfig = {
  name: "Portfolio",
  role: "Junior Full-Stack Developer",
  email: "lakbrmulatu@gmail.com",
  siteUrl: "https://portfolio-demo.vercel.app",
  githubUsername: "vercel",
  location: "Remote · Available worldwide",
  description:
    "Junior Full-Stack Developer and 2026 graduate in Computer Science from Wollo University, with a strong focus on designing and developing accessible, high-performance, and production-ready web applications.",
  intro:
    "Creative Web Developer",
  availability: "Open to junior product engineering roles and select freelance work.",
  cvUrl: "/resume.pdf",
  heroImage: 
  "/n.jpg",
  heroImageAlt: "Portfolio portrait",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/lakibir" },
    { label: "LinkedIn", href: "www.linkedin.com/in/lekeber-mulatu-355b94390" },
    { label: "X", href: "https://x.com/averycodes" },
    { label: "Email", href: "mailto:lakbrmulatu@gmail.com" },
  ] satisfies SocialLink[],
};

export const metrics: Metric[] = [
  { label: "Graduation year", value: "2026" },
  { label: "Hands-on projects", value: "10+" },
  { label: "Average Lighthouse", value: "95+" },
];

export const aboutHighlights = [
  "I graduated in 2026 from Wollo University with a Bachelor’s degree in Computer Science, building a strong foundation in Software Engineering principles and practices..",
  "Built practical full-stack projects using Next.js, React, javaScript, and Node.js.",
  "Focused on clean code, performance optimization, accessibility, and user-centered interfaces.",
];

export const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "GraphQL",
  "Vercel",
  "Docker",
  "AWS",
];

export const skills: Skill[] = [
  { name: "Next.js", level: 96, category: "Frontend" },
  { name: "React", level: 95, category: "Frontend" },
  { name: "JavaScript", level: 94, category: "Frontend" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "Node.js", level: 91, category: "Backend" },
  { name: "PostgreSQL", level: 88, category: "Backend" },
  { name: "GraphQL", level: 86, category: "Backend" },
  { name: "Docker", level: 84, category: "Platform" },
  { name: "AWS", level: 82, category: "Platform" },
  { name: "Figma", level: 79, category: "Design" },
  { name: "Framer Motion", level: 90, category: "Design" },
  { name: "Three.js", level: 76, category: "Design" },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Software Engineering Intern",
    company: "Medde Welabu Computing College",
    period: "2025 June 1 — 2025 August 30",
    location: "On-site",
    summary:
      "Developed and maintained web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js) in academic projects.",
    achievements: [
      "Built responsive user interfaces with HTML, CSS, JavaScript, and React.js.",
      "Assisted in developing RESTful APIs and backend services using Node.js and Express.js.",
      "Utilized MySQL and MongoDB for efficient data storage and management.",
      "Collaborated in team-based projects to implement login systems and CRUD functionality.",
    ],
  },
  {
    role: "Technology Club Participant",
    company: "Wollo University",
    period: "2025",
    location: "Campus",
    summary:
      "Participated in the university techno club through collaborative learning, project activities, and technical events.",
    achievements: [
      "Worked with peers on small technical projects and coding practice sessions.",
      "Attended club workshops focused on software tools and modern web development.",
      "Improved communication, teamwork, and presentation skills in technical discussions.",
    ],
  },
  
];

export const projects: PortfolioProject[] = [
  {
    id: "signalboard",
    title: "blog cms",
    description:
      "A Blog CMS built with the MERN stack is a full-stack web application that allows users to create, manage, and publish blog content through a modern and dynamic interface.",
    image: "/projects/1.jpeg",
    categories: ["cms", "Analytics"],
    stack: ["mongodb", "node js", "react", "express",],
    githubUrl: "https://github.com/lakibir/mern_blog_website_cms.git",
    liveUrl: "https://mern-blog-website-cms.onrender.com/",
    featured: true,
  },
  {
    id: "atelier-commerce",
    title: "student management system",
    description:
      "A web-based application developed to efficiently manage student records, attendance, academic performance, and course information within a centralized system. It streamlines administrative processes, enhances data accuracy, and provides secure, role-based access for administrators, instructors, and students.",
    image: "/projects/project-commerce.png",
    categories: ["Educational Management System", "Brand"],
    stack: ["php", "Stripe", "MySQL", "blade", "Tailwind CSS"],
    githubUrl: "https://github.com/lakibir/student-management.git",
    liveUrl: "https://vercel.com/templates/next.js/nextjs-commerc",
    featured: true,
  },
  {
    id: "pulse-hiringe",
    title: "portfolio website",
    description:
      "A modern portfolio website built with Next.js and Tailwind CSS, showcasing my work and skills as a web developer.",
    image: "/projects/12.png",
    categories: ["portfolio", "Workflow"],
    stack: ["next.js", "tailwind css"],
    githubUrl: "https://github.com/lakibir/nextjs-portfoliomain.git",
    liveUrl: "https://nextjsportfolio-main.vercel.app/",
    featured: false,
  },
  {
    id: "pulse-hiring",
    title: "hotel management system",
    description:
      "hotel management system is a web-based application designed to streamline and automate various aspects of hotel operations, including room reservations, guest management, billing, and reporting. It provides an efficient and user-friendly interface for hotel staff to manage bookings, track occupancy, and enhance the overall guest experience.",
    image: "/projects/11.png",
    categories: ["Hotel Management", "Workflow"],
    stack: ["html", "php", "css", "mysql"],
    githubUrl: "https://github.com/lakibir/hotel-management.git",
    liveUrl: "hotel-management-iota-five.vercel.ap",
    featured: false,
  },
  {
    id: "pulse-hirng",
    title: "object detection",
    description:
      "A computer vision project focused on detecting and identifying objects within images or video streams.",
    image: "/projects/13.png",
    categories: ["Computer Vision", "Machine Learning"],
    stack: ["python", "opencv", "tensorflow"],
    githubUrl: "https://github.com/lakibir/object-detection.git",
    liveUrl: "object-detection.vercel.app",
    featured: false,
  },
  {
    id: "pulse-hirg",
    title: "inventory management system",
    description:
      "An Object-Oriented Programming (OOP)-based web application designed to streamline and automate various aspects of inventory management by modeling the system into reusable objects such as Product, Order, Inventory, and User. It supports stock tracking, order processing, and reporting through well-structured classes and objects, ensuring better modularity and maintainability. The system provides an efficient and user-friendly interface for warehouse staff to manage inventory levels, monitor sales, and improve overall operational efficiency through encapsulated business logic, inheritance, and polymorphism.",
    image: "/projects/5.png",
    categories: ["Inventory Management", "Workflow"],
    stack: ["oop"],
    githubUrl: "https://github.com/lakibir/Inventorymanagementsystem.git",
    liveUrl: "inventory-management-system.vercel.app",
    featured: false,
  },
];

export const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const projectFilters = ["All", "SaaS", "Analytics", "E-commerce", "Brand", "HR Tech", "Workflow"];
