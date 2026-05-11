"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { useRef } from "react";

const projects = [
  {
    title: "MIDI Controller",
    description:
      "Developed a hardware-based MIDI controller to interface musical instruments with digital systems. Generated accurate MIDI signals ensuring real-time communication between hardware and software using embedded system concepts.",
    technologies: ["Arduino", "C", "MIDI Protocol", "Serial Communication"],
    github: "https://github.com/KADIMRAVICHANDRA",
    featured: true,
  },
  {
    title: "Edu-Tutor AI",
    description:
      "Designed an AI-powered tutoring application using Generative AI on IBM Cloud. Implemented automated question answering, topic explanations, and learning assistance features with scalable API integration.",
    technologies: ["Flask", "IBM Cloud", "IBM Granite", "REST APIs", "Gradio"],
    github: "https://github.com/KADIMRAVICHANDRA",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "Embedded Systems Projects",
    description:
      "Collection of microcontroller programming projects including sensor interfacing, circuit design, and real-time signal processing applications developed during APSSDC internship.",
    technologies: ["Arduino", "Sensors", "Keil uVision", "Proteus"],
    github: "https://github.com/KADIMRAVICHANDRA",
    featured: false,
  },
  {
    title: "Circuit Design Portfolio",
    description:
      "Various circuit designs and simulations created using AutoCAD and Tinkercad for academic and personal projects.",
    technologies: ["AutoCAD", "Tinkercad", "Proteus"],
    github: "https://github.com/KADIMRAVICHANDRA",
    featured: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const slideInFromLeft = {
  hidden: { opacity: 0, x: -100, rotate: -5 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const slideInFromRight = {
  hidden: { opacity: 0, x: 100, rotate: 5 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

function FeaturedProject({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className={`grid lg:grid-cols-12 gap-8 items-center ${
        !isEven ? "lg:text-right" : ""
      }`}
    >
      {/* Project Image/Preview */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={isEven ? slideInFromLeft : slideInFromRight}
        className={`lg:col-span-7 ${!isEven ? "lg:order-2" : ""}`}
      >
        <motion.div
          whileHover={{ scale: 1.05, rotateY: 5 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-xl overflow-hidden aspect-video flex items-center justify-center relative group perspective-1000"
        >
          <motion.div 
            className="absolute inset-0 bg-primary/5 group-hover:bg-primary/20 transition-colors duration-500"
            whileHover={{ scale: 1.1 }}
          />
          <motion.div 
            className="text-8xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors"
            animate={{ 
              rotateZ: [0, 5, -5, 0],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {String(index + 1).padStart(2, "0")}
          </motion.div>
          
          {/* Floating particles on hover */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial="hidden"
            whileHover="visible"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/30 rounded-full"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 3) * 20}%`,
                }}
                variants={{
                  hidden: { opacity: 0, y: 0 },
                  visible: { 
                    opacity: [0, 1, 0],
                    y: [-20, -40, -60],
                    transition: {
                      duration: 1.5,
                      delay: i * 0.1,
                      repeat: Infinity,
                    }
                  },
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Project Info */}
      <motion.div
        style={{ y }}
        className={`lg:col-span-5 ${!isEven ? "lg:order-1" : ""}`}
      >
        <motion.p 
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-primary font-mono text-sm mb-2"
        >
          Featured Project
        </motion.p>
        <motion.h3 
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-foreground mb-4"
        >
          {project.title}
        </motion.h3>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
          className="glass-card rounded-xl p-6 mb-4"
        >
          <p className="text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className={`flex flex-wrap gap-3 mb-4 ${!isEven ? "lg:justify-end" : ""}`}
        >
          {project.technologies.map((tech, techIndex) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + techIndex * 0.1 }}
              whileHover={{ scale: 1.1, color: "var(--primary)" }}
              className="text-muted-foreground font-mono text-sm cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className={`flex items-center gap-4 ${!isEven ? "lg:justify-end" : ""}`}
        >
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -5, rotate: 360 }}
            transition={{ duration: 0.3 }}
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
              whileHover={{ scale: 1.2, y: -5, rotate: -15 }}
              transition={{ duration: 0.3 }}
              className="text-foreground hover:text-primary transition-colors"
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink size={20} />
            </motion.a>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section id="projects" className="py-24 relative" ref={sectionRef}>
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute top-1/2 -left-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl" 
      />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
          className="mb-16"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              className="text-primary font-mono text-xl"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              02.
            </motion.span>{" "}
            Featured Projects
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-primary rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </motion.div>

        {/* Featured Projects */}
        <div className="space-y-32 mb-24">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h3 
            className="text-2xl font-bold text-foreground"
            whileHover={{ scale: 1.05 }}
          >
            Other Noteworthy Projects
          </motion.h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                rotateX: 5,
                rotateY: index % 2 === 0 ? 5 : -5,
              }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-xl p-6 flex flex-col h-full perspective-1000"
            >
              <motion.div 
                className="flex items-center justify-between mb-6"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Folder className="text-primary" size={40} />
                </motion.div>
                <div className="flex items-center gap-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.3, rotate: 360 }}
                    transition={{ duration: 0.4 }}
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
                      whileHover={{ scale: 1.3, rotate: -15 }}
                      transition={{ duration: 0.4 }}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  )}
                </div>
              </motion.div>
              <motion.h4 
                className="text-xl font-bold text-foreground mb-3"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.2 }}
              >
                {project.title}
              </motion.h4>
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + techIndex * 0.05 }}
                    whileHover={{ scale: 1.15, color: "var(--primary)" }}
                    className="text-muted-foreground font-mono text-xs cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
