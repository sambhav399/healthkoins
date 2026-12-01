'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@healthkoins/design/lib/utils';

export default function DataNavigation({
  items
}: {
  items: readonly { id: string; label: string }[];
}) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section) => section !== null);

    // Active section is the last one whose top has passed the upper third of the viewport.
    const updateActive = () => {
      const offset = window.innerHeight / 3;
      let current = sections[0]?.id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [items]);

  return (
    <nav className="body-navigation" aria-label="On this page">
      <p className="navigation-title">On this page</p>
      <ul className="navigation-list">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              className={cn(
                'navigation-link',
                activeId === item.id && 'active'
              )}
              aria-current={activeId === item.id ? 'location' : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
