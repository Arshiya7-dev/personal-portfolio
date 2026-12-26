
import { gsap } from "@/lib/gsap";

export function animateContact(section) {
    if (!section) return;

    const contentCard = section.querySelector(".contact-card--content");
    const portraitCard = section.querySelector(".contact-card--portrait");

    const heading = section.querySelector(".contact-heading");
    const description = section.querySelector(".contact-description");
    const emailDisplay = section.querySelector(".contact-email-display");
    const form = section.querySelector(".contact-form");
    const bottom = section.querySelector(".contact-bottom");
    const portraitImage = section.querySelector(".contact-portrait-image");

    if (!contentCard || !portraitCard || !heading || !portraitImage) {
        return;
    }

    const introItems = [
        description,
        emailDisplay,
        form,
        bottom,
    ].filter(Boolean);

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
        },
    });

    gsap.set([contentCard, portraitCard], {
        autoAlpha: 0,
    });

    gsap.set(contentCard, {
        x: -65,
        y: 25,
    });

    gsap.set(portraitCard, {
        x: 65,
        y: 25,
    });

    gsap.set(heading, {
        autoAlpha: 0,
        y: 35,
    });

    gsap.set(introItems, {
        autoAlpha: 0,
        y: 22,
    });

    gsap.set(portraitImage, {
        scale: 1.12,
    });

    timeline
        .to(contentCard, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power3.out",
        })
        .to(
            portraitCard,
            {
                autoAlpha: 1,
                x: 0,
                y: 0,
                duration: 1.15,
                ease: "power3.out",
            },
            0.12
        )
        .to(
            portraitImage,
            {
                scale: 1,
                duration: 1.8,
                ease: "power2.out",
            },
            0.2
        )
        .to(
            heading,
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                ease: "power3.out",
            },
            0.55
        )
        .to(
            introItems,
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.13,
                ease: "power2.out",
            },
            0.9
        );

    return timeline;
}
