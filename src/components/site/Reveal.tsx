import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function Reveal({ children, delay = 0, y = 24, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({ to, duration = 1.6, suffix = "" }: { to: number; duration?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <span ref={ref}>
      {inView ? <Counter to={to} duration={duration} suffix={suffix} /> : `0${suffix}`}
    </span>
  );
}

function Counter({ to, duration, suffix }: { to: number; duration: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const start = performance.now();
  const tick = (now: number) => {
    if (!ref.current) return;
    const p = Math.min(1, (now - start) / (duration * 1000));
    const eased = 1 - Math.pow(1 - p, 3);
    ref.current.textContent = Math.round(to * eased).toLocaleString("de-DE") + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return <span ref={ref}>0{suffix}</span>;
}
