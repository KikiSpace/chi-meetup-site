'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FloatingSectionNav, type SectionItem } from '@/components/FloatingSectionNav';
import { FullScreenSection } from '@/components/FullScreenSection';
import { OrganizerCard } from '@/components/OrganizerCard';
import { KeyQuestionsPopover } from '@/components/KeyQuestionsPopover';
import { PdfModal } from '@/components/PdfModal';
import { getAssetUrl } from '@/lib/constants';
import { NewTabHint } from '@/components/NewTabHint';
import { Archive, ArrowRight, ChevronDown } from 'lucide-react';

const organizers = [
  {
    name: 'Xinqi Zhang (Kiki)',
    role: 'PhD Student',
    affiliation: 'Santa Clara University, USA',
    email: 'xzhang22@scu.edu',
    photo: getAssetUrl('images/organizers/xinqi-zhang.jpg'),
    bio: 'PhD student in the Human-Computer Interaction Lab at Santa Clara University. Research on how AI agents can support digital wellbeing and bridge technical gaps for novices; involved in the Bay Area hackathon community and hosting this meetup.',
  },
  {
    name: 'Hari Subramonyam',
    role: 'Assistant Professor',
    affiliation: 'Stanford University, USA',
    email: 'hari@stanford.edu',
    photo: getAssetUrl('images/organizers/hari-subramonyam.jpg'),
    bio: 'Assistant Professor (Research) at Stanford University. Works on cognitively informed design, co-design with learners/educators, and transformative AI-enabled learning experiences; advances responsible design tools and methods centered on ethics and human values.',
  },
  {
    name: 'Advait Sarkar',
    role: 'Researcher',
    affiliation: 'Microsoft Research, UK',
    email: 'advait@microsoft.com',
    photo: getAssetUrl('images/organizers/advait-sarkar.jpg'),
    bio: 'Researcher at Microsoft and lecturer at University of Cambridge/UCL. Studies effects of Generative AI on knowledge work, productivity, and creativity; leads agenda on enhancing critical thinking with Generative AI; authored "AI Should Challenge, Not Obey."',
  },
  {
    name: 'Ian Drosos',
    role: 'Member of Technical Staff',
    affiliation: 'Trent AI, UK',
    email: 'ian@trent.ai',
    photo: getAssetUrl('images/organizers/ian-drosos.jpg'),
    bio: 'Member of Technical Staff at Trent AI; designs and develops UX for creating/steering AI agents for secure code and processes; focuses on generative UX while addressing risks of vibe coding and modern dev workflows.',
  },
  {
    name: 'Jack Wang',
    role: 'Researcher',
    affiliation: 'Adobe Research, USA',
    email: 'jackwa@adobe.com',
    photo: getAssetUrl('images/organizers/jack-wang.jpg'),
    bio: 'Researcher at Adobe Research focusing on human-centered AI/ML technologies for human learning, creativity, and productivity.',
  },
  {
    name: 'Kyungho Lee',
    role: 'Associate Professor',
    affiliation: 'UNIST, South Korea',
    email: 'kyungho@unist.ac.kr',
    photo: getAssetUrl('images/organizers/kyungho-lee.jpg'),
    bio: 'Associate Professor at UNIST; directs the Expressive Computing Lab; explores AI as tool/material/medium for design, guiding AI development via human-centered values toward computational expression and human–AI co-creation.',
  },
  {
    name: 'Veronica Pimenova',
    role: 'PhD Student',
    affiliation: 'University of Michigan, USA',
    email: 'pimenova@umich.edu',
    photo: getAssetUrl('images/organizers/veronica-pimenova.jpg'),
    bio: 'PhD student at the University of Michigan School of Information; research on human factors of software engineering, focusing on AI tools for accessibility and developer productivity in workplace environments.',
  },
  {
    name: 'Xiang "Anthony" Chen',
    role: 'Associate Professor',
    affiliation: 'UCLA, USA',
    email: 'xac@ucla.edu',
    photo: getAssetUrl('images/organizers/anthony-chen.jpg'),
    bio: 'Associate Professor at UCLA (ECE/CS). Human-centered interactive AI systems aligning with human values; multiple awards; 60+ publications with best paper awards/honorable mentions.',
  },
  {
    name: 'Kai Lukoff',
    role: 'Assistant Professor',
    affiliation: 'Santa Clara University, USA',
    email: 'klukoff@scu.edu',
    photo: getAssetUrl('images/organizers/kai-lukoff.jpg'),
    bio: 'Assistant Professor at Santa Clara University; research on human-centered AI design and implications for prototyping and user agency; teaches software engineering focusing on critically and creatively integrating AI tools in development workflows.',
  },
];

