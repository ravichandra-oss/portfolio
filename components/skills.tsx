"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const Skills3DScene = dynamic(
  () => import("./skills-3d-scene").then((mod) => mod.Skills3DScene),
  { ssr: false }
);

const skillCategories = [
  {
    title: "Programming & Hardware",
    skills: [
      { name: "C Programming", level: 85 },
      { name: "Arduino", level: 90 },
      { name: "HTML", level: 75 },
      { name: "Embedded Systems", level: 85 },
      { name: "MIDI Interface", level: 80 },
    ],
  },
  {
    title: "Web & Cloud",
    skills: [
      { name: "IBM Cloud", level: 80 },
      { name: "Flask", level: 75 },
      { name: "REST APIs", level: 80 },
      { name: "Gradio Interface", level: 70 },
      { name: "AI Integration", level: 75 },
    ],
  },
  {
    title: "Tools & Software",
    skills: [
      { name: "Git", level: 80 },
      { name: "AutoCAD", level: 75 },
      { name: "Proteus", level: 80 },
      { name: "Keil uVision", level: 75 },
      { name: "Tinkercad", level: 85 },
    ],
  },
];

const technologies = [
  "C",
  "HTML",
  "Arduino",
  "Sensors",
  "MIDI",
  "IBM Cloud",
  "Flask",
  "REST APIs",
  "Gradio",
  "AutoCAD",
  "Proteus",
  "Keil uVision",
  "Tinkercad",
  "Git",
  "IBM Granite",
  "Serial Communication",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute bottom-0 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary font-mono text-xl">03.</span> Skills &
            Technologies
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full" />
        </motion.div>

        {/* 3D Tech Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <Skills3DScene />
        </motion.div>

        {/* Skill Bars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="glass-card rounded-xl p-6"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">
                {category.title}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground text-sm">
                        {skill.name}
                      </span>
                      <span className="text-primary font-mono text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-bold text-foreground">
            Technologies I Work With
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {technologies.map((tech) => (
            <motion.span
              key={tech}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-4 py-2 glass-card rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
