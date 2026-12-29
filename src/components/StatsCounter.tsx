"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

const stats = [
  { value: 12000, suffix: "+", label: "Happy patients" },
  { value: 15, suffix: "", label: "Years of experience" },
  { value: 8, suffix: "", label: "Expert specialists" },
  { value: 98, suffix: "%", label: "Patient satisfaction" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(0, value, {
      duration: prefersReduced ? 0 : 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="stat-number">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="stats-band">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-12 sm:gap-5 sm:py-16 md:grid-cols-4 lg:gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-tile">
            <Counter value={stat.value} suffix={stat.suffix} />
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
