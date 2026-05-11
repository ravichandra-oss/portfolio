"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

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
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0, rotate: -180 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
    },
  },
};

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="flex justify-between mb-2">
        <motion.span 
          className="text-muted-foreground text-sm"
          whileHover={{ color: "var(--primary)", x: 5 }}
        >
          {name}
        </motion.span>
        <motion.span 
          className="text-primary font-mono text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.5 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: `${level}%`, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 1.2, 
            ease: [0.6, -0.05, 0.01, 0.99], 
            delay: delay + 0.2 
          }}
          className="h-full bg-primary rounded-full relative"
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatDelay: 3,
              delay: delay + 1.5 
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={sectionRef}>
      <motion.div 
        style={{ y: backgroundY, opacity: backgroundOpacity }}
        className="absolute bottom-0 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-3xl" 
      />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
          >
            <motion.span 
              className="text-primary font-mono text-xl"
              animate={{ 
                textShadow: ["0 0 0px var(--primary)", "0 0 20px var(--primary)", "0 0 0px var(--primary)"]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              03.
            </motion.span>{" "}
            Skills & Technologies
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-primary rounded-full"
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 96, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </motion.div>

        {/* 3D Tech Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
          className="mb-16"
        >
          <Skills3DScene />
        </motion.div>

        {/* Skill Bars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.03, 
                rotateY: categoryIndex === 0 ? 5 : categoryIndex === 2 ? -5 : 0,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)"
              }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-xl p-6 perspective-1000"
            >
              <motion.h3 
                className="text-xl font-bold text-foreground mb-6"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.2 }}
                whileHover={{ x: 10, color: "var(--primary)" }}
              >
                {category.title}
              </motion.h3>
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar 
                    key={skill.name} 
                    name={skill.name} 
                    level={skill.level} 
                    delay={categoryIndex * 0.2 + skillIndex * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <motion.h3 
            className="text-2xl font-bold text-foreground"
            whileHover={{ scale: 1.05 }}
          >
            Technologies I Work With
          </motion.h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          className="flex flex-wrap justify-center gap-3"
        >
          {technologies.map((tech, index) => (
            <motion.span
              key={tech}
              variants={tagVariants}
              custom={index}
              whileHover={{ 
                scale: 1.15, 
                y: -8,
                rotate: Math.random() > 0.5 ? 5 : -5,
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
              }}
              whileTap={{ scale: 0.9 }}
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
