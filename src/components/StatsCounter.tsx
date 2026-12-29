"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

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
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span
      ref={ref}
      className="text-3xl font-bold tabular-nums text-white sm:text-4xl md:text-5xl"
    >
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="bg-brand-navy-900">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 text-center sm:gap-8 sm:py-16 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center gap-2"
          >
            <Counter value={stat.value} suffix={stat.suffix} />
            <span className="text-xs leading-5 text-white/70 sm:text-sm">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}