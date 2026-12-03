import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { NewTabHint } from '@/components/NewTabHint';

export const metadata: Metadata = {
  title: 'Updates · Creating Interfaces with Generative AI',
  description: 'Announcements and news from our CHI 2027 workshop and CHI 2026 meetup.',
};

type Update = {
  date: string;
  title: string;
  content: React.ReactNode;
  type: 'announcement' | 'call';
};

const updates2027: Update[] = [
  {
    date: '2026-12-01',
    title: 'Important Dates Announced',
    content: (
      <>
        Position papers (2–4 pages, ACM single-column) and demo videos are due{' '}
        <strong>February 11, 2027 (AoE)</strong>. Notifications of acceptance will be sent by{' '}
        <strong>February 25, 2027</strong>, and the workshop registration deadline is{' '}
        <strong>March 4, 2027</strong>. The workshop takes place at CHI 2027 in Pittsburgh (May 10–14,
        2027; exact day TBA). See the{' '}
        <Link href="/home#participate" className="underline underline-offset-2 hover:text-secondary">
          call for participation
        </Link>{' '}
        for details.
      </>
    ),
    type: 'announcement',
  },
  {
    date: '2026-11-25',
    title: 'Our Next Event: A Workshop at CHI 2027 in Pittsburgh',
    content: (
      <>
        Building on our CHI 2026 meetup, we are hosting the workshop{' '}
        <em>Creating Interfaces with Generative AI: A Research–Practice Exchange</em> at CHI 2027
        (May 10–14, 2027, Pittsburgh, PA). The 160-minute in-person session brings HCI researchers,
        practitioners, accessibility advocates, and tool designers together around three lenses:
        agency and creativity, flow, and accessibility. The call for position papers and demo videos
        is on the{' '}
        <Link href="/home#participate" className="underline underline-offset-2 hover:text-secondary">
          workshop page
        </Link>
        . Submission dates will be announced here.
      </>
    ),
    type: 'announcement',
  },
];

const updates2026: Update[] = [
  {
    date: '2026-03-24',
    title: 'Demo Presenters Join the Designathon: Prompt & Code Reviews',
    content: (
      <>
        We&rsquo;re excited to welcome Bhada Yun and Dana Feng from ETH Zurich, who will give a short
        demo of their prototype for <strong>PCRs (&ldquo;prompt &amp; code reviews&rdquo;)</strong> in the
        vibe coding process. The demo implements the practice proposed in their{' '}
        <a
          href="https://programs.sigchi.org/chi/2026/program/content/222340"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-secondary"
        >
          CHI &rsquo;26 paper
          <NewTabHint />
        </a>
        , which advocates integrating prompt reviews into the classic code review pipeline. Explore the
        project at{' '}
        <a
          href="https://pcr.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-secondary"
        >
          pcr.dev
          <NewTabHint />
        </a>
        .
      </>
    ),
    type: 'announcement',
  },
    {
      date: "2026-01-15",
      title: "Call for Tool Demonstrations",
      content: (
        <>
          Are you building generative design or vibe-coding tools? We’re seeking short (5-min) tool
          demonstrations for our 15-minute demo session. We’re especially interested in browser-based
          tools like V0.app, Bolt.new, Lovable, or novel approaches to AI-assisted prototyping. Feel free
          to share your workflows, prompting strategies, or experimental platforms. To propose a demo,
          contact us at{" "}
          <a
            href="mailto:chi.genai.prototyping@gmail.com"
            className="underline underline-offset-2 hover:text-secondary"
          >
            chi.genai.prototyping@gmail.com
          </a>
          .
        </>
      ),
      type: "call",
    }, 
   {
    date: '2026-01-12',
    title: 'Website Launched & Registration Details',
    content: `We're excited to announce the launch of our meetup website! `,
    type: 'announcement',
  },
  {
    date: '2025-11-30',
    title: 'Meetup Accepted at CHI 2026 Barcelona!',
    content: `Our meetup proposal "Generative Design and Vibe Coding: Rethinking The Design-Development Divide for UI Prototyping" has been accepted for CHI 2026 in Barcelona, Spain (April 13-17)! This 90-minute session will bring together researchers, practitioners, and tool builders to explore how AI is transforming prototyping. Expect tool demos, a 40-minute designathon, and reflective discussion using the Houde & Hill framework.`,
    type: 'announcement',
  }
];

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

function UpdateList({ updates }: { updates: Update[] }) {
  return (
    <div className="space-y-10">
      {updates.map((update) => (
        <article key={update.date + update.title}>
          <p className="text-sm text-secondary mb-2">
            <time dateTime={update.date}>{formatDate(update.date)}</time>
            {' · '}
            {update.type === 'announcement' ? 'Announcement' : 'Call for Participation'}
          </p>
          <h3 className="text-xl font-semibold text-foreground leading-snug mb-3">{update.title}</h3>
          <p className="text-foreground leading-relaxed">{update.content}</p>
        </article>
      ))}
    </div>
  );
}

function SectionLabel({ children, href, linkText }: { children: React.ReactNode; href: string; linkText: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 flex-wrap mb-8">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-secondary">{children}</h2>
      <Link href={href} className="text-sm text-secondary underline underline-offset-2 hover:text-foreground">
        {linkText}
      </Link>
    </div>
  );
}

export default function UpdatesPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="text-center mb-10">
        <p className="text-sm text-secondary mb-4">Announcements and news from our CHI events</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">Updates</h1>
      </header>

      <hr className="my-12 border-border" />

      <section>
        <SectionLabel href="/home" linkText="Workshop page">
          CHI 2027 Workshop
        </SectionLabel>
        <UpdateList updates={updates2027} />
      </section>

      <hr className="my-12 border-border" />

      <section>
        <SectionLabel href="/chi2026" linkText="View archive">
          CHI 2026 Meetup · Past event
        </SectionLabel>
        <UpdateList updates={updates2026} />
      </section>
    </div>
  );
}
