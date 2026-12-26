'use client'

import { useRef } from "react";
import { SiHtml5, SiCss, SiBootstrap, SiTailwindcss, SiJavascript, SiReact, SiNextdotjs, SiSass, SiMui, SiGit, SiGithub, SiSupabase, SiNetlify, SiGsap, SiFigma, } from "react-icons/si";
import { FaPaw } from "react-icons/fa6";
import { useGSAP } from "@/lib/gsap";
import { animateSkills } from "@/animations/skillsAnimations";

const skills = [
  {
    name: "HTML5",
    category: "CORE TECHNOLOGY",
    Icon: SiHtml5,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    category: "CORE TECHNOLOGY",
    Icon: SiCss,
    color: "#1572B6",
  },
  {
    name: "Bootstrap",
    category: "STYLING",
    Icon: SiBootstrap,
    color: "#7952B3",
  },
  {
    name: "Tailwind CSS",
    category: "STYLING",
    Icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "JavaScript",
    category: "PROGRAMMING",
    Icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "React",
    category: "FRAMEWORK & LIBRARY",
    Icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    category: "FRAMEWORK & LIBRARY",
    Icon: SiNextdotjs,
    color: "#000000",
  },
  {
    name: "Sass",
    category: "STYLING",
    Icon: SiSass,
    color: "#CC6699",
  },
  {
    name: "MUI",
    category: "UI LIBRARY",
    Icon: SiMui,
    color: "#007FFF",
  },
  {
    name: "Git",
    category: "TOOLS",
    Icon: SiGit,
    color: "#F05032",
  },
  {
    name: "GitHub",
    category: "TOOLS",
    Icon: SiGithub,
    color: "#181717",
  },
  {
    name: "Supabase",
    category: "BACKEND PLATFORM",
    Icon: SiSupabase,
    color: "#3FCF8E",
  },
  {
    name: "Netlify",
    category: "DEPLOYMENT",
    Icon: SiNetlify,
    color: "#00C7B7",
  },
  {
    name: "GSAP",
    category: "ANIMATION",
    Icon: SiGsap,
    color: "#88CE02",
  },
  {
    name: "Zustand",
    category: "STATE MANAGEMENT",
    Icon: FaPaw,
    color: "#443E38",
  },
  {
    name: "Figma",
    category: "DESIGN TOOL",
    Icon: SiFigma,
    color: "#F24E1E",
  },
]

export default function Skills() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      animateSkills(sectionRef.current)
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section"
    >
      <div className="skills-stage">
        <div className="skills-header">
          <span className="skills-eyebrow">
            03 — WHAT I WORK WITH
          </span>

          <h2 className="skills-heading">
            My <span>Skills.</span>
          </h2>
        </div>

        <div className="skills-background-text">
          SKILLS
        </div>

        <div className="skills-world">
          {skills.map((skill) => {
            const Icon = skill.Icon

            return (
              <div
                key={skill.name}
                className="skills-skill"
              >
                <div className="skills-skill-icon">
                  <Icon
                    style={{ color: skill.color }}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="skills-skill-name">
                  {skill.name}
                </h3>

                <span className="skills-skill-category">
                  {skill.category}
                </span>
              </div>
            )
          })}
        </div>

        <div className="skills-progress">
          <span className="skills-progress-count">
            01 / 16
          </span>

          <div className="skills-progress-line">
            <div className="skills-progress-fill" />
          </div>

          <span className="text-[10px] font-bold tracking-widest text-muted">
            EXPLORE
          </span>
        </div>
      </div>
    </section>
  )
}
