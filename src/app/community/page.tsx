import React from 'react';
import type { Metadata } from 'next';
import { getAssetUrl, DISCORD_INVITE_URL } from '@/lib/constants';
import { NewTabHint } from '@/components/NewTabHint';

export const metadata: Metadata = {
  title: 'Community · Creating Interfaces with Generative AI',
  description:
    'Universities and companies we collaborate with to explore how generative AI is reshaping interface prototyping.',
};

const CONTACT_EMAIL = 'chi.genai.prototyping@gmail.com';

type Collaborator = { name: string; detail: string; url: string; logo: string };

const academia: Collaborator[] = [
  { name: 'Santa Clara University', detail: 'Santa Clara, USA', url: 'https://www.scu.edu/', logo: 'santa-clara-university' },
  { name: 'Stanford University', detail: 'Stanford, USA', url: 'https://www.stanford.edu/', logo: 'stanford-university' },
  { name: 'UCLA', detail: 'Los Angeles, USA', url: 'https://www.ucla.edu/', logo: 'ucla' },
  { name: 'University of Michigan', detail: 'Ann Arbor, USA', url: 'https://umich.edu/', logo: 'university-of-michigan' },
  { name: 'University of Washington', detail: 'Seattle, USA', url: 'https://www.washington.edu/', logo: 'university-of-washington' },
  { name: 'University of Cambridge', detail: 'Cambridge, UK', url: 'https://www.cam.ac.uk/', logo: 'university-of-cambridge' },
  { name: 'University College London', detail: 'London, UK', url: 'https://www.ucl.ac.uk/', logo: 'ucl' },
  { name: 'ETH Zurich', detail: 'Zurich, Switzerland', url: 'https://ethz.ch/en.html', logo: 'eth-zurich' },
  { name: 'UNIST', detail: 'Ulsan, Republic of Korea', url: 'https://www.unist.ac.kr/', logo: 'unist' },
  { name: 'The University of Tokyo', detail: 'Tokyo, Japan', url: 'https://www.u-tokyo.ac.jp/en/', logo: 'university-of-tokyo' },
];

const industry: Collaborator[] = [
  { name: 'Microsoft', detail: 'Microsoft Research & Microsoft AI', url: 'https://www.microsoft.com/', logo: 'microsoft' },
  { name: 'Adobe', detail: 'Adobe Research', url: 'https://www.adobe.com/', logo: 'adobe' },
  { name: 'Trent AI', detail: 'AI agents for secure software', url: 'https://trent.ai/', logo: 'trent-ai' },
  { name: 'v0', detail: 'AI app builder by Vercel', url: 'https://v0.app/', logo: 'v0' },
  { name: 'Lovable', detail: 'AI app builder', url: 'https://lovable.dev/', logo: 'lovable' },
];

const p = 'text-foreground leading-relaxed mb-4';
const link = 'underline underline-offset-2 hover:text-secondary';

function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-6">{children}</h2>;
}

function CollaboratorList({ items }: { items: Collaborator[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {items.map(({ name, detail, url, logo }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
            <img
              src={getAssetUrl(`images/community/${logo}.png`)}
              alt=""
              width={160}
              height={160}
              loading="lazy"
              className="w-10 h-10 object-contain shrink-0"
            />
            <span className="min-w-0">
              <span className="block font-semibold text-foreground group-hover:text-secondary">{name}</span>
              <span className="block text-sm text-secondary mt-0.5">{detail}</span>
              <NewTabHint />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function CommunityPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="text-center mb-10">
        <img
          src={getAssetUrl('images/genui-tree-logo.png')}
          alt=""
          width={256}
          height={256}
          className="w-20 h-20 mx-auto mb-6"
        />
        <p className="text-sm text-secondary mb-4">Exploring how generative AI is reshaping prototyping</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">Our Community</h1>
      </header>

      <p className={p}>
        Since our CHI 2026 meetup on generative design and vibe coding, we have been exploring how
        generative AI is changing the way interfaces are prototyped, designed, and built. This work brings
        together researchers and practitioners from the universities and companies below.
      </p>

      <hr className="my-12 border-border" />

      <section>
        <Label>Academia</Label>
        <CollaboratorList items={academia} />
      </section>

      <hr className="my-12 border-border" />

      <section>
        <Label>Industry</Label>
        <CollaboratorList items={industry} />
      </section>

      <hr className="my-12 border-border" />

      <section>
        <h2 className="text-lg font-semibold text-foreground mb-3">Join us</h2>
        <p className={p}>
          Interested in collaborating, or building tools for AI-assisted prototyping? Reach out at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <p className={p}>
          For event information and activities, join our community on Discord.
        </p>
        <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90">
          Join our Discord
          <NewTabHint />
        </a>
      </section>
    </div>
  );
}
