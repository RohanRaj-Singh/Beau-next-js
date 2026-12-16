'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { ANNOUNCEMENTS } from '@/data/site';
import { EASE } from '@/lib/motion';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative z-[60] overflow-hidden bg-espresso py-2.5 text-cream">
      <div className="shell flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="text-center text-[0.6rem] font-medium uppercase tracking-wide sm:text-[0.65rem]"
          >
            {ANNOUNCEMENTS[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
