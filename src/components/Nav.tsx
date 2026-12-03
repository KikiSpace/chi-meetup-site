'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { getAssetUrl } from '@/lib/constants';

const navItems = [
  { label: 'Workshop', href: '/home' },
  { label: 'Updates', href: '/updates' },
  { label: 'Community', href: '/community' },
  { label: 'Past: CHI 2026', href: '/chi2026' },
];

const normalize = (path: string | null) => (path ?? '').replace(/\/+$/, '') || '/';

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = normalize(usePathname());
  const isArchive = pathname.startsWith('/chi2026');

  const linkClass = (isActive: boolean, block = false) =>
    `
      ${block ? 'block' : ''} px-4 py-2 rounded-lg text-sm font-medium transition-colors
      ${isActive
        ? 'text-foreground bg-surface'
        : 'text-secondary hover:text-foreground hover:bg-surface/50'
      }
    `.trim();

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + Subtitle */}
          <Link href={isArchive ? '/chi2026' : '/home'} className="flex items-center gap-3 group min-w-0">
            {isArchive ? (
              <span className="font-serif text-xl font-semibold text-foreground group-hover:text-secondary transition-colors shrink-0">
                CHI 2026
              </span>
            ) : (
              <img
                src={getAssetUrl('images/chi2027-logo.png')}
                alt="CHI 2027, May 10–14, Pittsburgh, PA"
                width={528}
                height={213}
                className="h-10 w-auto shrink-0"
              />
            )}
            <span className="hidden sm:inline text-sm text-secondary font-normal truncate">
              {isArchive ? 'Generative Design & Vibe Coding' : 'Creating Interfaces with Generative AI'}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={linkClass(pathname === item.href)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:bg-surface rounded-lg transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-menu" className="md:hidden py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={linkClass(pathname === item.href, true)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
