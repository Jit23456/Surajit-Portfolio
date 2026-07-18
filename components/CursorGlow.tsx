"use client";

import { useEffect, useRef, useState } from "react";

export default function CursorGlow() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) setEnabled(true);
    else return;

    let rx = 0, ry = 0, dx = 0, dy = 0;
    const onMove = (e: MouseEvent) => {
      dx = e.clientX;
      dy = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate(${dx}px, ${dy}px)`;
      }
    };
    let raf = 0;
    const loop = () => {
      rx += (dx - rx) * 0.14;
      ry += (dy - ry) * 0.14;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[60] -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent mix-blend-screen"
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[59] -ml-5 -mt-5 h-10 w-10 rounded-full border border-primary/60 mix-blend-screen"
        style={{ boxShadow: "0 0 30px 4px rgba(124,58,237,0.35)" }}
      />
    </>
  );
}
