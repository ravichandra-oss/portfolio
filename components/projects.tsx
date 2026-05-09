"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "Cloud Dashboard",
    description:
      "A comprehensive cloud infrastructure management dashboard with real-time monitoring, cost analytics, and automated scaling features.",
    technologies: ["React", "TypeScript", "GraphQL", "AWS"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "AI Code Assistant",
    description:
      "An intelligent code completion tool powered by machine learning that helps developers write better code faster.",
    technologies: ["Python", "TensorFlow", "FastAPI", "React"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce solution with payment processing, inventory management, and analytics dashboard.",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates and team workspaces.",
    technologies: ["Vue.js", "Node.js", "Socket.io"],
    github: "https://github.com",
    featured: false,
  },
  {
    title: "Weather Forecast CLI",
    description:
      "A command-line weather application with beautiful ASCII art visualizations.",
    technologies: ["Go", "OpenWeather API"],
    github: "https://github.com",
    featured: false,
  },
  {
    title: "Portfolio Generator",
    description:
      "A tool that generates beautiful portfolio websites from a simple JSON configuration.",
    technologies: ["Rust", "WebAssembly"],
    github: "https://github.com",
    featured: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary font-mono text-xl">02.</span> Featured
            Projects
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full" />
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-24 mb-24"
        >
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className={`grid lg:grid-cols-12 gap-8 items-center ${
                index % 2 === 1 ? "lg:text-right" : ""
              }`}
            >
              {/* Project Image/Preview */}
              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-card rounded-xl overflow-hidden aspect-video flex items-center justify-center relative group"
                >
                  <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-300" />
                  <div className="text-6xl font-bold text-primary/20">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </motion.div>
              </div>

              {/* Project Info */}
              <div
                className={`lg:col-span-5 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <p className="text-primary font-mono text-sm mb-2">
                  Featured Project
                </p>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {project.title}
                </h3>
                <div className="glass-card rounded-xl p-6 mb-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div
                  className={`flex flex-wrap gap-3 mb-4 ${
                    index % 2 === 1 ? "lg:justify-end" : ""
                  }`}
                >
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-muted-foreground font-mono text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div
                  className={`flex items-center gap-4 ${
                    index % 2 === 1 ? "lg:justify-end" : ""
                  }`}
                >
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="text-foreground hover:text-primary transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={20} />
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="text-foreground hover:text-primary transition-colors"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-foreground">
            Other Noteworthy Projects
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {otherProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="glass-card rounded-xl p-6 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-6">
                <Folder className="text-primary" size={40} />
                <div className="flex items-center gap-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={20} />
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  )}
                </div>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">
                {project.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-muted-foreground font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
