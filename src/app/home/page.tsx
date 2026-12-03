import React from 'react';
import Link from 'next/link';
import { OrganizerRow, type OrganizerRowProps } from '@/components/OrganizerRow';
import { SideSectionNav, type SideSection } from '@/components/SideSectionNav';
import { ProposalLink } from '@/components/ProposalLink';
import { NewTabHint } from '@/components/NewTabHint';
import { getAssetUrl, SUBMISSION_FORM_URL, DISCORD_INVITE_URL } from '@/lib/constants';

const CONTACT_EMAIL = 'chi.genai.prototyping@gmail.com';
const PROPOSAL_PDF = getAssetUrl('papers/chi27-genui-workshop-proposal.pdf');

const sections: SideSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'participate', label: 'Call for Participation' },
  { id: 'about', label: 'Motivation' },
  { id: 'program', label: 'Workshop Format' },
  { id: 'organizers', label: 'Organizers' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'archive', label: 'Archive' },
];

const organizerPhoto = (slug: string) => getAssetUrl(`images/organizers/${slug}.jpg`);

const organizers: OrganizerRowProps[] = [
  {
    name: 'Veronica Pimenova',
    affiliation: 'University of Michigan',
    photo: organizerPhoto('veronica-pimenova'),
    homepage: 'https://veronicapim.github.io/',
    email: 'pimenova@umich.edu',
    bio: 'PhD student at the University of Michigan School of Information. Her research is on human factors of software engineering, studying how emerging technologies (e.g. vibe coding) shape people’s experiences of software development through the lens of productivity and well-being.',
  },
  {
    name: 'Xinqi Zhang (Kiki)',
    affiliation: 'Santa Clara University',
    photo: organizerPhoto('xinqi-zhang'),
    homepage: 'https://research.kiki.id/',
    email: 'xzhang22@scu.edu',
    bio: 'PhD student in the Human-Computer Interaction Lab at Santa Clara University. Her research explores user-defined computing through runtime GenUI, where end users take an active role in shaping interfaces alongside designers and developers. She focuses on dynamic intent formation, feature-level composition, and the division of responsibility between users and generative systems to preserve agency and control.',
  },
  {
    name: 'Atharva S Kashyap',
    affiliation: 'University of Michigan',
    photo: organizerPhoto('atharva-kashyap'),
    homepage: 'https://atharva-kashyap.github.io/',
    bio: 'PhD candidate in Robotics at the University of Michigan. His research focuses on the hardware design and algorithmic development of socially-aware assistive technologies that leverage foundation models to perceive and respond to disabilities, with an emphasis on human–(AI/robot) interaction in real-world environments.',
  },
  {
    name: 'Lucas Colusso',
    affiliation: 'Microsoft AI',
    photo: organizerPhoto('lucas-colusso'),
    bio: 'Designer at Microsoft and researcher whose work explores the intersection of artificial intelligence, design systems, and human-centered technology. His doctoral research focused on the research–practice gap in HCI and translating theories from social psychology into behavior change technologies.',
  },
  {
    name: 'Advait Sarkar',
    affiliation: 'Microsoft Research · University of Cambridge · UCL',
    photo: organizerPhoto('advait-sarkar'),
    homepage: 'https://advait.org/',
    email: 'advait@microsoft.com',
    bio: 'Researcher at Microsoft, and lecturer at the University of Cambridge and University College London. He studies the effects of Generative AI on knowledge work, productivity, and creativity, including the first empirical study of vibe coding. His article “AI Should Challenge, Not Obey” was the cover story of the October 2024 issue of Communications of the ACM.',
  },
  {
    name: 'Kyungho Lee',
    affiliation: 'UNIST',
    photo: organizerPhoto('kyungho-lee'),
    email: 'kyungho@unist.ac.kr',
    bio: 'Associate Professor at UNIST (Ulsan National Institute of Science & Technology), South Korea, where he directs the Expressive Computing Lab. He explores AI as an emerging Tool, Material, and Medium for design, guided by human-centered values toward computational expression, human–AI co-creation, and inclusive decision-making.',
  },
  {
    name: 'Mingyuan Zhong',
    affiliation: 'University of Washington',
    photo: organizerPhoto('mingyuan-zhong'),
    homepage: 'https://mingyuanz.com/',
    bio: 'PhD candidate at the University of Washington. His research focuses on user interface accessibility and generative AI, using AI and agents to identify accessibility problems, create adaptive interfaces, and support developers in building accessible and ability-aware software.',
  },
  {
    name: 'Ruican Zhong',
    affiliation: 'University of Washington',
    photo: organizerPhoto('ruican-zhong'),
    homepage: 'https://ruican-zhong.netlify.app/',
    bio: 'PhD candidate at the University of Washington. Her research focuses on how AI can support and facilitate usability testing, how to measure the usefulness and quality of LLM-generated design feedback, and how to design tools that represent these outputs to UX practitioners.',
  },
  {
    name: 'Yotam Sechayk',
    affiliation: 'The University of Tokyo',
    photo: organizerPhoto('yotam-sechayk'),
    homepage: 'https://tomfluff.github.io/',
    bio: 'PhD candidate at The University of Tokyo working in HCI, accessibility, and AI. His research focuses on accessibility for low-vision people, including systems that help users make better use of their residual vision to access charts, videos, and everyday visual content. He brings lived experience as a low-vision user.',
  },
  {
    name: 'Kai Lukoff',
    affiliation: 'Santa Clara University',
    photo: organizerPhoto('kai-lukoff'),
    homepage: 'https://kailukoff.com/',
    email: 'klukoff@scu.edu',
    bio: 'Assistant Professor at Santa Clara University, where his research explores human-centered AI design and its implications for prototyping and user agency. He also teaches software engineering with a focus on how students can critically and creatively integrate AI tools into their development workflows.',
  },
];

