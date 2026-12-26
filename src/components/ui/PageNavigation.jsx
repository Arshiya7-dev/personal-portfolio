'use client'

import { useEffect, useState } from "react";
import { FiArrowUp, FiArrowDown } from "react-icons/fi";

const sections = [
  { id: "home", number: "01", label: "Home" },
  { id: "about", number: "02", label: "About" },
  { id: "skills", number: "03", label: "Skills" },
  { id: "projects", number: "04", label: "Work" },
  { id: "contact", number: "05", label: "Contact" },
]

export default function PageNavigation() {
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    let ticking = false

    const updateNavigation = () => {
      const scrollPosition =
        window.scrollY + window.innerHeight * 0.4

      const sectionPositions = sections.map((section) => {
        const element = document.getElementById(section.id)

        return {
          ...section,
          top: element
            ? element.getBoundingClientRect().top + window.scrollY
            : null,
        }
      }).filter((section) => section.top !== null)

      if (sectionPositions.length === 0) {
        ticking = false
        return
      }

      let activeIndex = 0

      for (let i = 0; i < sectionPositions.length; i++) {
        if (scrollPosition >= sectionPositions[i].top) {
          activeIndex = i
        } else {
          break
        }
      }

      const currentSection = sectionPositions[activeIndex]
      const nextSection = sectionPositions[activeIndex + 1]

      setActiveSection(currentSection.id)

      let currentProgress = 1;

      if (nextSection) {
        const sectionDistance =
          nextSection.top - currentSection.top

        const sectionProgress =
          sectionDistance > 0
            ? Math.min(
              Math.max(
                (scrollPosition - currentSection.top) /
                sectionDistance,
                0
              ),
              1
            )
            : 0

        currentProgress =
          (activeIndex + sectionProgress) /
          (sectionPositions.length - 1)
      }

      setProgress(
        Math.min(Math.max(currentProgress, 0), 1)
      )

      ticking = false;
    }

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavigation)
        ticking = true
      }
    }

    updateNavigation()

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    })

    window.addEventListener("resize", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  const navigateTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    })
  }

  return (
    <>
      <nav
        className="page-navigation"
        aria-label="Page navigation"
      >
        <div className="page-navigation-track">
          <div
            className="page-navigation-fill"
            style={{
              transform: `scaleY(${progress})`,
            }}
          />
        </div>

        <div className="page-navigation-dots">
          {sections.map((section) => {
            const isActive = activeSection === section.id

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => navigateTo(section.id)}
                className={`page-navigation-dot ${isActive ? "is-active" : ""
                  }`}
                aria-label={`Go to ${section.label}`}
                aria-current={
                  isActive ? "location" : undefined
                }
                title={section.label}
              >
                {section.number}
              </button>
            )
          })}
        </div>
      </nav>

      <div className="page-scroll-controls">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          <FiArrowUp />
        </button>

        <button
          type="button"
          onClick={scrollToBottom}
          aria-label="Scroll to bottom"
          title="Go to bottom"
        >
          <FiArrowDown />
        </button>
      </div>
    </>
  )
}