const sections: SectionItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'recap', label: 'Recap' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'organizers', label: 'Organizers' },
];

const galleryPhoto = (file: string) => getAssetUrl(`images/chi2026-gallery/${file}`);

const galleryVideos = [
  {
    src: getAssetUrl('videos/chi2026/recap.mp4'),
    poster: galleryPhoto('recap-poster.jpg'),
    caption: 'Meetup recap',
  },
  {
    src: getAssetUrl('videos/chi2026/presentation.mp4'),
    poster: galleryPhoto('presentation-poster.jpg'),
    caption: 'Sharing designathon prototypes',
  },
];

const galleryPhotos = [
  { file: '02-photo.jpg', alt: 'Veronica Pimenova and Xinqi Zhang presenting the design brief: a first-time attendee is overwhelmed at a large conference; design something that helps them navigate and feel comfortable.' },
  { file: '03-photo.jpg', alt: 'Xinqi Zhang presenting the shift from traditional design-to-development handoff to overlapping UI prototyping.' },
  { file: '04-photo.jpg', alt: 'A packed room of attendees listening to the opening of the meetup.' },
  { file: '05-photo.jpg', alt: 'The design sprint underway, with a timer on screen and participants working on laptops.' },
  { file: '07-photo.jpg', alt: 'Organizers chatting with participants at the front of the room during the design sprint.' },
  { file: '06-photo.jpg', alt: 'View from the back of the room as participants prototype during the live design sprint.' },
  { file: '08-photo.jpg', alt: 'Student volunteers and an organizer running the session from the A/V desk.' },
  { file: '09-photo.jpg', alt: 'Participants prototyping with generative AI tools on their laptops during the sprint.' },
];

