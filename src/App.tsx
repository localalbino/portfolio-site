import { CopyLink } from "./components/CopyLink";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { Footer, Header, Main, Page, Section } from "./components/layout";
import {
  Display,
  Divider,
  Eyebrow,
  Heading,
  InlineCodeList,
  Lead,
  Link,
  List,
  ListItem,
  Text,
} from "./components/typography";

type SocialLink =
  | {
      label: string;
      href: string;
      external?: boolean;
      copyValue?: never;
    }
  | {
      label: string;
      copyValue: string;
      href?: never;
      external?: never;
    };

interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
  highlights: string[];
}

interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

interface ProjectEntry {
  name: string;
  period: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

const profile = {
  name: "Rudy Hartwig",
  title: "Software Engineer",
  location: "Akron, Ohio",
  status: "Open to opportunities",
  tagline:
    "Software engineer building full-stack web apps and low-level systems. From TypeScript and Postgres to a custom fantasy console and bytecode VM in Rust.",
  links: [
    { label: "Email", copyValue: "rudyhartwig25@gmail.com" },
    { label: "GitHub", href: "https://github.com/localalbino", external: true },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/rudy-hartwig",
      external: true,
    },
    { label: "Resume", href: "/resume.pdf" },
  ] satisfies SocialLink[],
};

