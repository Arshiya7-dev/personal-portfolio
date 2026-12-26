import { gsap } from "@/lib/gsap";

export function initCustomCursor(cursor) {
    // Check device capabilities
    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) {
        return;
    }

    const blob = cursor.querySelector(".custom-cursor__blob");
    const label = cursor.querySelector(".custom-cursor__label");

    // Hide the default cursor only when our cursor is active
    document.documentElement.classList.add("has-custom-cursor");

    gsap.set(cursor, {
        x: -100,
        y: -100,
        xPercent: -50,
        yPercent: -50,
    });

    // Smooth elastic movement
    const moveX = gsap.quickTo(cursor, "x", {
        duration: 0.65,
        ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
        duration: 0.65,
        ease: "power3.out",
    });

    // Liquid deformation
    const rotate = gsap.quickTo(blob, "rotation", {
        duration: 0.45,
        ease: "power2.out",
    });

    const stretchX = gsap.quickTo(blob, "scaleX", {
        duration: 0.35,
        ease: "power2.out",
    });

    const stretchY = gsap.quickTo(blob, "scaleY", {
        duration: 0.35,
        ease: "power2.out",
    });

    let previousX = 0;
    let previousY = 0;
    let previousTime = 0;
    let clickTimer;

    function handlePointerMove(event) {
        const currentX = event.clientX;
        const currentY = event.clientY;
        const currentTime = performance.now();

        const deltaTime = Math.max(currentTime - previousTime, 1);
        const deltaX = currentX - previousX;
        const deltaY = currentY - previousY;

        const speed =
            Math.hypot(deltaX, deltaY) / deltaTime;

        const velocity = Math.min(speed / 1.5, 0.4);

        moveX(currentX);
        moveY(currentY);

        // Stretch in the direction of movement
        rotate(
            (Math.atan2(deltaY, deltaX) * 180) / Math.PI
        );

        stretchX(1 + velocity);
        stretchY(1 - velocity * 0.35);

        previousX = currentX;
        previousY = currentY;
        previousTime = currentTime;
    }

    function handlePointerOver(event) {
        const target = event.target.closest(
            "a, button, [data-cursor='view']"
        );

        if (!target) return;

        cursor.classList.add("is-hovering");

        const cursorText = target.dataset.cursorText;

        if (cursorText) {
            label.textContent = cursorText;
            cursor.classList.add("has-label");
        } else {
            label.textContent = "";
            cursor.classList.remove("has-label");
        }
    }

    function handlePointerOut(event) {
        const target = event.target.closest(
            "a, button, [data-cursor='view']"
        );

        if (!target) return;

        if (
            event.relatedTarget &&
            target.contains(event.relatedTarget)
        ) {
            return;
        }

        cursor.classList.remove("is-hovering", "has-label");
        label.textContent = "";
    }

    function handleClick() {
        cursor.classList.add("is-clicking");

        clearTimeout(clickTimer);

        clickTimer = setTimeout(() => {
            cursor.classList.remove("is-clicking");
        }, 300);
    }

    function handlePointerLeave() {
        cursor.classList.add("is-hidden");
    }

    function handlePointerEnter() {
        cursor.classList.remove("is-hidden");
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);
    document.addEventListener("click", handleClick);
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("pointerenter", handlePointerEnter);

    // Cleanup
    return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerover", handlePointerOver);
        document.removeEventListener("pointerout", handlePointerOut);
        document.removeEventListener("click", handleClick);
        document.removeEventListener("pointerleave", handlePointerLeave);
        document.removeEventListener("pointerenter", handlePointerEnter);

        clearTimeout(clickTimer);

        document.documentElement.classList.remove(
            "has-custom-cursor"
        );
    };
}
