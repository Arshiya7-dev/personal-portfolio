import { gsap } from "@/lib/gsap";

export function animateHero(container) {
  const select = gsap.utils.selector(container);

  const portrait = select(".hero-portrait")[0];

  const timeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  timeline
    .from(select(".hero-label"), {
      y: 25,
      opacity: 0,
      duration: 0.7,
    })
    .from(
      select(".hero-name"),
      {
        y: 80,
        opacity: 0,
        duration: 1,
      },
      "-=0.3"
    )
    .from(
      portrait,
      {
        y: 70,
        opacity: 0,
        scale: 0.94,
        duration: 1.1,
      },
      "-=0.7"
    )
    .from(
      select(".hero-content"),
      {
        y: 35,
        opacity: 0,
        duration: 0.8,
      },
      "-=0.6"
    )
    .from(
      select(".hero-card"),
      {
        x: 45,
        opacity: 0,
        duration: 0.9,
      },
      "-=0.6"
    );

  // Smooth mouse movement
  const moveX = gsap.quickTo(portrait, "x", {
    duration: 0.8,
    ease: "power3.out",
  });

  const moveY = gsap.quickTo(portrait, "y", {
    duration: 0.8,
    ease: "power3.out",
  });

  const rotateX = gsap.quickTo(portrait, "rotationX", {
    duration: 0.8,
    ease: "power3.out",
  });

  const rotateY = gsap.quickTo(portrait, "rotationY", {
    duration: 0.8,
    ease: "power3.out",
  });

  gsap.set(portrait, {
    transformPerspective: 1000,
    transformOrigin: "center bottom",
    transformStyle: "preserve-3d",
  });

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;

    const bounds = container.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    moveX(x * 24);
    moveY(y * 16);

    rotateY(x * 5);
    rotateX(y * -4);
  }

  function onPointerLeave() {
    moveX(0);
    moveY(0);

    rotateX(0);
    rotateY(0);
  }

  return {
    timeline,
    onPointerMove,
    onPointerLeave,
  };
}
