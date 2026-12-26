'use client'

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { animateAbout } from "@/animations/aboutAnimations";

const aboutCards = [
  {
    number: "01",
    title: "Who I Am",
    subtitle: "A little about the person behind the code.",
    description:
      "Hey, I'm Arshia Hasani, a developer based in Tehran, Iran. I'm passionate about programming, music, and exploring creative ideas. I enjoy learning new things and turning ideas into reality.",
    details: "20 Years Old · Tehran, Iran · Code & Music",
    position: "left",
    theme: "light",
  },
  {
    number: "02",
    title: "What I Do",
    subtitle: "Turning ideas into interactive experiences.",
    description:
      "I'm a Front-End Developer focused on building modern, responsive, and user-friendly web experiences. I enjoy bringing designs to life through clean code, thoughtful interactions, and attention to detail.",
    details: "HTML · CSS · JavaScript · React",
    position: "right",
    theme: "orange",
  },
  {
    number: "03",
    title: "My Learning Journey",
    subtitle: "Every journey starts with a first line of code.",
    description:
      "My journey began when I was introduced to instructor Parsa Ghorbanian through my uncle. I joined Parnian Coding Academy and enrolled in the Artemis course. Over nearly 11 months, I learned Front-End development from HTML and CSS to JavaScript and React, building several projects along the way.",
    details: "Parnian Academy · Artemis · Nearly 11 Months",
    position: "left",
    theme: "dark",
  },
  {
    number: "04",
    title: "Where I'm Heading",
    subtitle: "Still at the beginning. Ready for what's next.",
    description:
      "I'm currently focused on growing as a developer, strengthening my skills, and building portfolio projects. I believe the best way to improve is by creating, experimenting, and learning from every challenge.",
    details: "Learning · Building · Growing",
    position: "right",
    theme: "light",
  },
];

export default function About() {
  const sectionRef = useRef(null)

  useGSAP(() => animateAbout(sectionRef.current), { scope: sectionRef })

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="about-intro">
        <div className="about-heading-wrap">
          <span className="about-eyebrow">02 — GET TO KNOW ME</span>

          <h2 className="about-heading">
            A little about
            <br />
            <span>who I am.</span>
          </h2>
        </div>
      </div>

      <div className="about-journey">
        <svg className="about-journey-line" aria-hidden="true">
          <path className="about-journey-path" d="" />
        </svg>

        <div className="about-cards">
          {aboutCards.map((card) => (
            <article
              key={card.number}
              className={`about-card about-card--${card.position} about-card--${card.theme}`}
            >
              <span className="about-card-number">{card.number}</span>
              <h3 className="about-card-title">{card.title}</h3>
              <span className="about-card-subtitle">{card.subtitle}</span>
              <p className="about-card-description">{card.description}</p>
              <div className="about-card-details">{card.details}</div>
              <span className="about-card-arrow">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}