const navLinks = [
  { label: "about", href: "#about" },
  { label: "education", href: "#education" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
] as const;

const about = {
  paragraphs: [
    "I'm an Ohio State CS grad who builds software across the stack. I work from full-stack web apps to low-level tooling. Right now, I'm building a PICO-8–inspired fantasy console in Rust, complete with a custom scripting language, bytecode VM, and both native and web frontends.",
    "For web projects, I usually reach for frameworks like Next.js where I can lean on AI agents to move fast while staying hands-on with review and core changes. When working with AI, I stick to a \"whiteboard defense\" rule: if I can't explain the architecture, I don't ship the code. For systems and tooling, I reach for Go and, recently, Rust. For me, hand-writing Rust hits the sweet spot between solving computer science problems and building real software.",
  ],
  skills: [
    "Rust",
    "Python",
    "TypeScript",
    "Go",
    "C#",
    "SQL",
    "Next.js",
    "React",
    "Tailwind CSS",
    "ASP.NET Core",
    "Spring Boot",
    "Docker",
    "Git",
    "Neovim",
    "GitHub Actions",
    "Agentic Coding",
    "Code Review",
  ],
};

const education: EducationEntry[] = [
  {
    degree: "B.S. Computer & Information Science",
    institution: "The Ohio State University",
    location: "Columbus, Ohio",
    period: "August 2022 — August 2026",
    details: "3.51 GPA; SWE specialization.",
    highlights: [
      "Relevant coursework: Data Structures & Algorithms, Database Systems, Systems I & II, Web Project, Web Capstone.",
      'Developed web capstone "ACCCP" as team lead. Implemented an interpreted language and bootstrapped Scheme48.',
    ],
  },
  {
    degree: "Associate of Arts",
    institution: "The Ohio State University",
    location: "Columbus, Ohio",
    period: "August 2022 — May 2025",
    details: "",
    highlights: [],
  },
];

const experience: ExperienceEntry[] = [
  {
    role: "Software Engineering Intern",
    company: "Steel Viking",
    location: "Cleveland, Ohio",
    period: "May 2025 — September 2025",
    summary:
      "Internship focused on building new data-centric features inside of a legacy codebase.",
    highlights: [
      "Implemented a preventive maintenance system for a manufacturing client's ERP software, supporting 100+ employees and presses.",
      "Created several automated data pipelines to improve client performance and business intelligence using Python, Power BI, and SAP tooling.",
    ],
    stack: [
      "C#/VB",
      "SQL Server",
      "Visual Studio & SSMS",
      "Data Automation",
      "Python",
      "Power BI",
      "Excel",
    ],
  },
  {
    role: "Capstone Team Lead",
    company: "The Ohio State University",
    location: "Columbus, Ohio",
    period: "May 2026 — September 2026",
    summary:
      'Led a capstone team implementing an "Accessible Canvas Content Conversion Platform" (ACCCP) MVP being rolled out to instructors.',
    highlights: [
      "Led an Agile capstone team using Kanban boards and recurring client meetings to deliver an AI-powered tool converting course documents into Canvas-ready HTML for 50+ OSU instructors and future capstone teams.",
      "Built full-stack features with Next.js App Router, Supabase, and Better Auth, navigating a mid-project scope pivot to ship a tested MVP using Vitest and AI-assisted development tools.",
    ],
    stack: [
      "Next.js",
      "React",
      "REST APIs",
      "Unit & Integration Testing",
      "CI/CD",
      "Cloud Deployment",
      "Agile",
    ],
  },
];

const projects: ProjectEntry[] = [
  {
    name: "Questline",
    period: "2026",
    description:
      "Trello-inspired gaming backlog management platform. Integrates with IGDB's video game API.",
    stack: ["Next.js", "React", "Tailwind CSS", "Better Auth", "PostgreSQL"],
    repoUrl: "https://github.com/localalbino/questline",
    liveUrl: "https://questline.localalbino.com",
  },
  {
    name: "Watchdoc",
    period: "2025",
    description:
      "A Go CLI tool for injecting copyright headers into source files. Works agnostic of an editor and could be integrated into a CI flow.",
    stack: ["Go", "Cobra CLI", "Automation"],
    repoUrl: "https://github.com/localalbino/watchdoc",
  },
  {
    name: "Zone Radio",
    period: "2025",
    description:
      "Game-inspired Spotify music management tool. Integrates Spotify's API using a PKCE flow.",
    stack: ["TypeScript", "Electron", "React", "Tailwind CSS", "REST APIs"],
    repoUrl: "https://github.com/localalbino/zone-radio",
  },
  {
    name: "Carts",
    period: "2026 (In progress)",
    description:
      "Fantasy console with a custom bytecode VM and scripting language in early development. Web and native frontends are both planned.",
    stack: ["Rust", "Systems", "WASM"],
    repoUrl: "https://github.com/localalbino/carts",
  },
];

const currentYear = new Date().getFullYear();

export default function App() {
  return (
    <Page id="top">
      <Header bg="default" padding="lg" spacing="md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Eyebrow>
            {profile.location} · {profile.status}
          </Eyebrow>
          <ThemeSwitcher />
        </div>

        <div className="space-y-2">
          <Display cursor>{profile.name}</Display>
          <Text as="p" size="lg" tone="sand">
            {profile.title}
          </Text>
        </div>

        <Lead>{profile.tagline}</Lead>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {profile.links.map((item) =>
              item.copyValue !== undefined ? (
                <CopyLink key={item.label} value={item.copyValue}>
                  {item.label}
                </CopyLink>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  external={item.external}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>

          <nav
            aria-label="Section navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
          >
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} subtle>
                <span aria-hidden="true" className="text-fg-subtle">
                  #
                </span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Header>

      <Main>
        <Section id="about" bg="dark">
          <Heading as="h2">About Me</Heading>

          <div className="space-y-4">
            {about.paragraphs.map((paragraph, index) => (
              <Text key={index}>{paragraph}</Text>
            ))}
          </div>

          <div className="space-y-2.5 pt-1">
            <Text
              size="xs"
              tone="muted"
              className="uppercase tracking-[0.12em]"
            >
              Skills &amp; Tools
            </Text>
            <InlineCodeList items={about.skills} />
          </div>
        </Section>

        <Section id="education" bg="default">
          <Heading as="h2">Education</Heading>

          <div className="space-y-8">
            {education.map((item, index) => (
              <article
                key={`${item.institution}-${item.degree}`}
                className="space-y-3"
              >
                {index > 0 && <Divider className="mb-8" />}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <Heading as="h3" prefix={false}>
                      {item.degree}
                    </Heading>
                    <Text size="sm" tone="dim">
                      {item.institution} · {item.location}
                    </Text>
                  </div>
                  <Text size="xs" tone="muted" className="shrink-0">
                    {item.period}
                  </Text>
                </div>

                {item.details && (
                  <Text size="sm" tone="dim">
                    {item.details}
                  </Text>
                )}

                {item.highlights.length > 0 && (
                  <List>
                    {item.highlights.map((highlight, i) => (
                      <ListItem key={i}>{highlight}</ListItem>
                    ))}
                  </List>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" bg="dark">
          <Heading as="h2">Experience</Heading>

          <div className="space-y-8">
            {experience.map((item, index) => (
              <article
                key={`${item.company}-${item.role}`}
                className="space-y-3"
              >
                {index > 0 && <Divider className="mb-8" />}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <Heading as="h3" prefix={false}>
                      {item.role}
                    </Heading>
                    <Text size="sm" tone="dim">
                      <Text as="span" size="sm" tone="sand">
                        {item.company}
                      </Text>{" "}
                      · {item.location}
                    </Text>
                  </div>
                  <Text size="xs" tone="muted" className="shrink-0">
                    {item.period}
                  </Text>
                </div>

                {item.summary && (
                  <Text size="sm" tone="dim">
                    {item.summary}
                  </Text>
                )}

                {item.highlights.length > 0 && (
                  <List>
                    {item.highlights.map((highlight, i) => (
                      <ListItem key={i}>{highlight}</ListItem>
                    ))}
                  </List>
                )}

                {item.stack.length > 0 && (
                  <InlineCodeList items={item.stack} className="pt-1" />
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" bg="default" grow>
          <Heading as="h2">Projects</Heading>

          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.name}
                className="flex flex-col justify-between gap-4 rounded-[2px] bg-surface-float p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <Heading as="h3" size="h4" tone="strong" prefix={false}>
                      {project.name}
                    </Heading>
                    <Text size="xs" tone="muted" className="shrink-0">
                      {project.period}
                    </Text>
                  </div>

                  <Text size="sm" tone="dim">
                    {project.description}
                  </Text>
                </div>

                <div className="space-y-3">
                  <InlineCodeList items={project.stack} className="gap-y-1.5" />

                  {(project.repoUrl || project.liveUrl) && (
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      {project.repoUrl && (
                        <Link href={project.repoUrl} external>
                          Source
                        </Link>
                      )}
                      {project.liveUrl && (
                        <Link href={project.liveUrl} external>
                          Live
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>
      </Main>

      <Footer bg="dark">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Text size="xs" tone="muted">
            {profile.name} · {currentYear}
          </Text>
          <Link href="#top" subtle className="text-xs">
            ↑ Back to top
          </Link>
        </div>
      </Footer>
    </Page>
  );
}
