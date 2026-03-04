"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);
  const projects = [
    {
      title: "School Management System",
      description:
        "Developed a full-stack School Management System supporting Admin, Teachers, Students, and Staff dashboards with role-based authentication and secure session management.",
      stack: ["React", "Node.js", "PostgreSQL"],
      features: [
        "Multi-role authentication system",
        "Student enrollment and management",
        "Attendance tracking system",
        "Exam and results management",
        "Fee management with payment tracking",
      ],
    },

    {
      title: "GreenCart – Online Grocery E-Commerce",
      description:
        "Built a full-stack grocery e-commerce platform where users can browse products, manage cart items, and place orders with a smooth checkout workflow.",
      stack: ["React", "Node.js", "PostgreSQL", "REST APIs"],
      features: [
        "User authentication and account system",
        "Dynamic product listing and filtering",
        "Shopping cart with quantity management",
        "Order placement and checkout system",
        "Responsive mobile-friendly UI",
      ],
    },

    {
      title: "Advanced Filtering E-Commerce Platform",
      description:
        "Implemented a product filtering system that allows users to dynamically filter products based on categories, price range, and ratings improving product discovery.",
      stack: ["React", "Tailwind CSS", "Node.js"],
      features: [
        "Dynamic filtering system",
        "Optimized state management",
        "Responsive UI",
      ],
    },

    {
      title: "Amazon Website Clone",
      description:
        "Created a responsive Amazon-style interface implementing navigation bar, search bar UI, product listings and responsive layout using HTML and CSS.",
      stack: ["HTML", "CSS"],
      features: [
        "Amazon-style navbar",
        "Product grid layout",
        "Responsive design",
      ],
    },

    {
      title: "Gemini AI Clone",
      description:
        "Designed an AI chat interface inspired by Google Gemini with sidebar navigation and prompt-based interaction UI.",
      stack: ["React", "CSS"],
      features: [
        "Interactive prompt input",
        "Sidebar navigation",
        "Chat interface UI",
      ],
    },

    {
      title: "Spotify Clone",
      description:
        "Built a responsive Spotify-style music player interface allowing users to browse playlists and play music with modern UI design.",
      stack: ["React", "Tailwind CSS", "JavaScript"],
      features: [
        "Music player interface",
        "Playlist browsing",
        "Responsive layout",
      ],
    },

    {
      title: "Weather App",
      description:
        "A real-time weather forecasting application that displays current weather conditions and hourly forecasts using API data.",
      stack: ["React", "Tailwind CSS"],
      features: ["Location search", "Live weather updates", "Hourly forecast"],
    },
  ];

  return (
    <div className={dark ? "dark" : ""}>
      <style jsx global>{`
        .dark .dark\\:bg-gray-900 {
          background-color: #111827;
        }
        .dark .dark\\:text-gray-200 {
          color: #e5e7eb;
        }
        .dark .dark\\:bg-gray-900\\/80 {
          background-color: rgb(17 24 39 / 0.8);
        }
        .dark .dark\\:border-gray-800 {
          border-color: #1f2937;
        }
        .dark .dark\\:text-gray-300 {
          color: #d1d5db;
        }
        .dark .dark\\:hover\\:bg-gray-700:hover {
          background-color: #374151;
        }
        .dark .dark\\:bg-indigo-900\\/40 {
          background-color: rgb(49 46 129 / 0.4);
        }
        .dark .dark\\:bg-gray-800 {
          background-color: #1f2937;
        }
        .dark .dark\\:border-gray-700 {
          border-color: #374151;
        }
        .dark .dark\\:hover\\:bg-gray-800:hover {
          background-color: #1f2937;
        }
      `}</style>
      <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen transition">
        {/* NAVBAR */}

        <nav className="fixed top-0 w-full backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
            {/* LOGO */}

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <h1 className="text-xl font-bold text-indigo-600">Ganesh</h1>

              <span className="text-xs text-gray-500">Software Engineer</span>
            </motion.div>

            {/* NAV LINKS */}

            <div className="hidden md:flex gap-8 items-center text-sm font-medium">
              <a href="#about" className="hover:text-indigo-600 transition">
                About
              </a>

              <a href="#skills" className="hover:text-indigo-600 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-indigo-600 transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-indigo-600 transition">
                Contact
              </a>

              {/* DARK MODE BUTTON */}

              <button
                onClick={() => setDark(!dark)}
                className="ml-4 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg transition"
              >
                {dark ? "☀️" : "🌙"}
              </button>
            </div>
          </div>
        </nav>

        {/* HERO */}

        <section className="min-h-screen flex items-center px-6 md:px-10 pt-28 md:pt-32 relative overflow-hidden">
          {/* subtle background gradient */}

          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-transparent to-purple-900/30 blur-3xl"></div>

          <div className="grid md:grid-cols-2 gap-16 max-w-7xl mx-auto relative z-10">
            {/* LEFT SIDE */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-indigo-500 font-semibold mb-3">
                Software Engineer • Full Stack Developer
              </p>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Building Scalable
                <span className="text-indigo-500"> SaaS Platforms </span>
                with Modern Web Technologies
              </h1>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl">
                Software Engineer with experience building enterprise
                applications including HRMS, ERP, CRM and Hotel Management
                systems. Specialized in React, Node.js, PostgreSQL and
                cloud-native deployments on Google Cloud Platform.
              </p>

              {/* EXPERIENCE STATS */}

              <div className="flex gap-10 mb-8">
                <div>
                  <p className="text-3xl font-bold text-indigo-500">1+</p>
                  <p className="text-sm text-gray-500">Years Experience</p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-indigo-500">6+</p>
                  <p className="text-sm text-gray-500">Projects Built</p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-indigo-500">4+</p>
                  <p className="text-sm text-gray-500">SaaS Applications</p>
                </div>
              </div>

              {/* BUTTONS */}

              <div className="flex gap-4">
                <a
                  href="#projects"
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
                >
                  View Projects
                </a>

                {/* <a
                  href="/resume.pdf"
                  className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  Download Resume
                </a> */}
              </div>
            </motion.div>

            {/* RIGHT SIDE CARD */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center items-center"
            >
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-10 rounded-2xl shadow-2xl w-[320px]">
                <h3 className="text-2xl font-semibold mb-4">
                  Software Engineer
                </h3>

                <p className="mb-4">
                  Full Stack Development & Cloud Engineering
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/20 px-2 py-1 rounded text-sm">
                    React
                  </span>
                  <span className="bg-white/20 px-2 py-1 rounded text-sm">
                    Node.js
                  </span>
                  <span className="bg-white/20 px-2 py-1 rounded text-sm">
                    PostgreSQL
                  </span>
                  <span className="bg-white/20 px-2 py-1 rounded text-sm">
                    Firebase
                  </span>
                  <span className="bg-white/20 px-2 py-1 rounded text-sm">
                    GCP
                  </span>
                  <span className="bg-white/20 px-2 py-1 rounded text-sm">
                    CI/CD
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        <section id="about" className="py-24">
          <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">
            {/* LEFT SIDE - TEXT */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">About Me</h2>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                I'm a Software Engineer focused on building scalable full-stack
                applications and enterprise SaaS platforms using modern web
                technologies. I specialize in developing systems with **React,
                Node.js, PostgreSQL, Firebase, and Google Cloud Platform**,
                creating reliable and maintainable applications from the ground
                up.
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                At{" "}
                <span className="text-indigo-600 font-medium">
                  VRIVI Technologies
                </span>
                , I contributed to building large-scale platforms including
                **HRMS, ERP, CRM, and Hotel Management systems**, implementing
                authentication systems, multi-tenant architectures, and cloud
                deployments.
              </p>

              {/* TECH STACK */}

              <div className="flex flex-wrap gap-3 mt-6">
                {[
                  "React",
                  "Node.js",
                  "PostgreSQL",
                  "Firebase",
                  "GCP",
                  "Tailwind",
                  "TypeScript",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* RIGHT SIDE - HIGHLIGHTS */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow text-center">
                <h3 className="text-3xl font-bold text-indigo-600">6+</h3>
                <p className="text-sm text-gray-500 mt-1">Projects Built</p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow text-center">
                <h3 className="text-3xl font-bold text-indigo-600">4+</h3>
                <p className="text-sm text-gray-500 mt-1">Enterprise Apps</p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow text-center">
                <h3 className="text-3xl font-bold text-indigo-600">1+</h3>
                <p className="text-sm text-gray-500 mt-1">Years Experience</p>
              </div>

              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow text-center">
                <h3 className="text-3xl font-bold text-indigo-600">10+</h3>
                <p className="text-sm text-gray-500 mt-1">Technologies</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}

        <section id="skills" className="py-24 bg-gray-100 dark:bg-gray-800">
          <h2 className="text-4xl font-bold text-center mb-16">
            Technical Skills
          </h2>

          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-10">
            {/* FRONTEND */}

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow"
            >
              <h3 className="text-xl font-semibold mb-6 text-indigo-600">
                Frontend
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "React",
                  "TypeScript",
                  "JavaScript",
                  "Tailwind CSS",
                  "HTML",
                  "CSS",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* BACKEND */}

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow"
            >
              <h3 className="text-xl font-semibold mb-6 text-indigo-600">
                Backend
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "Node.js",
                  "Express.js",
                  "REST APIs",
                  "Authentication",
                  "Firebase",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CLOUD & DATABASE */}

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow"
            >
              <h3 className="text-xl font-semibold mb-6 text-indigo-600">
                Cloud & Database
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "PostgreSQL",
                  "MySQL",
                  "Firebase",
                  "Google Cloud",
                  "Cloud Run",
                  "CI/CD",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section className="py-20 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>

          <div className="border-l-4 border-indigo-600 pl-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-10"
            >
              <h3 className="text-xl font-semibold text-indigo-600">
                Software Engineer
              </h3>

              <p className="text-gray-500 mb-4">
                VRIVI Technologies • Mar 2025 – Present
              </p>

              <ul className="list-disc ml-5 space-y-2 text-gray-600 dark:text-gray-300">
                <li>
                  Worked on the end-to-end development of enterprise SaaS
                  applications including HRMS, ERP, CRM, and Hotel Management
                  systems.
                </li>

                <li>
                  Contributed from the initial stages of application development
                  including frontend architecture, backend APIs, and database
                  schema design.
                </li>

                <li>
                  Implemented authentication and user management using Firebase
                  Authentication and secure session handling.
                </li>

                <li>
                  Designed and developed scalable REST APIs using Node.js and
                  integrated them with React-based frontend applications.
                </li>

                <li>
                  Deployed and managed applications on Google Cloud Platform
                  using Cloud Run, Cloud SQL, and Cloud Storage.
                </li>

                <li>
                  Implemented CI/CD pipelines using GitHub Actions for automated
                  builds, testing, and deployments.
                </li>

                <li>
                  Worked with multi-tenant architecture enabling multiple
                  organizations to access the platform securely.
                </li>

                <li>
                  Integrated multiple applications into a unified enterprise
                  dashboard with Single Sign-On (SSO) functionality.
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* PROJECTS */}

        <section id="projects" className="py-24 bg-gray-100 dark:bg-gray-800">
          <h2 className="text-4xl font-bold text-center mb-16">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                {/* PROJECT IMAGE */}

                <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg font-semibold">
                  {project.title}
                </div>

                {/* CONTENT */}

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-indigo-600 mb-3 group-hover:text-purple-500 transition">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* TECH STACK */}

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 text-xs px-2 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* FEATURES */}

                  <ul className="text-sm text-gray-500 list-disc ml-4 mb-6 space-y-1">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  {/* ACTION BUTTONS */}

                  {/* <div className="flex gap-3">
                    <a
                      href="#"
                      className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                      Live Demo
                    </a>

                    <a
                      href="#"
                      className="text-sm border border-gray-300 dark:border-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      GitHub
                    </a>
                  </div> */}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-24 bg-gray-100 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">
            {/* LEFT SIDE */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                I'm always interested in new opportunities, collaborations, and
                challenging projects. If you’re looking for a developer to build
                scalable applications or improve existing systems, feel free to
                reach out.
              </p>

              <p className="text-indigo-600 font-semibold text-lg">
                ganeshvaddepelli16@gmail.com
              </p>
            </motion.div>

            {/* RIGHT SIDE CONTACT CARDS */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col gap-4"
            >
              <a
                href="https://www.linkedin.com/in/ganesh-vaddepelli-a77b661b3/"
                target="_blank"
                className="flex items-center justify-between bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-xl transition"
              >
                <span className="font-medium">LinkedIn</span>

                <span className="text-indigo-600">Connect →</span>
              </a>

              <a
                href="https://github.com/Ganesh27-2002"
                target="_blank"
                className="flex items-center justify-between bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-xl transition"
              >
                <span className="font-medium">GitHub</span>

                <span className="text-indigo-600">View Projects →</span>
              </a>

              {/* <a
                href="/resume.pdf"
                className="flex items-center justify-between bg-indigo-600 text-white p-6 rounded-xl shadow hover:shadow-xl transition"
              >
                <span className="font-medium">Download Resume</span>

                <span>⬇</span>
              </a> */}
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
