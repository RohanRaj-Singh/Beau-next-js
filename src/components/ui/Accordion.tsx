'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useState } from 'react';

import { ChevronDown } from '@/components/ui/Icons';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

export interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const id = useId();

  return (
    <div className={cn('divide-y divide-espresso/10 border-y border-espresso/10', className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
              aria-expanded={isOpen}
              aria-controls={`${id}-panel-${index}`}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className="font-sans text-[0.7rem] font-medium uppercase tracking-wide text-espresso">
                {item.title}
              </span>
              <ChevronDown
                className={cn('h-4 w-4 shrink-0 text-taupe transition-transform duration-500', isOpen && 'rotate-180')}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-panel-${index}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-8 text-sm leading-relaxed text-taupe">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
