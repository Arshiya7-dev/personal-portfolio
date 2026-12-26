
import { gsap } from "@/lib/gsap";

export function animateSkills(section) {
  if (!section) return;

  const stage = section.querySelector(".skills-stage");
  const world = section.querySelector(".skills-world");

  const items = gsap.utils.toArray(
    section.querySelectorAll(".skills-skill")
  );

  const progressFill = section.querySelector(".skills-progress-fill");
  const progressCount = section.querySelector(".skills-progress-count");

  if (!stage || !world || !items.length) return;

  const positions = [
    { x: 0.32, y: 0.20 },
    { x: -0.30, y: -0.18 },
    { x: 0.30, y: -0.16 },
    { x: -0.32, y: 0.18 },
    { x: 0.22, y: -0.20 },
    { x: -0.22, y: 0.20 },
    { x: 0.32, y: 0.05 },
    { x: -0.32, y: -0.05 },
    { x: 0.25, y: 0.18 },
    { x: -0.25, y: -0.18 },
    { x: 0.20, y: -0.20 },
    { x: -0.20, y: 0.20 },
    { x: 0.30, y: -0.10 },
    { x: -0.30, y: 0.10 },
    { x: 0.22, y: 0.18 },
    { x: -0.22, y: -0.18 },
  ];

  const isMobile = () => window.innerWidth < 768;

  const getPosition = (index) => {
    const point = positions[index % positions.length];

    const width = stage.clientWidth;
    const height = stage.clientHeight;

    const horizontalLimit = isMobile() ? 0.22 : 0.32;
    const verticalLimit = isMobile() ? 0.14 : 0.20;

    return {
      x: (point.x / 0.32) * horizontalLimit * width,
      y: (point.y / 0.20) * verticalLimit * height,
    };
  };

  const setInitialPositions = () => {
    gsap.set(items, {
      xPercent: -50,
      yPercent: -50,

      x: (index) => getPosition(index).x,
      y: (index) => getPosition(index).y,

      scale: 0.55,
      autoAlpha: 0,

      force3D: false,
      transformOrigin: "center center",
    });
  };

  setInitialPositions();

  gsap.set(world, {
    x: 0,
    y: 0,
    force3D: false,
  });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: "top top",

      end: () =>
        `+=${items.length * (isMobile() ? 520 : 700)}`,

      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,

      onRefresh: () => {
        setInitialPositions();
      },

      onUpdate: (self) => {
        if (progressFill) {
          gsap.set(progressFill, {
            scaleX: self.progress,
          });
        }

        if (progressCount) {
          const current = Math.min(
            items.length,
            Math.floor(self.progress * items.length) + 1
          );

          progressCount.textContent =
            `${String(current).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
        }
      },
    },
  });

  items.forEach((item, index) => {
    const position = index * 1.6;

    const target = () => getPosition(index);

    // حرکت دوربین به سمت مهارت
    timeline.to(
      world,
      {
        x: () => -target().x,
        y: () => -target().y,
        duration: 1,
        ease: "none",
        force3D: false,
      },
      position
    );

    // نزدیک شدن آیکون و نمایش اطلاعات
    timeline.to(
      item,
      {
        scale: 1,
        autoAlpha: 1,
        duration: 0.9,
        ease: "none",
        force3D: false,
      },
      position
    );

    // عبور از آیکون
    timeline.to(
      item,
      {
        scale: 1.25,
        autoAlpha: 0,
        duration: 0.6,
        ease: "none",
        force3D: false,
      },
      position + 1
    );
  });

  return timeline;
}
