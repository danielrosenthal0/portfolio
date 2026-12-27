"use client";

import { useEffect } from "react";

export default function CursorGlassEffect() {
  useEffect(() => {
    // Listen on the document so elements added after load (e.g. switched project cards) work too
    const updatePosition = (event: PointerEvent) => {
      let element = (event.target as Element).closest<HTMLElement>(".glass-button, .hover-glass");
      while (element) {
        const rect = element.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        element.style.setProperty("--mx", `${x}%`);
        element.style.setProperty("--my", `${y}%`);
        element = element.parentElement?.closest<HTMLElement>(".glass-button, .hover-glass") ?? null;
      }
    };

    document.addEventListener("pointermove", updatePosition);
    return () => document.removeEventListener("pointermove", updatePosition);
  }, []);

  return null;
}