/** Small uppercase section label; it is the section's h2 for screen-reader navigation. */
function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">{children}</h2>;
}

const titleClass = 'text-2xl md:text-3xl font-semibold text-foreground leading-snug mb-6';
const subClass = 'text-lg font-semibold text-foreground mt-10 mb-3';
const p = 'text-foreground leading-relaxed mb-4';
const list = 'list-disc pl-6 space-y-2 text-foreground leading-relaxed mb-4';
const link = 'underline underline-offset-2 hover:text-secondary';

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <SideSectionNav sections={sections} />

      {/* Intro: fills the first screen (viewport minus the 4rem nav and 4rem top padding) */}
      <section
        id="overview"
        className="min-h-[calc(100svh-8rem)] flex flex-col justify-center pb-16 scroll-mt-20"
      >
        <header className="text-center mb-10">
          <p className="text-sm text-secondary mb-4">CHI 2027 Workshop · Pittsburgh · May 10–14, 2027</p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
            Creating Interfaces with Generative AI: A Research–Practice Exchange
          </h1>
        </header>

        <p className="text-lg md:text-xl font-medium text-foreground leading-relaxed mb-6">
          Generative User Interfaces (GenUI) are rapidly moving from academic prototypes into mainstream
          design and development practice. What gaps exist between how these tools are built and used, and
          what HCI research knows about the people who create and use them?
        </p>
        <p className={p}>
          This in-person CHI 2027 workshop brings together HCI researchers, industry practitioners,
          accessibility advocates, and tool designers to examine where commercial GenUI practices and HCI
          research diverge. We investigate these research–practice gaps across three core user experience
          lenses: (1) agency and creativity, (2) flow, and (3) accessibility. Through breakout discussions, a
          mini industry–academia panel, and a co-design activity, participants will define key gaps in
          existing GenUI tools and create design implications for future human-in-the-loop tools that
          support a wider range of users.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href="#participate"
            className="inline-block px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90"
          >
            Submit a paper
          </a>
          <ProposalLink pdfUrl={PROPOSAL_PDF} />
        </div>
      </section>

      <hr className="my-12 border-border" />

      {/* Call for participation */}
      <section id="participate" className="scroll-mt-20">
        <Label>Call for Participation</Label>
        <h3 className={titleClass}>{SUBMISSION_FORM_URL ? 'Submit Your Work' : 'Submissions Opening Soon'}</h3>
        <p className={p}>
          We invite HCI researchers, industry practitioners, designers, developers, accessibility
          advocates, and GenUI tool users to participate. We welcome a broad range of perspectives on
          creating interfaces with generative AI, including, but not limited to:
        </p>
        <ul className={list}>
          <li>Agency and creativity, flow, and accessibility in GenUI (the workshop’s three lenses)</li>
          <li>Challenges in applying HCI knowledge to commercial GenUI tools</li>
          <li>Experiences and insights from applying current GenUI tools in design and development practice</li>
          <li>Other emerging challenges and opportunities in GenUI research and practice</li>
        </ul>

        <h4 className={subClass}>Submission formats:</h4>
        <ul className={list}>
          <li>
            A <strong>2–4 page position paper</strong> (excluding references, ACM single-column format), or
          </li>
          <li>
            A <strong>short demo video</strong> presenting a relevant challenge, experience,
            research–practice gap, or system.
          </li>
        </ul>
        <p className={p}>
          We welcome in-progress work, including early-stage systems and prototypes. Submissions will be
          peer-reviewed by the organizers based on relevance, quality, and potential to contribute to
          collaborative discussion. With author consent, accepted position papers and demo videos will be
          published on this website. At least one author of each accepted submission should register for
          and attend the workshop in person.
        </p>

        <h4 className={subClass}>Important dates:</h4>
        <ul className={list}>
          <li>
            <strong>Paper submission deadline:</strong> February 11, 2027 (AoE)
          </li>
          <li>
            <strong>Notification of acceptance:</strong> February 25, 2027
          </li>
          <li>
            <strong>Workshop registration deadline:</strong> March 4, 2027. Register for the workshop
            through{' '}
            <a href="https://chi2027.acm.org/" target="_blank" rel="noopener noreferrer" className={link}>
              CHI 2027 registration
              <NewTabHint />
            </a>
            .
          </li>
          <li>
            <strong>Workshop at CHI 2027:</strong> May 10–14, 2027, Pittsburgh, PA (day TBA)
          </li>
        </ul>
        {SUBMISSION_FORM_URL ? (
          <>
            <p className={p}>
              Submit your position paper or demo video through our submission form. Questions? Contact us
              at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                {CONTACT_EMAIL}
              </a>
              . For event information and activities, join our{' '}
              <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className={link}>
                community Discord
                <NewTabHint />
              </a>
              .
            </p>
            <a
              href={SUBMISSION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90"
            >
              Open the submission form
              <NewTabHint />
            </a>
          </>
        ) : (
          <p className={p}>
            Submission details will be posted here. Questions? Contact us at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
              {CONTACT_EMAIL}
            </a>
            . For event information and activities, join our{' '}
            <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className={link}>
              community Discord
              <NewTabHint />
            </a>
            .
          </p>
        )}
      </section>

      <hr className="my-12 border-border" />

      {/* Motivation */}
      <section id="about" className="scroll-mt-20">
        <Label>About</Label>
        <h3 className={titleClass}>Motivation</h3>
        <figure className="mb-8">
          <img
            src={getAssetUrl('images/chi2027-genui-teaser.webp')}
            alt="Diagram: HCI research flows through three lenses (agency and creativity, flow, and accessibility) into AI-assisted design and development and UI generation tools, which produce generative user interfaces and connect to practice: prompt-based creation, commercial tools, rapid prototyping, and real-world adoption."
            className="w-full h-auto"
            width={2000}
            height={1000}
          />
          <figcaption className="text-sm text-secondary mt-3 leading-relaxed">
            Bridging HCI research and GenUI practice. We distinguish <em>Generative User Interfaces</em>{' '}
            from the <em>AI-assisted design and development</em> processes and <em>UI generation tools</em>{' '}
            through which they are created.
          </figcaption>
        </figure>
        <p className={p}>
          Interface prototyping is an indispensable way of knowing across both industrial product
          development and academic HCI research. Generative AI is reshaping this process by enabling
          creators to translate high-level intentions or natural-language prompts directly into functional
          interfaces. We define GenUI as interfaces whose form or behavior is substantially synthesized or
          adapted through generative AI, whether during design and development, at runtime, or across both.
        </p>
        <p className={p}>
          This shift is increasingly visible in commercial UI generation tools and rapid development
          platforms (e.g., v0.dev, Cursor, Replit Agent). Yet a research–practice gap persists. Rather than
          treating it as a one-way problem of translating HCI theory into industry practice, this workshop
          frames it as a two-way exchange: researchers need to understand the constraints, emerging
          practices, and capabilities that shape how tools are built and used; practitioners can draw on HCI
          theories and empirical findings to inform concrete design decisions.
        </p>

        <h4 className={subClass}>Agency and Creativity</h4>
        <p className={p}>
          Grounded in Self-Determination Theory, we ask:{' '}
          <em>
            when does delegation expand creators’ agency and capabilities, and when does it make meaningful
            direction, evaluation, and revision more difficult?
          </em>
        </p>

        <h4 className={subClass}>Flow</h4>
        <p className={p}>
          Through the lens of Flow Theory, we ask:{' '}
          <em>
            how can GenUI tools preserve the momentum of prompt-driven creation while supporting the
            reflection and evaluation needed to sustain a state of flow?
          </em>
        </p>

        <h4 className={subClass}>Accessibility</h4>
        <p className={p}>
          Grounded in the Social Model of Disability, we explore how tools can shift from post-hoc fixes
          toward accessibility awareness, through dynamically adapted, personalized interfaces that make
          accessibility the default for diverse user populations.
        </p>

        <h4 className={subClass}>Guiding question</h4>
        <p className={p}>
          <em>
            What gaps exist between emerging GenUI practices and HCI research in understanding and
            supporting the experiences of people who create and use GenUI, particularly around agency,
            flow, and accessibility?
          </em>
        </p>
        <p className={p}>
          These lenses frame our discussions, but submissions are not limited to them. See the{' '}
          <a href="#participate" className={link}>
            call for participation
          </a>{' '}
          for the full range of topics we welcome.
        </p>
      </section>

      <hr className="my-12 border-border" />

      {/* Format */}
      <section id="program" className="scroll-mt-20">
        <Label>Workshop Format</Label>
        <p className={p}>
          An interactive, 160-minute in-person session divided into two 80-minute blocks with a 15-minute
          networking break. Participants will document ideas on a shared Miro board, with equivalent prompts
          in an accessible Google Doc supporting verbal, text-based, written, and silent contributions.
        </p>

        <h3 className={`${titleClass} mt-10`}>Session 1: Defining the GenUI Gap</h3>
        <ul className={list}>
          <li>
            <strong>Short presentation (10 min):</strong> introducing the three theoretical lenses and the
            research–practice gap motivating the workshop.
          </li>
          <li>
            <strong>Elevator pitches (20–25 min):</strong> one-minute introductions to each participant’s
            submission and a research–practice gap they have observed.
          </li>
          <li>
            <strong>Thematic working groups (30–35 min):</strong> Agency and Creativity, Flow, and
            Accessibility, each facilitated by 2–3 organizers.
          </li>
          <li>
            <strong>Group findings (15 min):</strong> groups present, and organizers synthesize cross-group
            patterns.
          </li>
        </ul>

        <h3 className={`${titleClass} mt-10`}>Session 2: Mini Panel and Design Recommendations</h3>
        <ul className={list}>
          <li>
            <strong>Industry–academia mini panel (35 min):</strong> challenges in applying HCI knowledge to
            commercial GenUI tools, followed by open Q&amp;A.
          </li>
          <li>
            <strong>Co-design sprint (35 min):</strong> mixed-disciplinary teams translate identified gaps
            into 3–5 actionable recommendations for HCI-Informed GenUI Design Guidelines.
          </li>
          <li>
            <strong>Closing remarks (10 min):</strong> summarizing key findings and discussing dissemination.
          </li>
        </ul>
        <p className={p}>
          Outputs will include a workshop report documenting the mapped research gaps and design guidelines,
          a joint publication to <em>ACM Interactions</em>, and a working group to continue exploring future
          research directions.
        </p>
      </section>


      <hr className="my-12 border-border" />

      {/* Organizers */}
      <section id="organizers" className="scroll-mt-20">
        <Label>Organizers</Label>
        <p className={p}>
          Our organizing team includes academic HCI researchers and industry practitioners across multiple
          institutions whose work addresses agency and creativity, flow, and accessibility in Generative UI.
        </p>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 mt-8">
          {organizers.map((o) => (
            <OrganizerRow key={o.name} {...o} layout="stacked" />
          ))}
        </div>
      </section>

      <hr className="my-12 border-border" />

      {/* Contact */}
      <section id="contact" className="scroll-mt-20">
        <h2 className={titleClass}>Contact Us</h2>
        <p className={p}>
          For questions about the workshop, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
            {CONTACT_EMAIL}
          </a>
          . For event information and activities, join our{' '}
          <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" className={link}>
            community Discord
            <NewTabHint />
          </a>
          .
        </p>
      </section>

      <hr className="my-12 border-border" />

      {/* Archive */}
      <section id="archive" className="scroll-mt-20">
        <Label>Archive</Label>
        <h3 className="text-lg font-semibold text-foreground mb-3">
          CHI 2026 Meetup: Generative Design &amp; Vibe Coding
        </h3>
        <p className={p}>
          Our previous event, a designathon meetup at CHI 2026 in Barcelona on rethinking the
          design–development divide for UI prototyping.{' '}
          <Link href="/chi2026" className={link}>
            View the CHI 2026 meetup page
          </Link>{' '}
          or{' '}
          <Link href="/chi2026#gallery" className={link}>
            browse the photo gallery
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
