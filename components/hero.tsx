"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";

const Hero3DScene = dynamic(
  () => import("./hero-3d-scene").then((mod) => mod.Hero3DScene),
  { ssr: false }
);

export function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* 3D Background Scene */}
      <Hero3DScene />
      
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm"
            >
              Hi, my name is
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
            >
Kadim Ravi Chandra
              <span className="block text-muted-foreground text-3xl md:text-5xl lg:text-6xl mt-2">
                I build embedded systems & AI solutions.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg max-w-lg leading-relaxed"
            >
              Electronics and Communication Engineering student with hands-on experience 
              in embedded systems, microcontroller programming, and cloud-based AI applications. 
              Passionate about building scalable, high-quality solutions at the intersection 
              of hardware and software.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <a
                href="#projects"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-all duration-300"
              >
                Contact Me
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 pt-4"
            >
              {[
                { icon: Github, href: "https://github.com/KADIMRAVICHANDRA", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com/in/Ravichandra", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  whileHover={{ scale: 1.2, y: -2 }}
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
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="glass-card rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-muted-foreground text-sm font-mono">
                  developer.tsx
                </span>
              </div>
              <pre className="font-mono text-sm leading-relaxed">
                <code>
                  <span className="text-primary">const</span>{" "}
                  <span className="text-foreground">developer</span>{" "}
                  <span className="text-muted-foreground">=</span> {"{"}
                  {"\n"}
                  {"  "}
                  <span className="text-muted-foreground">name:</span>{" "}
                  <span className="text-green-400">{'"Kadim Ravi Chandra"'}</span>,{"\n"}
                  {"  "}
                  <span className="text-muted-foreground">title:</span>{" "}
                  <span className="text-green-400">{'"ECE Student & Developer"'}</span>,
                  {"\n"}
                  {"  "}
                  <span className="text-muted-foreground">skills:</span> [
                  {"\n"}
                  {"    "}
                  <span className="text-green-400">{'"C"'}</span>,{" "}
                  <span className="text-green-400">{'"Arduino"'}</span>,{"\n"}
                  {"    "}
                  <span className="text-green-400">{'"IBM Cloud"'}</span>,{" "}
                  <span className="text-green-400">{'"Flask"'}</span>,{"\n"}
                  {"  "}],{"\n"}
                  {"  "}
                  <span className="text-muted-foreground">passion:</span>{" "}
                  <span className="text-green-400">{'"Embedded Systems & AI"'}</span>,
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#projects"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Scroll down"
          >
            <ArrowDown size={24} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
