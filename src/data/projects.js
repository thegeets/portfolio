/**
 * Featured Projects Data Configuration
 * Exactly 5 real, live deployed projects by Geeta Poudel.
 * Zero duplicate Phewa Glow entries, zero invented projects.
 */

import phewaGlowImg from "../assets/projects/phewa-glow.png";
import smartCollegeComplaintImg from "../assets/projects/smart-college-complaint.png";
import citizenIssuePortalImg from "../assets/projects/citizen-issue-portal.png";
import portfolioSiteImg from "../assets/projects/portfolio-site.png";
import weatherAppImg from "../assets/projects/weather-app.png";

export const projectsData = [
  {
    id: "phewa-glow",
    number: "01",
    tier: "featured",
    title: "Phewa Glow",
    category: "Full-Stack E-Commerce Platform",
    domain: "phewa-glow.vercel.app",
    tagline:
      "A modern beauty and skincare e-commerce experience built end-to-end with the MERN stack.",
    description:
      "A full-stack beauty and skincare e-commerce platform featuring product browsing, shopping functionality, user authentication, order management, and an admin dashboard.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs"],
    highlights: [
      "Product catalog browsing, search, and category discovery",
      "Shopping cart functionality and structured order management",
      "User authentication with protected account flows",
      "Dedicated admin dashboard for catalog and order control"
    ],
    liveUrl: "https://phewa-glow.vercel.app/",
    githubUrl: "https://github.com/thegeets/phewa-glow",
    image: phewaGlowImg,
    imageAlt: "Phewa Glow live website preview showing the skincare storefront hero and featured products"
  },
  {
    id: "smart-college-complaint-system",
    number: "02",
    tier: "featured",
    title: "Smart College Complaint System",
    category: "Student & Admin Management Platform",
    domain: "smart-college-complaint-system-mu.vercel.app",
    tagline:
      "An organized digital campus grievance desk for submitting, tracking, and resolving student complaints.",
    description:
      "A college complaint management platform where students can submit complaints, track complaint status, and interact with an organized complaint management system. Includes student and admin dashboards.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs"],
    highlights: [
      "Student complaint submission with structured categorization",
      "4-stage live status tracking from submission to resolution",
      "Separate student and admin management dashboards",
      "RESTful backend APIs backed by MongoDB data models"
    ],
    liveUrl: "https://smart-college-complaint-system-mu.vercel.app/",
    githubUrl: "https://github.com/thegeets/smart-college-complaint-system-",
    image: smartCollegeComplaintImg,
    imageAlt: "Smart College Complaint System live website preview showing the Soch College of IT student service portal and tracking timeline"
  },
  {
    id: "citizen-issue-reporting-portal",
    number: "03",
    tier: "featured",
    title: "Citizen Issue Reporting Portal",
    category: "Municipal Grievance & Issue Tracking Platform",
    domain: "client-geets.vercel.app",
    tagline:
      "A civic issue reporting platform connecting residents and municipal teams for transparent resolution.",
    description:
      "A full-stack municipal platform where citizens can report issues, track submitted complaints, and administrators can manage and update issue reports.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Citizen issue submission with status tracking",
      "Admin dashboard for reviewing and resolving reports",
      "RESTful API endpoints with MongoDB persistence"
    ],
    liveUrl: "https://client-geets.vercel.app/",
    githubUrl: "https://github.com/thegeets/Citizen-Issue-Reporting-Portal",
    image: citizenIssuePortalImg,
    imageAlt: "Citizen Issue Reporting Portal live website preview showing the municipal civic issue reporting hero and tracking highlights"
  },
  {
    id: "portfolio",
    number: "04",
    tier: "grid",
    title: "Developer Portfolio",
    category: "Personal Brand & Web Experience",
    domain: "thegeets.github.io/portfolio",
    description:
      "Personal developer portfolio web application built with React, Vite, and Framer Motion to showcase full-stack projects, skills, certifications, and academic background.",
    technologies: ["React", "JavaScript", "Vite", "Framer Motion", "CSS3"],
    liveUrl: "https://thegeets.github.io/portfolio/",
    githubUrl: "https://github.com/thegeets/portfolio",
    image: portfolioSiteImg,
    imageAlt: "Geeta Poudel developer portfolio live website preview"
  },
  {
    id: "weather-app",
    number: "05",
    tier: "grid",
    title: "Weather App",
    category: "Interactive API Web App",
    domain: "thegeets.github.io/weather-app",
    description:
      "A clean, real-time weather lookup web app supporting city search and displaying live temperature, sky conditions, humidity, wind speed, and feels-like metrics.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Weather API"],
    liveUrl: "https://thegeets.github.io/weather-app/",
    githubUrl: "https://github.com/thegeets/weather-app",
    image: weatherAppImg,
    imageAlt: "Weather App live preview showing real-time Pokhara weather conditions"
  }
];
