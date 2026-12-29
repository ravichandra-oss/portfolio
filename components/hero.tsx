"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";

const Hero3DScene = dynamic(
  () => import("./hero-3d-scene").then((mod) => mod.Hero3DScene),
  { ssr: false }
);

const letterVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  }),
};

const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

export function Hero() {
  const name = "Kadim Ravi Chandra";
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary"
      />
      {/* 3D Background Scene */}
      <Hero3DScene />
      
      {/* Animated Background gradient orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
        className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1 
        }}
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" 
      />

      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.p
              variants={slideInLeft}
              className="text-primary font-mono text-sm"
            >
              Hi, my name is
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
              >
                <span className="flex flex-wrap gap-x-3">
                  {name.split(" ").map((word, wordIndex) => (
                    <span key={word} className="inline-flex whitespace-nowrap">
                      {word.split("").map((char, charIndex) => (
                        <motion.span
                          key={`${wordIndex}-${charIndex}`}
                          custom={wordIndex * 10 + charIndex}
                          variants={letterVariants}
                          initial="hidden"
                          animate="visible"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                  ))}
                </span>
                <motion.span 
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="block text-muted-foreground text-3xl md:text-5xl lg:text-6xl mt-2"
                >
                  Aspiring PCB Design & Electronics Engineer.
                </motion.span>
              </motion.h1>
            </div>

            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground text-lg max-w-lg leading-relaxed"
            >
              ECE undergraduate focused on PCB design and electronics, with practical experience in schematic capture, board layout, component interfacing, soldering, prototyping, testing, and debugging. Building hardware projects including PCB designs and a Li‑Fi communication prototype.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all duration-300"
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-all duration-300"
              >
                Contact Me
              </motion.a>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-6 pt-4"
            >
              {[
                { icon: Github, href: "https://github.com/KADIMRAVICHANDRA", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com/in/Ravichandra", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.3, y: -5, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Code Block */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="hidden lg:block"
          >
            <motion.div 
              className="glass-card rounded-2xl p-6 shadow-2xl"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                  className="w-3 h-3 rounded-full bg-red-500" 
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
                  className="w-3 h-3 rounded-full bg-yellow-500" 
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0.4 }}
                  className="w-3 h-3 rounded-full bg-green-500" 
                />
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="ml-4 text-muted-foreground text-sm font-mono"
                >
                  RAVI CHANDRA / ENGINEERING
                </motion.span>
              </div>
              <motion.pre 
                className="font-mono text-sm leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <code>
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <span className="text-primary">const</span>{" "}
                    <span className="text-foreground">developer</span>{" "}
                    <span className="text-muted-foreground">=</span> {"{"}
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 }}
                  >
                    {"  "}
                    <span className="text-muted-foreground">name:</span>{" "}
                    <span className="text-green-400">{'"Kadim Ravi Chandra"'}</span>,
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    {"  "}
                    <span className="text-muted-foreground">title:</span>{" "}
                    <span className="text-green-400">{'"PCB Design & Electronics Engineer"'}</span>,
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.3 }}
                  >
                    {"  "}
                    <span className="text-muted-foreground">skills:</span> [
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 }}
                  >
                    {"    "}
                    <span className="text-green-400">{'"KiCad"'}</span>,{" "}
                    <span className="text-green-400">{'"EasyEDA"'}</span>,
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 }}
                  >
                    {"    "}
                    <span className="text-green-400">{'"PCB Layout"'}</span>,{" "}
                    <span className="text-green-400">{'"Li-Fi"'}</span>,
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.6 }}
                  >
                    {"  "}],
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.7 }}
                  >
                    {"  "}
                    <span className="text-muted-foreground">passion:</span>{" "}
                    <span className="text-green-400">{'"PCB Design & Electronics"'}</span>,
                  </motion.span>
                  {"\n"}
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8 }}
                  >
                    {"}"};
                  </motion.span>
                </code>
              </motion.pre>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#projects"
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-2"
            aria-label="Scroll down"
          >
            <span className="text-xs font-mono">Scroll Down</span>
            <ArrowDown size={24} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
