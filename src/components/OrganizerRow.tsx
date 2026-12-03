'use client';

import React, { useId } from 'react';
import { NewTabHint } from './NewTabHint';

export interface OrganizerRowProps {
  name: string;
  affiliation: string;
  bio: string;
  photo?: string;
  homepage?: string;
  email?: string;
  /** 'row' puts the photo beside the text; 'stacked' puts it above (for narrow columns). */
  layout?: 'row' | 'stacked';
}

const linkClass =
  'rounded-sm hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground';

/**
 * Plain organizer list entry: round photo, name + affiliation, links.
 * The bio appears in a small pop-up when hovering or focusing "Bio" (tapping on touch
 * screens); Escape closes it. Screen readers get the bio as the button's description.
 */
export function OrganizerRow({ name, affiliation, bio, photo, homepage, email, layout = 'row' }: OrganizerRowProps) {
  const bioId = useId();

  const initials = name
    .split(/\s+/)
    .filter((part) => part.length > 1)
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

  return (
    <div className={layout === 'stacked' ? 'flex flex-col gap-4' : 'flex gap-5'}>
      {/* The name is right next to the photo, so the photo itself is decorative */}
      {photo ? (
        <img
          src={photo}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-14 h-14 rounded-full object-cover shrink-0"
        />
      ) : (
        <div
          className="w-14 h-14 rounded-full bg-surface border border-border shrink-0 flex items-center justify-center text-sm text-secondary"
          aria-hidden="true"
        >
          {initials}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="leading-snug text-base font-normal">
          <span className="font-semibold text-foreground">{name}</span>
          <span className="sr-only">, </span>
          <span className={`text-sm text-secondary ${layout === 'stacked' ? 'block mt-0.5' : 'ml-2'}`}>
            {affiliation}
          </span>
        </h3>

        <div className="text-xs text-secondary mt-2 flex gap-4">
          <span className="relative group/bio">
            <button
              type="button"
              aria-label={`Bio of ${name}`}
              aria-describedby={bioId}
              onKeyDown={(e) => {
                if (e.key === 'Escape') e.currentTarget.blur();
              }}
              className={`${linkClass} cursor-default`}
            >
              Bio
            </button>
            {/* pt-2 (not mt-2) keeps the pointer inside the group while moving onto the pop-up */}
            <span className="absolute left-0 top-full z-20 pt-2 w-80 max-w-[calc(100vw-3rem)] invisible opacity-0 transition-opacity group-hover/bio:visible group-hover/bio:opacity-100 group-focus-within/bio:visible group-focus-within/bio:opacity-100">
              <span
                id={bioId}
                role="tooltip"
                className="block rounded-md border border-border bg-background p-4 text-sm text-foreground leading-relaxed shadow-sm"
              >
                {bio}
              </span>
            </span>
          </span>
          {homepage && (
            <a href={homepage} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <span aria-hidden="true">Website</span>
              <span className="sr-only">{name}&rsquo;s website</span>
              <NewTabHint />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className={linkClass}>
              <span aria-hidden="true">Email</span>
              <span className="sr-only">Email {name}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
