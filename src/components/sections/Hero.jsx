'use client'

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { animateHero } from "@/animations/heroAnimations";
import { SiGithub, SiInstagram, SiTelegram, SiGmail, } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

export default function Hero() {
  const container = useRef(null)
  const heroControls = useRef(null)

  useGSAP(
    () => {
      heroControls.current = animateHero(container.current)
    },
    { scope: container }
  )

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section
      id="home"
      ref={container}
      className="hero-section"
      onPointerMove={(event) =>
        heroControls.current?.onPointerMove(event)
      }
      onPointerLeave={() =>
        heroControls.current?.onPointerLeave()
      }
    >
      <header className="hero-header hero-label">
        <a
          href="#home"
          className="hero-logo"
          onClick={(event) =>
            scrollToSection(event, "home")
          }
        >
          ARSHIYA.
        </a>

        <span className="hero-edition">
          PORTFOLIO — 2026
        </span>
      </header>

      <div className="hero-background-name">
        <h1 className="hero-name">ARSHIYA</h1>
      </div>

      <div className="hero-main">
        <div className="hero-portrait">
          <Image
            src="/images/portrait.png"
            alt="Portrait of Arshiya"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-contain object-bottom"
          />
        </div>

        <div className="hero-content">
          <span className="hero-role">
            FRONT-END DEVELOPER
          </span>

          <h2 className="hero-title">
            I build modern digital experiences.
          </h2>

          <p className="hero-description">
            Creating responsive, interactive and
            user-friendly web experiences.
          </p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="hero-button hero-button-primary"
              onClick={(event) =>
                scrollToSection(event, "projects")
              }
            >
              View my work <span>↗</span>
            </a>

            <a
              href="#contact"
              className="hero-link"
              onClick={(event) =>
                scrollToSection(event, "contact")
              }
            >
              Get in touch
            </a>
          </div>
        </div>

        <aside className="hero-card">
          <nav className="hero-card-nav">
            <a
              href="#projects"
              onClick={(event) =>
                scrollToSection(event, "projects")
              }
            >
              Work
            </a>

            <a
              href="#about"
              onClick={(event) =>
                scrollToSection(event, "about")
              }
            >
              About
            </a>

            <a
              href="#skills"
              onClick={(event) =>
                scrollToSection(event, "skills")
              }
            >
              Skills
            </a>

            <a
              href="#contact"
              onClick={(event) =>
                scrollToSection(event, "contact")
              }
            >
              Contact
            </a>
          </nav>

          <div className="hero-card-content">
            <span className="hero-card-eyebrow">
              A LITTLE ABOUT ME
            </span>

            <h3 className="hero-card-title">
              Hi, I'm Arshiya. I build modern websites
              with a focus on design, interaction and
              user experience.
            </h3>

            <div className="hero-socials">
              <span className="hero-card-label">
                LET'S CONNECT
              </span>

              <div className="hero-social-list">
                <a
                  href="https://github.com/Arshiya7-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hero-social hero-social-github"
                >
                  <SiGithub />
                </a>

                <a
                  href="https://www.instagram.com/arshiya_dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hero-social hero-social-instagram"
                >
                  <SiInstagram />
                </a>

                <a
                  href="https://www.linkedin.com/in/arshiya-hasani/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hero-social hero-social-linkedin"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://t.me/Aries07Ha"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="hero-social hero-social-telegram"
                >
                  <SiTelegram />
                </a>

                <a
                  href="mailto:arshiya.hasanii1386@gmail.com"
                  aria-label="Gmail"
                  className="hero-social hero-social-gmail"
                >
                  <SiGmail />
                </a>
              </div>
            </div>

            <a
              href="https://github.com/Arshiya7-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-card-button"
            >
              Explore my projects
              <span>↗</span>
            </a>
          </div>

          <span className="hero-card-footer">
            FRONT-END DEVELOPMENT · 2026
          </span>
        </aside>
      </div>
    </section>
  )
}