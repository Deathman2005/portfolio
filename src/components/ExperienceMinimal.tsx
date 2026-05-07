"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { 
  Award, 
  Building2,
  GraduationCap
} from "lucide-react";

const EXPERIENCE = [
  {
    title: "SDE – Backend Developer Intern",
    company: "Code Inbound LLP",
    type: "Remote",
    period: "Dec 2025 – Present",
    description: "Building scalable RESTful APIs and optimizing backend performance. Refactoring modules for maintainability and managing production-ready integrations through Git-based collaboration.",
    tech: ["REST APIs", "Node.js", "Git", "Scalability"],
    current: true,
  },
  {
    title: "Tech Product Intern",
    company: "Entrext",
    type: "Part-time",
    period: "Mar 2026 - Present",
    description: "Developing MicroSaaS products from ideation to launch. Contributing to full-stack feature development, rapid prototyping, and strategic product roadmapping for MVPs.",
    tech: ["MicroSaaS", "Full Stack", "React", "Node.js"],
    current: true,
  },
  {
    title: "AI + Sustainability Intern",
    company: "1M1B",
    type: "Virtual",
    period: "Dec 2025 – Jan 2026",
    description: "Engineered an AI-based RAG (Retrieval-Augmented Generation) system to analyze multi-source data. Focused on practical AI implementation and sustainability-driven problem solving.",
    tech: ["AI", "RAG Systems", "Python", "Sustainability"],
    current: false,
  },
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Alliance University, Bangalore",
    period: "2021 - 2025",
    coursework: "Data Structures, Algorithms, Cloud Computing, Database Systems",
    score: "8.3 CGPA",
    current: true,
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "Shree Swaminarayan International School",
    period: "2021 - 2023",
    coursework: "Science Stream (Physics, Chemistry, Maths)",
    score: "69.8%",
    current: false,
  },
  {
    degree: "Secondary (Class X)",
    institution: "Shree Swaminarayan International School",
    period: "Passed 2021",
    coursework: "General Secondary Education",
    score: "65.8%",
    current: false,
  },
];

const CERTIFICATIONS = [
  { name: "Certified Generative AI Prof.", issuer: "Oracle", year: "2025" },
  { name: "1Z0-811 Java Certification", issuer: "Oracle", year: "2025" },
  { name: "Front-End Developer Capstone", issuer: "Meta", year: "2025" },
  { name: "YUVA AI for All", issuer: "TCS iON", year: "2026" },
  { name: "Agile & Scrum", issuer: "IBM", year: "2026" },
  { name: "Developing React Apps", issuer: "IBM", year: "2025" },
];

function TimelineLine({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="absolute left-0 top-[60px] bottom-0 w-[1px] ml-[11px] z-0">
      {/* Background Track */}
      <div className="absolute inset-0 bg-white/5" />
      {/* Animated Progress Path */}
      <motion.div 
        style={{ scaleY, originY: 0 }}
        className="absolute inset-0 bg-white shadow-[0_0_10px_rgba(255,255,255,0.3)]"
      />
    </div>
  );
}

export default function ExperienceMinimal() {
  const experienceRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-[#0a0a0a] py-32 px-6 md:px-20 text-white overflow-hidden relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <p className="text-sm uppercase tracking-[0.2em] text-white/30 font-medium mb-3">Professional Journey</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">
            Experience & <span className="font-medium">Education</span>
          </h2>
          <p className="text-white/50 max-w-2xl text-lg font-light leading-relaxed">
            A split two-column view — showing work experience and education in parallel so you can see the full timeline at once without extra scrolling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          
          {/* EXPERIENCE COLUMN */}
          <div ref={experienceRef} className="relative">
            <h3 className="text-xl font-medium mb-10 flex items-center gap-3">
              <Building2 size={20} className="text-white/30" />
              Work Experience
            </h3>
            
            <TimelineLine containerRef={experienceRef} />
            
            <div className="flex flex-col gap-12">
              {EXPERIENCE.map((item, index) => (
                <div key={index} className="relative pl-10">
                  <div className="group border border-white/5 bg-white/[0.02] p-6 rounded-xl hover:border-white/20 transition-all duration-300">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                      <div>
                        <h4 className="text-lg font-medium text-white">{item.title}</h4>
                        <p className="text-white/60 font-medium">{item.company} · <span className="text-white/40 font-normal">{item.type}</span></p>
                      </div>
                      <span className="text-sm text-white/40 font-medium">{item.period}</span>
                    </div>
                    
                    <p className="text-white/50 text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>
                    
                    <div className="flex flex-wrap justify-between items-center gap-6">
                      <div className="flex flex-wrap gap-2">
                        {item.tech.map((t, i) => (
                          <span key={i} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-white/5 text-white/30 border border-white/5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* EDUCATION COLUMN */}
          <div ref={educationRef} className="flex flex-col">
            <div className="relative mb-16">
              <h3 className="text-xl font-medium mb-10 flex items-center gap-3">
                <GraduationCap size={20} className="text-white/30" />
                Education
              </h3>
              
              <TimelineLine containerRef={educationRef} />
              
              <div className="flex flex-col gap-12">
                {EDUCATION.map((item, index) => (
                  <div key={index} className="relative pl-10">
                    <div className="border border-white/5 bg-white/[0.02] p-6 rounded-xl hover:border-white/20 transition-all duration-300">
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                        <div>
                          <h4 className="text-lg font-medium text-white">{item.degree}</h4>
                          <p className="text-white/60 font-medium">{item.institution}</p>
                        </div>
                        <span className="text-sm text-white/40 font-medium">{item.period}</span>
                      </div>
                      
                      <p className="text-white/40 text-sm leading-relaxed mb-4 italic">
                        {item.coursework}
                      </p>
                      
                      <span className="inline-flex items-center px-3 py-1 bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider rounded border border-white/5">
                        {item.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CERTIFICATIONS SUB-SECTION */}
            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-white/30 font-medium mb-8">Certifications</h3>
              <div className="grid grid-cols-2 gap-4">
                {CERTIFICATIONS.map((cert, i) => (
                  <div key={i} className="group border border-white/5 bg-white/[0.02] p-4 rounded-xl flex items-center gap-4 hover:border-white/20 transition-all duration-300">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/30 group-hover:text-[#00A5C2] transition-colors">
                      <Award size={20} />
                    </div>
                    <div>
                      <h5 className="text-sm font-medium leading-tight text-white">{cert.name}</h5>
                      <p className="text-[11px] text-white/30 mt-0.5">{cert.issuer} · {cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
