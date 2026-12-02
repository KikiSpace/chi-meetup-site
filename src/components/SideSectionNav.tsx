'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface SideSection {
  id: string;
  label: string;
}

/**
 * Plain text table of contents pinned to the left of the page on wide screens.
 * Highlights the section currently in view.
 */
export function SideSectionNav({ sections }: { sections: SideSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? '');
  // Section the reader just clicked; honoured at the page bottom, where short final
  // sections can't scroll to the top of the viewport.
  const clicked = useRef<string | null>(null);

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const clickedEl = clicked.current ? document.getElementById(clicked.current) : null;
        const clickedVisible =
          clickedEl && clickedEl.getBoundingClientRect().top < window.innerHeight;
        setActive(clickedVisible ? clicked.current! : sections[sections.length - 1]?.id ?? '');
        return;
      }
      // The active section is the last one whose top has passed 30% of the viewport.
      const line = window.innerHeight * 0.3;
      let current = sections[0]?.id ?? '';
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    // Any manual scrolling input clears the remembered click.
    const clearClicked = () => {
      clicked.current = null;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('wheel', clearClicked, { passive: true });
    window.addEventListener('touchmove', clearClicked, { passive: true });
    window.addEventListener('keydown', clearClicked);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('wheel', clearClicked);
      window.removeEventListener('touchmove', clearClicked);
      window.removeEventListener('keydown', clearClicked);
    };
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="hidden xl:block fixed top-32 left-[max(1.5rem,calc(50%-36rem))] w-48"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">On this page</p>
      <ul className="space-y-2 border-l border-border">
        {sections.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => {
                  clicked.current = id;
                  setActive(id);
                }}
                className={`block -ml-px pl-3 border-l text-sm transition-colors ${
                  isActive
                    ? 'border-foreground text-foreground font-medium'
                    : 'border-transparent text-secondary hover:text-foreground'
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
