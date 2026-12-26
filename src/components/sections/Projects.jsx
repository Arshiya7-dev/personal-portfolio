'use client'

import { useRef } from "react";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { useGSAP } from "@/lib/gsap";
import { animateProjects } from "@/animations/projectsAnimations";

const projects = [
    {
        number: "01",
        name: "Velqor Admin Panel",
        category: "ADMIN DASHBOARD",
        description:
            "A modern admin dashboard featuring responsive layouts, analytics, and powerful management interfaces.",
        technologies: ["Next.js", "MUI", "Zustand", "Tailwind CSS"],
        image: "/images/projects/velqor.png",
        github: "https://github.com/Arshiya7-dev/velqor-admin-panel",
    },
    {
        number: "02",
        name: "Nova Store",
        category: "E-COMMERCE",
        description:
            "A modern fashion shopping experience with product collections, wishlist, cart, and user authentication.",
        technologies: ["Next.js", "React", "Zustand", "Supabase"],
        image: "/images/projects/nova-store.png",
        github: "https://github.com/Arshiya7-dev/Nova-Store",
    },
    {
        number: "03",
        name: "Neon Space Runner",
        category: "BROWSER GAME",
        description:
            "An endless space runner where players dodge obstacles, collect stars, and face an increasingly challenging journey.",
        technologies: ["JavaScript", "Tailwind CSS"],
        image: "/images/projects/space-runner.png",
        github: "https://github.com/Arshiya7-dev/neon-space-runner",
    },
    {
        number: "04",
        name: "EventFlow",
        category: "EVENT LANDING PAGE",
        description:
            "A responsive event and conference landing page featuring speaker profiles, schedules, and sponsor sections.",
        technologies: ["HTML", "Tailwind CSS"],
        image: "/images/projects/eventflow.png",
        github: "https://github.com/Arshiya7-dev/eventflow-tailwind",
    },
    {
        number: "05",
        name: "To-Do List",
        category: "PRODUCTIVITY APP",
        description:
            "A task management application with task creation, editing, completion tracking, filtering, and undoable deletion.",
        technologies: ["JavaScript", "Tailwind CSS"],
        image: "/images/projects/todo-list.png",
        github: "https://github.com/Arshiya7-dev/To-Do-List",
    },
    {
        number: "06",
        name: "Calculator",
        category: "WEB APPLICATION",
        description:
            "A custom-designed calculator inspired by a blacksmith's forge, with keyboard support and chained calculations.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "/images/projects/calculator.png",
        github: "https://github.com/Arshiya7-dev/calculator",
    },
    {
        number: "07",
        name: "XO",
        category: "BROWSER GAME",
        description:
            "A two-player Tic Tac Toe game with animated moves, automatic win detection, and a hand-drawn visual style.",
        technologies: ["JavaScript", "Tailwind CSS"],
        image: "/images/projects/xo.png",
        github: "https://github.com/Arshiya7-dev/XO",
    },
    {
        number: "08",
        name: "Dice Duel",
        category: "BROWSER GAME",
        description:
            "A two-player dice game featuring 3D dice animations, bonus turns, and a competitive scoring system.",
        technologies: ["JavaScript", "Tailwind CSS"],
        image: "/images/projects/dice-duel.png",
        github: "https://github.com/Arshiya7-dev/Dice",
    },
]

export default function Projects() {
    const sectionRef = useRef(null)

    useGSAP(
        () => {
            animateProjects(sectionRef.current)
        },
        { scope: sectionRef }
    )

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="projects-section"
            aria-label="Selected projects"
        >
            <div className="projects-viewport">
                <div className="projects-glow projects-glow--top" />
                <div className="projects-glow projects-glow--bottom" />

                <div className="projects-background-text" aria-hidden="true">
                    WORK
                </div>

                <header className="projects-heading-wrap">
                    <p className="projects-eyebrow">
                        A SELECTION OF MY WORK
                    </p>

                    <h2 className="projects-heading">
                        Selected <span>Projects.</span>
                    </h2>
                </header>

                <div className="projects-track">
                    {projects.map((project) => (
                        <article
                            key={project.number}
                            className="project-card"
                            style={{
                                "--project-image": `url("${project.image}")`,
                            }}
                        >
                            <div className="project-card-background" />

                            <div className="project-card-content">
                                <div className="project-card-top">
                                    <span className="project-number">
                                        {project.number} / 08
                                    </span>

                                    <span className="project-category">
                                        {project.category}
                                    </span>
                                </div>

                                <div className="project-image-frame">
                                    <Image
                                        src={project.image}
                                        alt={`${project.name} project preview`}
                                        fill
                                        sizes="(max-width: 768px) 86vw, 850px"
                                        className="project-preview-image"
                                    />
                                </div>

                                <div className="project-card-info">
                                    <div className="project-card-details">
                                        <div className="project-card-text">
                                            <h3 className="project-title">
                                                {project.name}
                                            </h3>

                                            <p className="project-description">
                                                {project.description}
                                            </p>
                                        </div>

                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-github-link"
                                            data-cursor="view"
                                            data-cursor-text="VIEW"
                                            aria-label={`View ${project.name} on GitHub`}
                                            title="View on GitHub"
                                        >
                                            <FiArrowUpRight />
                                        </a>
                                    </div>

                                    <div className="project-technologies">
                                        {project.technologies.map(
                                            (technology) => (
                                                <span
                                                    key={technology}
                                                    className="project-tech"
                                                >
                                                    {technology}
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="projects-footer">
                    <span className="projects-scroll-hint">
                        SCROLL TO EXPLORE
                    </span>

                    <div className="projects-progress">
                        <div className="projects-progress-line">
                            <div className="projects-progress-fill" />
                        </div>

                        <span className="projects-progress-count">
                            01 / 08
                        </span>
                    </div>

                    <span className="projects-footer-label">
                        DESIGNED & BUILT BY ARSHIYA
                    </span>
                </div>
            </div>
        </section>
    )
}