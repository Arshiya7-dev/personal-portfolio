'use client'

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { initCustomCursor } from "@/animations/cursorAnimations";

export default function CustomCursor() {
    const cursorRef = useRef(null)

    useGSAP(
        () => {
            return initCustomCursor(cursorRef.current);
        },
        { scope: cursorRef }
    )

    return (
        <div
            ref={cursorRef}
            className="custom-cursor"
            aria-hidden="true"
        >
            <span className="custom-cursor__blob">
                <span className="custom-cursor__dot" />
            </span>

            <span className="custom-cursor__label" />
        </div>
    )
}