export default function Chi2026ArchivePage() {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [visibleActivities, setVisibleActivities] = useState<Set<number>>(new Set());

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Intersection Observer for mobile activity animations
  useEffect(() => {
    // Only apply on mobile screens
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    if (!isMobile) return;

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const activityIndex = parseInt(entry.target.getAttribute('data-activity-index') || '0', 10);
        if (entry.isIntersecting) {
          setVisibleActivities((prev) => new Set(prev).add(activityIndex));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all activity elements
    const activityElements = document.querySelectorAll('[data-activity-index]');
    activityElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      {/* Floating Section Navigator */}
      <FloatingSectionNav sections={sections} />

      {/* Main Content */}
      <div className="snap-y snap-proximity scroll-smooth overflow-y-auto h-screen">
        {/* Section 1: Overview */}
        <FullScreenSection id="overview" variant="gradient">
          <div className="relative min-h-[calc(100vh-96px)] flex flex-col items-center justify-center">
            {/* Hero Content */}
            <div className="text-center max-w-3xl mx-auto pb-24">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
                <Archive size={16} className="text-accent" />
                <span className="text-sm text-secondary font-medium">
                  Past event • CHI 2026 Meetup • April 13–17 • Barcelona, Spain
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-4xl md:text-6xl font-semibold text-foreground mb-6 leading-tight">
                Generative Design & Vibe Coding
              </h1>

              {/* Secondary Subtitle */}
              <p className="text-lg md:text-2xl text-secondary mb-6 leading-relaxed max-w-2xl mx-auto">
                Rethinking the{' '}
                <span className="inline-block px-2 py-0.5 rounded bg-accent/10 text-foreground font-medium">
                  design–development
                </span>
                {' '}divide for UI prototyping
              </p>

              <p className="text-base md:text-lg text-secondary leading-relaxed max-w-2xl mx-auto mb-6">
                An interactive CHI 2026 meetup that explored how Gen-AI is reshaping prototyping across
                Houde & Hill's dimensions of <em>look and feel</em> and <em>implementation</em>.
                Through hands-on activities and reflection, we discussed opportunities, breakdowns,
                and best practices for human–AI collaboration.
              </p>

              {/* Workshop Proposal Link */}
              <button
                onClick={() => setIsPdfModalOpen(true)}
                className="inline-flex items-center gap-2 text-sm text-secondary hover:text-accent transition-colors group"
              >
                <span className="underline decoration-1 underline-offset-4 group-hover:decoration-accent">
                  Read our Meetup Proposal
                </span>
                <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">→</span>
              </button>

              {/* Archive notice */}
              <div className="mt-10 mx-auto max-w-xl rounded-xl border border-border bg-surface-elevated/80 px-5 py-4 text-left sm:flex sm:items-center sm:justify-between sm:gap-4">
                <p className="text-sm text-secondary leading-relaxed">
                  This page is an archive of our CHI 2026 meetup. The conversation continues at{' '}
                  <span className="text-foreground font-medium">CHI 2027</span>.
                </p>
                <Link
                  href="/home"
                  className="mt-3 sm:mt-0 inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent transition-colors"
                >
                  CHI 2027 workshop
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Scroll Helper - Pinned at bottom */}
            <button
              onClick={scrollToAbout}
              className="absolute left-1/2 -translate-x-1/2 z-50 inline-flex flex-col items-center gap-2 text-sm text-secondary hover:text-foreground transition-colors group"
              style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 24px)' }}
              aria-label="Scroll to About section"
            >
              <span className="text-xs">Scroll to explore the archive</span>
              <ChevronDown
                size={20}
                className="animate-bounce-subtle motion-reduce:animate-none"
              />
            </button>
          </div>
        </FullScreenSection>

        {/* Section 2: About */}
        <FullScreenSection id="about" variant="default" align="start">
          <div className="max-w-4xl mx-auto">
            {/* Lead Paragraph */}
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-16 text-center max-w-3xl mx-auto">
              Prototyping has long been central to HCI as a way of knowing. Recent advances in
              Generative AI are reshaping who prototypes and how—blurring boundaries between
              designers and developers, enabling faster workflows while raising new challenges
              around trust, authorship, and control.
            </p>

            {/* Teaser Image + Caption */}
            <div className="mb-16">
              <div className="relative w-full max-w-2xl mx-auto mb-6" style={{ minHeight: '150px' }}>
                <img
                  src={getAssetUrl('images/4x4.png')}
                  alt="Teaser figure: Generative Design and Vibe Coding paradigms"
                  className="w-full h-auto rounded-lg block"
                />
              </div>
              <p className="text-sm text-secondary text-center max-w-2xl mx-auto leading-relaxed">
                Generative AI blurs the traditional boundary between design and development. Two emerging
                paradigms—<strong className="text-foreground">Generative Design</strong> (Uizard, Adobe Firefly)
                and <strong className="text-foreground">Vibe Coding</strong> (V0.dev, Bolt.new, Lovable)—are
                transforming the one-directional handoff into a collaborative, AI-mediated co-creation loop.
              </p>
            </div>

            {/* 90-Minute Format - Vertical Timeline */}
            <div className="max-w-3xl mx-auto pb-24">
              <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
                <h2 className="font-semibold text-2xl text-foreground">
                  The 90-Minute Designathon Format
                </h2>
                <KeyQuestionsPopover />
              </div>

              {/* Vertical Timeline */}
              <div className="relative">
                {/* Timeline spine (vertical line) */}
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden="true" />

                {/* Timeline items */}
                <div className="space-y-10">
                  {/* Activity 1: Introduction */}
                  <div
                    className="relative pl-8 transition-all duration-500 md:!opacity-100 md:!transform-none md:transition-none"
                    data-activity-index="0"
                    style={{
                      opacity: visibleActivities.has(0) ? 1 : 0.4,
                      transform: visibleActivities.has(0) ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    {/* Dot marker */}
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-background border-2 border-border" aria-hidden="true" />

                    <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
                      <h3 className="font-semibold text-lg text-foreground">Introduction</h3>
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-surface border border-border text-secondary">
                        10 min
                      </span>
                    </div>
                    <p className="text-sm text-secondary leading-relaxed">
                      Set context on how generative AI is reshaping prototyping across design and development, and align everyone on the session purpose.
                    </p>
                  </div>

                  {/* Activity 2: Tool Demos */}
                  <div
                    className="relative pl-8 transition-all duration-500 md:!opacity-100 md:!transform-none md:transition-none"
                    data-activity-index="1"
                    style={{
                      opacity: visibleActivities.has(1) ? 1 : 0.4,
                      transform: visibleActivities.has(1) ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-background border-2 border-border" aria-hidden="true" />

                    <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
                      <h3 className="font-semibold text-lg text-foreground">Tool Demos</h3>
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-surface border border-border text-secondary">
                        15 min
                      </span>
                    </div>
                    <p className="text-sm text-secondary leading-relaxed">
                      Inspire participants with quick demos of browser-based generative design and vibe-coding tools to spark ideas for the hands-on activity.
                    </p>
                  </div>

                  {/* Activity 3: Designathon (highlighted) */}
                  <div
                    className="relative pl-8 transition-all duration-500 md:!opacity-100 md:!transform-none md:transition-none"
                    data-activity-index="2"
                    style={{
                      opacity: visibleActivities.has(2) ? 1 : 0.4,
                      transform: visibleActivities.has(2) ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-accent border-2 border-accent" aria-hidden="true" />

                    <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
                      <h3 className="font-semibold text-lg text-accent-text">Designathon</h3>
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-accent/10 border border-accent/20 text-accent-text">
                        40 min
                      </span>
                    </div>
                    <p className="text-sm text-secondary leading-relaxed">
                      Collaboratively prototype solutions to a shared design brief using Gen-AI tools, focusing on both "look & feel" and implementation.
                    </p>
                  </div>

                  {/* Activity 4: Group Reflection */}
                  <div
                    className="relative pl-8 transition-all duration-500 md:!opacity-100 md:!transform-none md:transition-none"
                    data-activity-index="3"
                    style={{
                      opacity: visibleActivities.has(3) ? 1 : 0.4,
                      transform: visibleActivities.has(3) ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-background border-2 border-border" aria-hidden="true" />

                    <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
                      <h3 className="font-semibold text-lg text-foreground">Group Reflection</h3>
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-surface border border-border text-secondary">
                        20 min
                      </span>
                    </div>
                    <p className="text-sm text-secondary leading-relaxed">
                      Reflect together on opportunities, breakdowns, and best practices using Houde & Hill's framework as a shared vocabulary.
                    </p>
                  </div>

                  {/* Activity 5: Closing */}
                  <div
                    className="relative pl-8 transition-all duration-500 md:!opacity-100 md:!transform-none md:transition-none"
                    data-activity-index="4"
                    style={{
                      opacity: visibleActivities.has(4) ? 1 : 0.4,
                      transform: visibleActivities.has(4) ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-background border-2 border-border" aria-hidden="true" />

                    <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
                      <h3 className="font-semibold text-lg text-foreground">Closing</h3>
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-surface border border-border text-secondary">
                        5 min
                      </span>
                    </div>
                    <p className="text-sm text-secondary leading-relaxed">
                      Wrap up key takeaways and highlight how insights can inform future research and practice in AI-assisted prototyping.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </FullScreenSection>

        {/* Section 3: Recap */}
        <FullScreenSection id="recap" variant="surface" align="start">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-block mb-8">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground px-6 py-3 rounded-full bg-accent/10 border border-accent/20">
                Thank you, Barcelona
              </h2>
            </div>

            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
              Our designathon meetup brought together researchers, designers, developers, and tool
              builders at CHI 2026 to prototype with generative design and vibe-coding tools, and to
              reflect on what changes when AI joins the design–development loop.
            </p>

            <p className="text-base md:text-lg text-secondary leading-relaxed mb-10">
              The questions we raised about agency, authorship, and the research–practice gap shaped
              our next step: a full workshop at CHI 2027 in Pittsburgh on creating interfaces with
              generative AI.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/home"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-foreground text-background font-medium hover:bg-foreground/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 transition-all"
              >
                Explore the CHI 2027 workshop
                <ArrowRight size={16} />
              </Link>
              <button
                onClick={() => setIsPdfModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-surface-elevated text-foreground font-medium hover:border-secondary transition-all"
              >
                Read the CHI 2026 proposal
              </button>
            </div>
          </div>
        </FullScreenSection>

        {/* Section 4: Gallery */}
        <FullScreenSection id="gallery" variant="default" align="start">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
              Gallery
            </h2>
            <p className="text-lg text-secondary mb-12 text-center max-w-2xl mx-auto">
              Moments from our designathon meetup at CHI 2026 in Barcelona.
            </p>

            <figure className="mb-10">
              <a href={galleryPhoto('01-group-photo.jpg')} target="_blank" rel="noopener noreferrer">
                <img
                  src={galleryPhoto('01-group-photo.jpg')}
                  alt="Group photo of the CHI 2026 meetup participants and organizers."
                  width={2000}
                  height={1109}
                  loading="lazy"
                  className="w-full h-auto rounded-lg"
                />
                <NewTabHint />
              </a>
              <figcaption className="text-sm text-secondary text-center mt-3">
                Participants and organizers of the CHI 2026 meetup
              </figcaption>
            </figure>

            <div className="grid gap-6 sm:grid-cols-2 mb-10">
              {galleryVideos.map((video) => (
                <figure key={video.src}>
                  <video
                    aria-label={video.caption}
                    controls
                    playsInline
                    preload="none"
                    poster={video.poster}
                    className="w-full max-h-[70vh] rounded-lg bg-foreground object-contain"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                  <figcaption className="text-sm text-secondary text-center mt-3">{video.caption}</figcaption>
                </figure>
              ))}
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 pb-12">
              {galleryPhotos.map((photo) => (
                <a
                  key={photo.file}
                  href={galleryPhoto(photo.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mb-4 break-inside-avoid"
                >
                  <img
                    src={galleryPhoto(photo.file)}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-auto rounded-lg hover:opacity-90 transition-opacity"
                  />
                  <NewTabHint />
                </a>
              ))}
            </div>
          </div>
        </FullScreenSection>

        {/* Section 5: Organizers */}
        <FullScreenSection id="organizers" variant="default" align="start">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
              Organizers
            </h2>
            <p className="text-lg text-secondary mb-12 text-center max-w-2xl mx-auto">
              The CHI 2026 meetup was organized by an international team of researchers and practitioners from Santa Clara University, Stanford University, Adobe Research, UCLA, Microsoft Research, University of Cambridge, University College London, Trent AI, UNIST, and the University of Michigan.
            </p>

            <div className="space-y-8 mb-16 max-w-5xl mx-auto">
              {organizers.map((organizer, index) => (
                <OrganizerCard key={index} {...organizer} />
              ))}
            </div>

            <div className="border-t border-border pt-12">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
                Get in Touch
              </h3>
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-sm font-medium text-secondary mb-3">
                  Questions about the meetup or our ongoing work?
                </p>
                <a
                  href="mailto:chi.genai.prototyping@gmail.com"
                  className="inline-block text-lg md:text-xl font-medium text-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-4 hover:decoration-accent"
                >
                  chi.genai.prototyping@gmail.com
                </a>
              </div>
            </div>
          </div>
        </FullScreenSection>
      </div>

      {/* PDF Modal */}
      <PdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        pdfUrl={getAssetUrl('papers/chi26h-sub1796-cam-i61.pdf')}
        title="CHI 2026 Meetup Proposal"
      />
    </div>
  );
}
