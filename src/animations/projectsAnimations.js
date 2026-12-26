
import { gsap } from "@/lib/gsap";

export function animateProjects(section) {
    if (!section) return;

    const viewport = section.querySelector(".projects-viewport");
    const headingWrap = section.querySelector(".projects-heading-wrap");
    const heading = section.querySelector(".projects-heading");
    const eyebrow = section.querySelector(".projects-eyebrow");
    const track = section.querySelector(".projects-track");

    const cards = gsap.utils.toArray(
        section.querySelectorAll(".project-card")
    );

    const progressFill = section.querySelector(".projects-progress-fill");
    const progressCount = section.querySelector(".projects-progress-count");

    if (!viewport || !headingWrap || !heading || !track || !cards.length) {
        return;
    }

    const getFinalTrackX = () => {
        const viewportWidth = viewport.clientWidth;
        const trackWidth = track.scrollWidth;
        const lastCard = cards[cards.length - 1];

        return (
            (viewportWidth - lastCard.offsetWidth) / 2 -
            (trackWidth - lastCard.offsetWidth)
        );
    };

    const getHeadingPosition = () => {
        const viewportWidth = viewport.clientWidth;
        const viewportHeight = viewport.clientHeight;

        const headingWidth = headingWrap.offsetWidth;
        const headingHeight = headingWrap.offsetHeight;

        const leftOffset = window.innerWidth < 768 ? 20 : 36;
        const topOffset = window.innerWidth < 768 ? 24 : 30;

        return {
            x:
                -viewportWidth / 2 +
                leftOffset +
                headingWidth / 2 -
                25,

            y:
                -viewportHeight / 2 +
                topOffset +
                headingHeight / 2 -
                40,
        };
    };

    gsap.set(headingWrap, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: "center center",
    });

    gsap.set(eyebrow, {
        autoAlpha: 1,
        y: 0,
    });

    gsap.set(track, {
        x: () => viewport.clientWidth,
    });

    gsap.set(cards, {
        autoAlpha: 1,
        scale: 1,
    });

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",

            end: () => {
                const horizontalDistance =
                    viewport.clientWidth - getFinalTrackX();

                return `+=${horizontalDistance + window.innerHeight * 1.3}`;
            },

            pin: viewport,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,

            onUpdate: (self) => {
                if (progressFill) {
                    gsap.set(progressFill, {
                        scaleX: self.progress,
                    });
                }

                if (progressCount) {
                    const current = Math.min(
                        cards.length,
                        Math.max(1, Math.ceil(self.progress * cards.length))
                    );

                    progressCount.textContent =
                        `${String(current).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
                }
            },
        },
    });

    // 1. کوچک شدن تیتر در مرکز صفحه

    timeline.to(
        heading,
        {
            fontSize: "35px",
            duration: 1.4,
            ease: "power2.inOut",
        },
        0
    );

    // 2. محو شدن متن بالای تیتر

    timeline.to(
        eyebrow,
        {
            autoAlpha: 0,
            y: -8,
            duration: 0.4,
            ease: "power1.out",
        },
        0.8
    );

    // 3. انتقال تیتر کوچک‌شده به موقعیت نهایی

    timeline.to(
        headingWrap,
        {
            x: () => getHeadingPosition().x,
            y: () => getHeadingPosition().y,
            duration: 1,
            ease: "power3.inOut",
        },
        1.4
    );

    // 4. حرکت کارت‌ها از راست به چپ

    timeline.to(
        track,
        {
            x: () => getFinalTrackX(),
            duration: cards.length * 1.15,
            ease: "none",
        },
        2.4
    );

    return timeline;
}
