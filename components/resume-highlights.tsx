"use client";

import { motion } from "framer-motion";

const internships = [
  {
    role: "Embedded Systems Intern",
    organization: "APSSDC",
    detail: "Built an Arduino-based MIDI controller, working with microcontroller programming, hardware interfacing, serial communication, and debugging.",
  },
  {
    role: "IoT & Embedded Systems Intern",
    organization: "SK Jalrakshak",
    detail: "Worked on smart water management and water-quality monitoring using sensors, data acquisition, and hardware integration.",
  },
  {
    role: "AI & Cloud Intern",
    organization: "APSCHE · IBM SkillsBuild",
    detail: "Worked with IBM Granite models, IBM Cloud, Flask, and REST APIs.",
  },
];

const education = [
  { course: "B.Tech, Electronics & Communication Engineering", institution: "Aditya College of Engineering and Technology", period: "2023–2027", result: "CGPA 7.3" },
  { course: "Intermediate, MPC", institution: "Sri Prakash Junior College", period: "2021–2023", result: "CGPA 7.9" },
  { course: "Secondary School", institution: "Sreshta Vidya Bhavan EM High School", period: "2020–2021", result: "CGPA 9.2" },
];

export function ResumeHighlights() {
  return (
    <section id="background" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="text-primary font-mono text-sm mb-3">EXPERIENCE & EDUCATION</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">My engineering background</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">Hands-on electronics and embedded systems experience, supported by ongoing ECE studies and focused project work.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-xl p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">Internship experience</h3>
            <div className="space-y-6">
              {internships.map((item) => (
                <article key={item.role} className="border-l-2 border-primary/40 pl-4">
                  <h4 className="font-semibold text-foreground">{item.role}</h4>
                  <p className="text-primary text-sm mt-1">{item.organization}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-2">{item.detail}</p>
                </article>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-card rounded-xl p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((item) => (
                <article key={item.course} className="border-l-2 border-primary/40 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h4 className="font-semibold text-foreground">{item.course}</h4>
                    <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">{item.institution}</p>
                  <p className="text-primary text-sm mt-1">{item.result}</p>
                </article>
              ))}
            </div>
            <div className="mt-7 pt-5 border-t border-border">
              <h4 className="font-semibold text-foreground text-sm">Languages</h4>
              <p className="text-muted-foreground text-sm mt-2">Telugu — Native <span aria-hidden="true">·</span> English — Proficient</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
