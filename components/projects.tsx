"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { useRef } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Relay Module PCB Design",
    description:
      "Created the circuit schematic and PCB layout, including component selection, footprint assignment, placement, and routing. The design focuses on a clean, practical relay-control board.",
    technologies: ["KiCad", "EasyEDA", "Schematic Capture", "PCB Layout", "Routing"],
    github: "https://github.com/KADIMRAVICHANDRA",
    image: "/images/relay-pcb.png",
    featured: true,
  },
  {
    title: "ESP32 IoT Sensor & Alarm PCB",
    description:
      "Designed a basic schematic and PCB layout integrating an ESP32, sensor interfaces, and alarm-circuit components for an IoT application.",
    technologies: ["ESP32", "KiCad", "EasyEDA", "Sensors", "PCB Layout"],
    github: "https://github.com/KADIMRAVICHANDRA",
    image: "/images/esp32-iot-pcb.png",
    featured: true,
  },
  {
    title: "Li-Fi Communication System",
    description:
      "Developed an Arduino-based optical communication prototype using LED transmission, LDR reception, keypad input, and LCD output; exploring laser-based communication for a target distance of 3–5 meters.",
    technologies: ["Arduino", "LED Transmitter", "LDR Receiver", "Keypad", "LCD"],
    github: "https://github.com/KADIMRAVICHANDRA",
    image: "/images/lifi-system.png",
    featured: true,
  },
  {
    title: "Arduino-Based MIDI Controller",
    description:
      "Developed an Arduino MIDI controller using potentiometers, push buttons, and an LCD interface for real-time musical parameter control. Work included microcontroller programming, hardware interfacing, serial communication, and debugging.",
    technologies: ["Arduino", "MIDI", "Potentiometers", "Push Buttons", "LCD", "Serial Communication"],
    github: "https://github.com/KADIMRAVICHANDRA",
    image: "/images/midi-controller.jpg",
    featured: false,
  },
  {
    title: "Edu-Tutor AI",
    description:
      "Developed an AI tutoring application using IBM Granite models on IBM Cloud, with Flask and REST API integration for learning assistance.",
    technologies: ["IBM Granite", "IBM Cloud", "Flask", "REST APIs"],
    github: "https://github.com/KADIMRAVICHANDRA",
    image: "/images/edu-tutor-ai.jpg",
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
          {/* Slide-in image wrapper */}
          <motion.div 
            className="absolute inset-0 overflow-hidden"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0 0 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              priority={index === 0}
            />
          </motion.div>
          
          {/* Animated gradient overlay on hover */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            initial={{ y: 50, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
          />
          
          {/* Animated shine effect */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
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
          className="text-primary font-mono text-sm font-semibold mb-2 uppercase tracking-wider"
        >
          Featured Project
        </motion.p>
        <motion.h3 
          initial={{ opacity: 0, x: isEven ? -30 : 30, y: 20 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight"
        >
          {project.title}
        </motion.h3>
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ 
            scale: 1.02, 
            boxShadow: "0 25px 50px rgba(100, 200, 180, 0.15)",
            y: -5
          }}
          className="glass-card rounded-xl p-6 mb-6 border border-primary/10 backdrop-blur-xl"
        >
          <p className="text-muted-foreground leading-relaxed text-lg">
            {project.description}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, staggerChildren: 0.08 }}
          className={`flex flex-wrap gap-3 mb-6 ${!isEven ? "lg:justify-end" : ""}`}
        >
          {project.technologies.map((tech, techIndex) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + techIndex * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ 
                scale: 1.15, 
                color: "var(--primary)",
                y: -3,
                textShadow: "0 0 20px rgba(100, 200, 180, 0.5)"
              }}
              className="text-muted-foreground font-mono text-sm px-3 py-1 rounded-lg border border-primary/20 bg-primary/5 cursor-default hover:bg-primary/10 transition-all"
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
          className={`flex items-center gap-6 ${!isEven ? "lg:justify-end" : ""}`}
        >
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.25, y: -8, rotate: 360 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="p-3 rounded-lg bg-primary/10 text-foreground hover:text-primary hover:bg-primary/20 transition-colors"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={24} />
          </motion.a>
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.25, y: -8, rotate: -15 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="p-3 rounded-lg bg-primary/10 text-foreground hover:text-primary hover:bg-primary/20 transition-colors"
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink size={24} />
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
            PCB Design, Li-Fi & AI Projects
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
            AI & Additional Project Work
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
                scale: 1.05,
                rotateX: 8,
                rotateY: index % 2 === 0 ? 5 : -5,
              }}
              transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
              className="glass-card rounded-xl overflow-hidden flex flex-col h-full perspective-1000 border border-primary/5 hover:border-primary/20 transition-colors"
            >
              {/* Project Image with slide animation */}
              <motion.div
                className="relative w-full h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/10"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                whileInView={{ clipPath: "inset(0 0 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotateZ: 2 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    loading="lazy"
                  />
                </motion.div>
                
                {/* Shine effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                />
                
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"
                  initial={{ opacity: 0.3 }}
                  whileHover={{ opacity: 0.6 }}
                />
              </motion.div>

              {/* Project Content */}
              <div className="p-6 flex flex-col h-full">
              <motion.div 
                className="flex items-center justify-between mb-4"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <motion.div
                  whileHover={{ rotate: 20, scale: 1.2 }}
                  transition={{ duration: 0.4, type: "spring" }}
                >
                  <Folder className="text-primary" size={40} />
                </motion.div>
                <div className="flex items-center gap-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.4, rotate: 360, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    className="p-2 rounded-lg bg-primary/10 text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={18} />
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.4, rotate: -15, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: 0.5, type: "spring" }}
                      className="p-2 rounded-lg bg-primary/10 text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <ExternalLink size={18} />
                    </motion.a>
                  )}
                </div>
              </motion.div>
              
              <motion.h4 
                className="text-lg font-bold text-foreground mb-3 leading-snug"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 5, color: "var(--primary)" }}
              >
                {project.title}
              </motion.h4>
              
              <motion.p 
                className="text-muted-foreground text-sm leading-relaxed flex-grow mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 + index * 0.1 }}
              >
                {project.description}
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1, staggerChildren: 0.05 }}
              >
                {project.technologies.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45 + index * 0.1 + techIndex * 0.05, type: "spring", stiffness: 120 }}
                    whileHover={{ 
                      scale: 1.2, 
                      color: "var(--primary)",
                      backgroundColor: "rgba(100, 200, 180, 0.1)"
                    }}
                    className="text-muted-foreground font-mono text-xs px-2 py-1 rounded border border-primary/10 bg-primary/5 cursor-default hover:border-primary/30 transition-all"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
