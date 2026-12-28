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
    title: "PCB Design & Manufacturing",
    skills: ["KiCad", "EasyEDA", "Schematic Capture", "PCB Layout", "Component Footprints", "Placement", "Routing", "Gerber File Workflow", "PCB Layers", "SMD & Through-Hole Components"],
  },
  {
    title: "Electronics & Hardware",
    skills: ["Analog & Digital Electronics", "Circuit Design", "Sensors & Relays", "Power Supplies", "Soldering & Desoldering", "Circuit Assembly", "Prototyping", "Testing & Debugging"],
  },
  {
    title: "Embedded Systems & Tools",
    skills: ["ESP32", "Arduino", "Microcontrollers", "GPIO", "Sensor Interfacing", "UART", "Proteus", "Tinkercad", "Wokwi", "AutoCAD", "ThinkerRed AI", "Git & GitHub", "Basic C", "HTML"],
  },
];

const technologies = [
  "KiCad", "EasyEDA", "Schematic Capture", "PCB Layout", "Gerber Workflow",
  "ESP32", "Arduino", "Sensors", "Relays", "Soldering", "Proteus",
  "Tinkercad", "Wokwi", "AutoCAD", "Li-Fi", "Git", "C", "HTML",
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

function SkillTag({ name, index }: { name: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      whileHover={{ y: -2, scale: 1.03 }}
      className="inline-flex rounded-md border border-primary/15 bg-primary/5 px-2.5 py-1.5 text-sm leading-relaxed text-muted-foreground"
    >
      {name}
    </motion.span>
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
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <SkillTag key={skill} name={skill} index={categoryIndex * 2 + skillIndex} />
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
