"use client";

import { useEffect } from "react";

const shapes = ["✦", "✧", "♥", "✦"];
const colors = ["#ec4899", "#f472b6", "#f3d4e9", "#ffffff"];
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function spawn(x: number, y: number, dx: number, dy: number, duration: number) {
  const star = document.createElement("span");
  star.textContent = pick(shapes);
  star.setAttribute("aria-hidden", "true");
  star.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    z-index: 9999;
    pointer-events: none;
    color: ${pick(colors)};
    font-size: ${12 + Math.random() * 14}px;
    text-shadow: 0 0 8px #f9a8d4, 0 0 14px #ec4899;
  `;
  document.body.appendChild(star);

  star.animate(
    [
      { transform: "translate(-50%, -50%) scale(0.3) rotate(0deg)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx / 2}px), calc(-50% + ${dy / 2}px)) scale(1.2) rotate(90deg)`, opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0) rotate(180deg)`, opacity: 0 },
    ],
    { duration, easing: "ease-out" },
  ).onfinish = () => star.remove();
}

export default function CursorSparkles() {
  useEffect(() => {
    let last = 0;
    let position: { x: number; y: number } | null = null;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      position = { x: e.clientX, y: e.clientY };

      if (e.timeStamp - last < 40) return;
      last = e.timeStamp;
      spawn(e.clientX, e.clientY, (Math.random() - 0.5) * 50, 40, 800);
    };

    const idle = window.setInterval(() => {
      if (!position || performance.now() - last < 200) return;

      const angle = Math.random() * Math.PI * 2;
      const radius = 25 + Math.random() * 25;
      spawn(
        position.x,
        position.y,
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        1000,
      );
    }, 180);

    const handleLeave = () => (position = null);

    window.addEventListener("pointermove", handleMove);
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      window.clearInterval(idle);
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return null;
}