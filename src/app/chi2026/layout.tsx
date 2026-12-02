import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CHI 2026 Meetup (Past Event): Generative Design & Vibe Coding',
  description:
    'Archive of the CHI 2026 Barcelona meetup "Generative Design and Vibe Coding: Rethinking the Design–Development Divide for UI Prototyping."',
};

export default function Chi2026Layout({ children }: { children: React.ReactNode }) {
  return children;
}
