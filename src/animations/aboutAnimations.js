import { gsap } from "@/lib/gsap";

export function animateAbout(section) {
  if (!section) return;
  const q = gsap.utils.selector(section);
  const [intro] = q(".about-intro");
  const [wrap] = q(".about-heading-wrap");
  const [heading] = q(".about-heading");
  const [journey] = q(".about-journey");
  const [svg] = q(".about-journey-line");
  const [path] = q(".about-journey-path");
  const cards = q(".about-card");

  // ۱) تیتر: فقط با transform (بدون تغییر fontSize)
  gsap.set(wrap, { yPercent: -50 });
  gsap.set(heading, { transformOrigin: "50% 0%" });

  gsap
    .timeline({
      scrollTrigger: {
        trigger: intro,
        start: "top top",
        end: "+=400",
        pin: true,
        scrub: 0.3,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })
    .to(
      heading,
      {
        scale: () => 35 / parseFloat(getComputedStyle(heading).fontSize),
        ease: "power1.inOut",
      },
      0
    )
    .to(
      wrap,
      {
        y: () => 40 - (intro.offsetHeight - wrap.offsetHeight) / 2,
        ease: "power1.inOut",
      },
      0
    );

  // ۲) خط زیگزاگی
  let length = 0;
  let height = 0;
  let samples = [];
  const state = { progress: 0 };

  const draw = () => {
    const tipY = state.progress * height;
    const found = samples.find((s) => s.y >= tipY);
    const visible = state.progress >= 1 || !found ? length : found.length;
    path.style.strokeDashoffset = length - visible;
    path.style.opacity = state.progress > 0 ? 1 : 0;
  };

  const buildPath = () => {
    const width = journey.clientWidth;
    height = journey.clientHeight;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const points = [
      { x: width / 2, y: 0 },
      ...cards.map((card) => ({
        x: card.offsetLeft + card.offsetWidth / 2,
        y: card.offsetTop + card.offsetHeight / 2,
      })),
      { x: width / 2, y: height - 4 },
    ];

    const d = points.slice(1).reduce((result, point, i) => {
      const prev = points[i];
      const middle = (prev.y + point.y) / 2;
      return `${result} C ${prev.x} ${middle}, ${point.x} ${middle}, ${point.x} ${point.y}`;
    }, `M ${points[0].x} 0`);

    path.setAttribute("d", d);
    length = path.getTotalLength();
    path.style.strokeDasharray = length;
    samples = Array.from({ length: 301 }, (_, i) => {
      const at = (length * i) / 300;
      return { length: at, y: path.getPointAtLength(at).y };
    });
    draw();
  };

  gsap.to(state, {
    progress: 1,
    ease: "none",
    onUpdate: draw,
    scrollTrigger: {
      trigger: journey,
      start: "top 75%",
      end: "bottom 90%",
      scrub: 0.3,
      onRefresh: buildPath,
    },
  });
  buildPath();

  // ۳) کارت‌ها
  cards.forEach((card) => {
    const fromLeft = card.classList.contains("about-card--left");
    gsap.fromTo(
      card,
      { autoAlpha: 0, y: 50, rotate: fromLeft ? -3 : 3 },
      {
        autoAlpha: 1,
        y: 0,
        rotate: 0,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          end: "top 65%",
          scrub: 0.3,
        },
      }
    );
  });
}