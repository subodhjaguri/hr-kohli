'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

export default function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/^([0-9.,]+)(.*)$/);
    if (!match) return;
    const target = Number(match[1].replace(/,/g, ''));
    const suffix = match[2] || '';
    if (Number.isNaN(target)) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        const rounded = target >= 1000 ? Math.round(v / 100) * 100 : Math.round(v);
        setDisplay(rounded.toLocaleString('en-IN') + suffix);
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}
