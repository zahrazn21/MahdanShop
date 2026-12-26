"use client";

import { useEffect, useRef } from "react";

const COUNT = 50;
const random = (min: number, max: number) => min + Math.random() * (max - min);

export default function BackgroundStars() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const stars = Array.from({ length: COUNT }, () => {
      const star = document.createElement("span");
      star.textContent = "✦";
      const glow =
        Math.random() < 0.5
          ? "0 0 4px #fff,0 0 10px #fff,0 0 20px #fff,0 0 32px #fff"
          : "0 0 4px #fff,0 0 10px #f472b6,0 0 18px #ec4899";

      star.style.cssText = `position:absolute;opacity:0;color:#fff;text-shadow:${glow}`;
      container.appendChild(star);

      const move = (delay = 0) => {
        star.style.left = `${random(0, 100)}%`;
        star.style.top = `${random(0, 100)}%`;
        star.style.fontSize = `${random(10, 22)}px`;

        const x = random(-120, 120);
        const y = random(-150, 60);

        star.animate(
          [
            { transform: "translate(0, 0) scale(0) rotate(0deg)", opacity: 0 },
            {
              transform: `translate(${x / 2}px, ${y / 2}px) scale(1.2) rotate(120deg)`,
              opacity: 1,
            },
            {
              transform: `translate(${x}px, ${y}px) scale(0) rotate(240deg)`,
              opacity: 0,
            },
          ],
          { duration: random(4000, 8000), delay, easing: "ease-in-out" },
        ).onfinish = () => move();
      };

      move(random(0, 4000));
      return star;
    });

    return () => {
      stars.forEach((star) => {
        star.getAnimations().forEach((animation) => animation.cancel());
        star.remove();
      });
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    />
  );
}
