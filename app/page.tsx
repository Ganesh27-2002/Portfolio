"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);
  const [showMobileShopModal, setShowMobileShopModal] = useState(false);
  const [modalTab, setModalTab] = useState<"arch" | "tests" | "schema" | "api" | "cicd">("arch");

  // Lock body scroll and handle Escape key when modal is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowMobileShopModal(false);
    };

    if (showMobileShopModal) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showMobileShopModal]);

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

        <section id="projects" className="py-24 bg-gray-100 dark:bg-gray-800 transition">
          <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
            <span className="inline-block bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 font-semibold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              Portfolio Portfolio Spotlight
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Featured Work & Projects
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-base">
              Enterprise-grade web systems, full-stack commerce platforms, and production CI/CD architectures.
            </p>
          </div>

          {/* TOP-TIER FLAGSHIP SHOWCASE: MOBILE SHOP */}
          <div className="max-w-7xl mx-auto px-6 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-3xl bg-white dark:bg-gray-900 border border-indigo-200 dark:border-indigo-900/60 shadow-2xl transition hover:shadow-indigo-500/10"
            >
              {/* Subtle ambient gradient aura */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-transparent rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-gradient-to-tr from-purple-500/15 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

              {/* CARD HEADER BANNER */}
              <div className="relative z-10 px-8 py-6 border-b border-gray-100 dark:border-gray-800/80 bg-gradient-to-r from-indigo-50/70 via-white to-purple-50/70 dark:from-indigo-950/30 dark:via-gray-900 dark:to-purple-950/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                    Flagship Project
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-100/80 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/50">
                    Full-Stack Web Development / DevOps &amp; CI/CD
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>100% Automated Test Pass Rate</span>
                </div>
              </div>

              {/* CARD MAIN BODY */}
              <div className="relative z-10 p-8 md:p-12">
                <div className="grid lg:grid-cols-12 gap-10">
                  {/* LEFT COLUMN: TITLE, TAGLINE, METRICS, CTAS */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
                        Mobile Shop{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          — Full-Stack Smartphone E-Commerce Platform
                        </span>
                      </h3>

                      <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6 font-normal">
                        Production-grade smartphone e-commerce platform with RBAC, state-machine order lifecycle tracking, atomic inventory transactions, and a 317-test automated Playwright suite with GitHub Actions CI/CD.
                      </p>

                      {/* 4 PROMINENT METRIC & ACHIEVEMENT BADGES */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100/40 dark:from-indigo-950/40 dark:to-gray-800/60 border border-indigo-200/60 dark:border-indigo-800/50">
                          <span className="text-2xl p-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm">🧪</span>
                          <div>
                            <div className="font-bold text-sm text-gray-900 dark:text-white">
                              317 Automated Playwright Tests
                            </div>
                            <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                              100% Pass Rate (33 Spec Suites)
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100/40 dark:from-purple-950/40 dark:to-gray-800/60 border border-purple-200/60 dark:border-purple-800/50">
                          <span className="text-2xl p-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm">🚀</span>
                          <div>
                            <div className="font-bold text-sm text-gray-900 dark:text-white">
                              GitHub Actions CI/CD Pipeline
                            </div>
                            <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                              PostgreSQL 16 Service Container
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/40 dark:from-blue-950/40 dark:to-gray-800/60 border border-blue-200/60 dark:border-blue-800/50">
                          <span className="text-2xl p-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm">🛡️</span>
                          <div>
                            <div className="font-bold text-sm text-gray-900 dark:text-white">
                              Role-Based Access Control (RBAC)
                            </div>
                            <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                              Customer Storefront + Admin Portal
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100/40 dark:from-amber-950/40 dark:to-gray-800/60 border border-amber-200/60 dark:border-amber-800/50">
                          <span className="text-2xl p-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm">⚡</span>
                          <div>
                            <div className="font-bold text-sm text-gray-900 dark:text-white">
                              Atomic Inventory Engine
                            </div>
                            <div className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                              Sequelize Managed Transactions
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        onClick={() => setShowMobileShopModal(true)}
                        className="cursor-pointer inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-indigo-500/25 transition transform hover:-translate-y-0.5"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                        View Architecture &amp; Test Suite
                      </button>

                      <a
                        href="https://github.com/Ganesh27-2002/mobile-shop"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-gray-900 dark:bg-gray-800 hover:bg-gray-800 dark:hover:bg-gray-700 text-white font-semibold text-sm px-5 py-3 rounded-xl border border-gray-700/60 shadow-md transition transform hover:-translate-y-0.5"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                        Source Code
                      </a>

                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowMobileShopModal(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition px-2 py-2"
                      >
                        <span>Interactive Deep-Dive</span>
                        <span>→</span>
                      </a>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: TECH STACK & ARCHITECTURAL HIGHLIGHTS */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                    {/* TECH STACK SECTION */}
                    <div className="bg-gray-50 dark:bg-gray-800/60 rounded-2xl p-6 border border-gray-200/70 dark:border-gray-700/60">
                      <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                        Engineered Tech Stack
                      </div>

                      <div className="space-y-3.5 text-xs">
                        <div>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">Frontend: </span>
                          <span className="text-gray-600 dark:text-gray-400">
                            React 19, TypeScript, Vite, React Router 7, Vanilla CSS Design System
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">Backend: </span>
                          <span className="text-gray-600 dark:text-gray-400">
                            Node.js, Express, TypeScript, Sequelize ORM, PostgreSQL 16, Winston Logger, Zod
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">Auth &amp; Security: </span>
                          <span className="text-gray-600 dark:text-gray-400">
                            JWT Bearer Tokens, bcryptjs hashing, RBAC Middleware
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">Testing &amp; DevOps: </span>
                          <span className="text-gray-600 dark:text-gray-400">
                            Playwright (E2E &amp; REST API), GitHub Actions, Docker PG16 Services
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ARCHITECTURAL HIGHLIGHTS PREVIEW */}
                    <div className="bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 dark:from-gray-800/90 dark:to-gray-900/90 rounded-2xl p-6 border border-indigo-100 dark:border-gray-700/70 shadow-sm">
                      <div className="flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        <span>Architectural Highlights</span>
                        <span className="text-gray-400 font-normal">5 Core Pillars</span>
                      </div>

                      <ul className="space-y-2.5 text-xs text-gray-600 dark:text-gray-300">
                        <li className="flex items-start gap-2">
                          <span className="text-indigo-500 font-bold">1.</span>
                          <span><strong className="text-gray-800 dark:text-gray-200">Decoupled Architecture:</strong> Storefront (<code className="bg-indigo-100/70 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-1 py-0.5 rounded">/</code>) and full-bleed Operations Portal (<code className="bg-indigo-100/70 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-1 py-0.5 rounded">/admin</code>).</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-indigo-500 font-bold">2.</span>
                          <span><strong className="text-gray-800 dark:text-gray-200">Deterministic Lifecycle:</strong> 5-stage order state machine with rollback on cancellation.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-indigo-500 font-bold">3.</span>
                          <span><strong className="text-gray-800 dark:text-gray-200">Multi-Step Checkout:</strong> Address selection, COD/card simulation, immutable snapshots.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-indigo-500 font-bold">4.</span>
                          <span><strong className="text-gray-800 dark:text-gray-200">Administrative Back-Office:</strong> Live KPI analytics, inventory replenishments, order tracking.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-indigo-500 font-bold">5.</span>
                          <span><strong className="text-gray-800 dark:text-gray-200">Robust CI/CD:</strong> Ephemeral PostgreSQL 16 container, migrations, seeders, Playwright runner.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* OTHER PROJECTS SUB-HEADER */}
          <div className="flex items-center gap-4 max-w-7xl mx-auto px-6 mb-12">
            <div className="h-px bg-gray-300 dark:bg-gray-700 flex-1"></div>
            <h3 className="text-sm md:text-base font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-center">
              Other Notable Projects
            </h3>
            <div className="h-px bg-gray-300 dark:bg-gray-700 flex-1"></div>
          </div>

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

        {/* INTERACTIVE DETAIL MODAL FOR MOBILE SHOP */}
        <AnimatePresence>
          {showMobileShopModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto"
              onClick={() => setShowMobileShopModal(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden my-auto"
              >
                {/* MODAL HEADER */}
                <div className="px-6 sm:px-8 py-5 border-b border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/90 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-2 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600">📱</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          Mobile Shop Deep-Dive &amp; Architecture
                        </h3>
                        <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                          317 / 317 Passing
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Production-grade full-stack smartphone e-commerce platform specifications &amp; test suite.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowMobileShopModal(false)}
                    className="p-2 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
                    aria-label="Close modal"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* MODAL NAVIGATION TABS */}
                <div className="px-6 sm:px-8 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-x-auto">
                  <div className="flex gap-2 py-3 min-w-max">
                    {[
                      { id: "arch", label: "🏛️ System Architecture", sub: "Data Flow & State Machine" },
                      { id: "tests", label: "🧪 Test Suite (317 Tests)", sub: "100% Pass Coverage" },
                      { id: "schema", label: "🗄️ Database Schema", sub: "10 PostgreSQL Tables" },
                      { id: "api", label: "⚡ API Endpoints", sub: "REST Route Directory" },
                      { id: "cicd", label: "🚀 CI/CD Pipeline", sub: "GitHub Actions & PG16" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setModalTab(tab.id as any)}
                        className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-medium transition flex flex-col items-start ${
                          modalTab === tab.id
                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                            : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                      >
                        <span className="font-semibold">{tab.label}</span>
                        <span className={`text-[10px] ${modalTab === tab.id ? "text-indigo-200" : "text-gray-400"}`}>
                          {tab.sub}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* MODAL BODY (SCROLLABLE) */}
                <div className="p-6 sm:p-8 overflow-y-auto max-h-[calc(90vh-190px)] space-y-6">
                  {/* TAB 1: ARCHITECTURE */}
                  {modalTab === "arch" && (
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40">
                          <h4 className="font-bold text-base text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-2">
                            <span>🛍️</span> Customer Storefront (Public &amp; Auth)
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                            High-converting smartphone catalog built with React 19 and Vite. Features client-side state management, search, dynamic price/brand filtering, multi-address book selector, and responsive cart checkout.
                          </p>
                          <div className="text-xs font-mono bg-white dark:bg-gray-800 p-2.5 rounded-lg border border-indigo-200/50 dark:border-gray-700 text-indigo-950 dark:text-indigo-200">
                            Routes: / (Home), /products, /cart, /checkout, /orders/:id/tracking, /profile, /addresses
                          </div>
                        </div>

                        <div className="p-5 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40">
                          <h4 className="font-bold text-base text-purple-700 dark:text-purple-300 mb-2 flex items-center gap-2">
                            <span>🛡️</span> Administrative Operations Portal
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                            Full-bleed administrative management portal protected by dual-layer JWT + RBAC middleware (<code className="text-[11px] font-bold">role === 'ADMIN'</code>). Provides live revenue KPIs, stock replenishment dialogs, and order status transitions.
                          </p>
                          <div className="text-xs font-mono bg-white dark:bg-gray-800 p-2.5 rounded-lg border border-purple-200/50 dark:border-gray-700 text-purple-950 dark:text-purple-200">
                            Routes: /admin/dashboard, /admin/products, /admin/orders, /admin/inventory, /admin/customers
                          </div>
                        </div>
                      </div>

                      {/* ORDER STATE MACHINE DIAGRAM */}
                      <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                        <h4 className="font-bold text-sm text-gray-900 dark:text-white uppercase tracking-wider mb-4 flex items-center justify-between">
                          <span>Deterministic Order Lifecycle State Machine</span>
                          <span className="text-xs normal-case text-emerald-600 dark:text-emerald-400 font-semibold">
                            Strict Finite State Transition Enforcement
                          </span>
                        </h4>

                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                          <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-indigo-300 dark:border-indigo-800 shadow-sm">
                            <span className="font-bold text-indigo-600 block">1. PLACED</span>
                            <span className="text-[10px] text-gray-500">Atomic Stock Decrement</span>
                          </div>
                          <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-indigo-300 dark:border-indigo-800 shadow-sm">
                            <span className="font-bold text-indigo-600 block">2. CONFIRMED</span>
                            <span className="text-[10px] text-gray-500">Admin/System Verified</span>
                          </div>
                          <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-indigo-300 dark:border-indigo-800 shadow-sm">
                            <span className="font-bold text-indigo-600 block">3. PROCESSING</span>
                            <span className="text-[10px] text-gray-500">Warehouse Fulfillment</span>
                          </div>
                          <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-indigo-300 dark:border-indigo-800 shadow-sm">
                            <span className="font-bold text-indigo-600 block">4. SHIPPED</span>
                            <span className="text-[10px] text-gray-500">Carrier In-Transit</span>
                          </div>
                          <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-emerald-400 dark:border-emerald-700 shadow-sm">
                            <span className="font-bold text-emerald-600 block">5. DELIVERED</span>
                            <span className="text-[10px] text-gray-500">Order Completed</span>
                          </div>
                        </div>

                        <div className="mt-4 p-3 bg-red-50/70 dark:bg-red-950/30 rounded-xl border border-red-200 dark:border-red-900/50 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-red-600">Branching Status: CANCELLED</span>
                            <span className="text-gray-600 dark:text-gray-300 text-[11px]">
                              Allowed only prior to SHIPPED. Automatically triggers atomic rollback restoring product stock inside a managed transaction.
                            </span>
                          </div>
                          <span className="text-[10px] bg-red-100 dark:bg-red-900/60 text-red-700 dark:text-red-300 px-2 py-0.5 rounded font-mono">
                            ROLLBACK ON CANCELLATION
                          </span>
                        </div>
                      </div>

                      {/* ATOMIC INVENTORY & DATA INTEGRITY */}
                      <div className="p-5 rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
                        <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-2">
                          ⚡ Atomic Inventory Engine &amp; Sequelize Transaction Safety
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                          Checkout orders and cancellations execute inside ACID-compliant Sequelize managed transactions (<code className="font-mono text-indigo-600 dark:text-indigo-400">sequelize.transaction()</code>). If stock validation fails or a card payment is rejected, the entire transaction is rolled back, preventing phantom stock counts or orphaned order records.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: TEST SUITE (317 TESTS) */}
                  {modalTab === "tests" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/50 text-center">
                          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">317</div>
                          <div className="text-xs font-semibold text-gray-600 dark:text-gray-300">Total Automated Tests</div>
                        </div>
                        <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/50 text-center">
                          <div className="text-2xl font-black text-purple-600 dark:text-purple-400">33</div>
                          <div className="text-xs font-semibold text-gray-600 dark:text-gray-300">Spec Test Files</div>
                        </div>
                        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 text-center">
                          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">100%</div>
                          <div className="text-xs font-semibold text-gray-600 dark:text-gray-300">Pass Rate</div>
                        </div>
                        <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 text-center">
                          <div className="text-2xl font-black text-blue-600 dark:text-blue-400">0</div>
                          <div className="text-xs font-semibold text-gray-600 dark:text-gray-300">Flaky Tests</div>
                        </div>
                      </div>

                      {/* TEST BREAKDOWN TABLE */}
                      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold border-b border-gray-200 dark:border-gray-700">
                            <tr>
                              <th className="p-3">Test Category</th>
                              <th className="p-3">Spec Files</th>
                              <th className="p-3">Tests</th>
                              <th className="p-3">Coverage Scope</th>
                              <th className="p-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200 dark:divide-gray-800 text-gray-600 dark:text-gray-300">
                            <tr>
                              <td className="p-3 font-semibold text-indigo-600 dark:text-indigo-400">Smoke Tests</td>
                              <td className="p-3 font-mono">tests/smoke.spec.ts</td>
                              <td className="p-3 font-bold">3</td>
                              <td className="p-3">App launch, viewport rendering, and /api/health validation</td>
                              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px]">PASS</span></td>
                            </tr>
                            <tr>
                              <td className="p-3 font-semibold text-indigo-600 dark:text-indigo-400">REST API Integration</td>
                              <td className="p-3 font-mono">tests/api/*.spec.ts (13 files)</td>
                              <td className="p-3 font-bold">165</td>
                              <td className="p-3">Auth, Products, Cart, Addresses, Orders, Tracking, Admin APIs</td>
                              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px]">PASS</span></td>
                            </tr>
                            <tr>
                              <td className="p-3 font-semibold text-indigo-600 dark:text-indigo-400">Auth &amp; Session UI</td>
                              <td className="p-3 font-mono">tests/auth/*.spec.ts (4 files)</td>
                              <td className="p-3 font-bold">18</td>
                              <td className="p-3">Sign in, Sign up, validation errors, token expiration, redirects</td>
                              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px]">PASS</span></td>
                            </tr>
                            <tr>
                              <td className="p-3 font-semibold text-indigo-600 dark:text-indigo-400">Storefront &amp; Checkout</td>
                              <td className="p-3 font-mono">tests/products, cart, checkout</td>
                              <td className="p-3 font-bold">54</td>
                              <td className="p-3">Search filters, cart persistence, multi-address selector, card payments</td>
                              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px]">PASS</span></td>
                            </tr>
                            <tr>
                              <td className="p-3 font-semibold text-indigo-600 dark:text-indigo-400">Order Tracking UI</td>
                              <td className="p-3 font-mono">tests/orders/*.spec.ts (2 files)</td>
                              <td className="p-3 font-bold">9</td>
                              <td className="p-3">Real-time status stepper milestones and safe cancellation dialogs</td>
                              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px]">PASS</span></td>
                            </tr>
                            <tr>
                              <td className="p-3 font-semibold text-indigo-600 dark:text-indigo-400">Admin Operations UI</td>
                              <td className="p-3 font-mono">tests/admin/*.spec.ts (9 files)</td>
                              <td className="p-3 font-bold">68</td>
                              <td className="p-3">Security guards, product CRUD, inventory replenish, order advancements</td>
                              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px]">PASS</span></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* CLI COMMANDS */}
                      <div className="p-4 rounded-xl bg-gray-900 text-gray-200 text-xs font-mono">
                        <div className="text-gray-400 mb-2"># Playwright Test Execution Commands</div>
                        <div className="text-emerald-400">npm test <span className="text-gray-500"># Run all 317 tests in headless mode</span></div>
                        <div className="text-emerald-400">npm run test:headed <span className="text-gray-500"># Run with interactive browser UI</span></div>
                        <div className="text-emerald-400">npm run test:report <span className="text-gray-500"># Inspect Playwright HTML test report</span></div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: DATABASE SCHEMA */}
                  {modalTab === "schema" && (
                    <div className="space-y-6">
                      <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-xs text-gray-600 dark:text-gray-300">
                        <strong className="text-indigo-600 dark:text-indigo-400">PostgreSQL 16 Schema Architecture:</strong> Structured across 10 sequential database migrations with strict foreign key referential integrity, UUID primary keys, and timestamp auditing.
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          { name: "users", desc: "Customer and admin credentials, password hashes (bcrypt), role enum (CUSTOMER, ADMIN)." },
                          { name: "categories", desc: "Smartphone brands & categories (Flagship, Mid-Range, Budget, Foldable) with unique slug indexes." },
                          { name: "products", desc: "Smartphone SKU, title, brand, price (DECIMAL), stock_quantity, specs JSON, and image URLs." },
                          { name: "carts", desc: "Persistent shopping sessions uniquely mapped to registered user accounts." },
                          { name: "cart_items", desc: "Cart item entries with product foreign keys, quantity, and timestamp constraints." },
                          { name: "addresses", desc: "Saved delivery addresses with recipient name, phone, street, city, postal code, and is_default flags." },
                          { name: "orders", desc: "Order headers with total amount, order status, address snapshots, and user references." },
                          { name: "order_items", desc: "Immutable item line receipts capturing snapshot price, product title, and purchased quantity." },
                          { name: "payments", desc: "Payment transaction logs: payment_method (COD, CARD), payment_status, and transaction references." },
                          { name: "add_order_lifecycle_fields", desc: "Milestone timeline tracking timestamps: confirmed_at, processing_at, shipped_at, delivered_at, cancelled_at." },
                        ].map((table, i) => (
                          <div key={table.name} className="p-3.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                                0{i+1}. {table.name}
                              </span>
                              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                                Table
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{table.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: API DIRECTORY */}
                  {modalTab === "api" && (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
                            Public Endpoints (No Auth Required)
                          </h4>
                          <div className="space-y-1.5 text-xs font-mono text-gray-700 dark:text-gray-300">
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/health — System &amp; PostgreSQL health check</div>
                            <div><span className="text-blue-600 font-bold">POST</span> /api/auth/signup — Customer account registration with Zod validation</div>
                            <div><span className="text-blue-600 font-bold">POST</span> /api/auth/login — User login returning JWT Bearer token</div>
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/products — Paginated smartphone catalog with search/filter/sort</div>
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/products/:id — Smartphone product detail by ID/slug</div>
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/categories — Active category list</div>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                            Customer Protected (JWT Bearer Token Required)
                          </h4>
                          <div className="space-y-1.5 text-xs font-mono text-gray-700 dark:text-gray-300">
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/auth/me — Current authenticated user profile</div>
                            <div><span className="text-emerald-600 font-bold">GET/POST</span> /api/cart — Fetch or add smartphone items to cart</div>
                            <div><span className="text-amber-600 font-bold">PUT/DELETE</span> /api/cart/items/:id — Update cart quantity or delete items</div>
                            <div><span className="text-emerald-600 font-bold">GET/POST</span> /api/addresses — Customer address book management</div>
                            <div><span className="text-blue-600 font-bold">POST</span> /api/orders — Atomic checkout transaction with stock decrement</div>
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/orders/:id/tracking — Real-time milestone stepper status</div>
                            <div><span className="text-red-600 font-bold">POST</span> /api/orders/:id/cancel — Safe order cancellation with stock restoration</div>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2">
                            Admin Operations (Role: ADMIN Required)
                          </h4>
                          <div className="space-y-1.5 text-xs font-mono text-gray-700 dark:text-gray-300">
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/admin/dashboard — Real-time revenue, order, and stock metrics</div>
                            <div><span className="text-emerald-600 font-bold">GET/POST/PUT/DELETE</span> /api/admin/products — Full product catalog CRUD</div>
                            <div><span className="text-amber-600 font-bold">PATCH</span> /api/admin/orders/:id/status — Advance order milestone state</div>
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/admin/inventory — Stock thresholds &amp; replenishment alerts</div>
                            <div><span className="text-emerald-600 font-bold">GET</span> /api/admin/customers — User directory &amp; purchase histories</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 5: CI/CD PIPELINE */}
                  {modalTab === "cicd" && (
                    <div className="space-y-6">
                      <div className="p-5 rounded-2xl bg-gradient-to-r from-gray-900 to-indigo-950 text-white border border-indigo-900">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-bold text-sm text-indigo-400">GitHub Actions CI/CD (.github/workflows/ci.yml)</span>
                          <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2 py-0.5 rounded font-mono">
                            Workflow: Passing
                          </span>
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed mb-4">
                          Automated continuous integration pipeline configured to trigger on all pushes and pull requests to <code className="text-indigo-300">main</code> and <code className="text-indigo-300">develop</code>.
                        </p>

                        <div className="space-y-2.5 text-xs font-mono">
                          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg border border-white/10">
                            <span className="text-emerald-400">✓</span>
                            <span>1. Provision Ubuntu-latest runner &amp; setup Node.js 20 LTS</span>
                          </div>
                          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg border border-white/10">
                            <span className="text-emerald-400">✓</span>
                            <span>2. Spin up ephemeral PostgreSQL 16 container service with health checks</span>
                          </div>
                          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg border border-white/10">
                            <span className="text-emerald-400">✓</span>
                            <span>3. Run Sequelize database migrations &amp; baseline seeders</span>
                          </div>
                          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg border border-white/10">
                            <span className="text-emerald-400">✓</span>
                            <span>4. Validate TypeScript builds for backend &amp; frontend Vite apps</span>
                          </div>
                          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg border border-white/10">
                            <span className="text-emerald-400">✓</span>
                            <span>5. Execute full Playwright 317-test suite (UI &amp; API integration)</span>
                          </div>
                          <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg border border-white/10">
                            <span className="text-emerald-400">✓</span>
                            <span>6. Upload Playwright HTML Test Report artifact on completion</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* MODAL FOOTER */}
                <div className="px-6 sm:px-8 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/90 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Repository: <span className="font-mono text-indigo-600 dark:text-indigo-400">Ganesh27-2002/mobile-shop</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href="https://github.com/Ganesh27-2002/mobile-shop"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold bg-gray-900 dark:bg-gray-800 hover:bg-gray-800 dark:hover:bg-gray-700 text-white px-4 py-2 rounded-xl border border-gray-700 transition"
                    >
                      View on GitHub
                    </a>
                    <button
                      onClick={() => setShowMobileShopModal(false)}
                      className="cursor-pointer text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl transition shadow-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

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
