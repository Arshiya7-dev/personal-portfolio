'use client'

import { useRef, useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiArrowUpRight, FiMail, } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaInstagram, FaTelegramPlane, } from "react-icons/fa";
import { useGSAP } from "@/lib/gsap";
import { animateContact } from "@/animations/contactAnimations";

const CONTACT_EMAIL = "arshiya.hasanii1386@gmail.com"

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Arshiya7-dev",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arshiya-hasani/",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/arshiya_dev",
    icon: FaInstagram,
  },
  {
    label: "Telegram",
    href: "https://t.me/Aries07Ha",
    icon: FaTelegramPlane,
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [email, setEmail] = useState("")

  useGSAP(
    () => {
      animateContact(sectionRef.current);
    },
    { scope: sectionRef }
  )

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent("Portfolio Contact")
    const body = encodeURIComponent(
      `Hi Arshiya,\n\nI'd like to get in touch with you.\n\nMy email: ${email}\n\n`
    )

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-section"
      aria-label="Contact"
    >
      <div className="contact-grid">

        <div className="contact-card contact-card--content">

          <div className="contact-top">
            <span className="contact-eyebrow">
              HAVE AN IDEA? LET'S MAKE IT REAL.
            </span>

            <span className="contact-index">
              05 / CONTACT
            </span>
          </div>

          <div className="contact-main">
            <h2 className="contact-heading">
              Your next website
              <br />
              starts with <span>one</span>
              <br />
              <span>short email.</span>
            </h2>

            <p className="contact-description">
              Have a project in mind, an opportunity to share,
              or simply want to say hello? I'd love to hear from you.
            </p>

            <div className="contact-email-display">
              <FiMail className="contact-email-icon" />

              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>

              <FiArrowUpRight className="contact-email-arrow" />
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <label
                htmlFor="contact-email"
                className="contact-input-label"
              >
                YOUR EMAIL ADDRESS
              </label>

              <div className="contact-input-wrap">
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />

                <button
                  type="submit"
                  className="contact-submit"
                >
                  <span>Send an Email</span>

                  <span className="contact-submit-icon">
                    <FiArrowRight />
                  </span>
                </button>
              </div>

              <p className="contact-form-note">
                Your email app will open with a ready-to-send message.
              </p>
            </form>
          </div>

          <div className="contact-bottom">
            <div className="contact-availability">
              <span className="contact-status-dot" />

              <div>
                <span>AVAILABLE FOR OPPORTUNITIES</span>
                <small>Let's build something great together.</small>
              </div>
            </div>

            <div className="contact-socials">
              {socials.map((social) => {
                const Icon = social.icon

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <Icon />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="contact-card contact-card--portrait">

          <div className="contact-portrait-background" />

          <Image
            src="/images/contact-portrait.jpeg"
            alt="Arshiya Hasani"
            fill
            sizes="(max-width: 767px) 100vw, 45vw"
            className="contact-portrait-image"
          />

          <div className="contact-portrait-overlay">
            <span>ARSHIYA HASANI</span>
            <span>FRONT-END DEVELOPER</span>
          </div>

          <span className="contact-portrait-mark">
            AR.
          </span>
        </div>

      </div>
    </section>
  )
}