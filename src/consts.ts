export const SITE_TITLE = 'Cameron Sjo';

// Terminal-prompt wordmark, matching the blog's `blog.` No trailing period —
// Header.astro renders this inside `.wordmark`, whose `::after` already
// supplies the burnished accent stop; a literal one here double-stops it.
export const SITE_WORDMARK = 'cameron';

// The page title and the line above it. Together they are the description
// that search results and link previews show.
export const SITE_ROLE = 'Principal Software Engineer in AI security.';
export const SITE_TAGLINE = 'I build things, then tune them until they sing.';
export const SITE_DESCRIPTION = `${SITE_ROLE} ${SITE_TAGLINE}`;

export const GITHUB_URL = 'https://github.com/cameronsjo';

/**
 * The "properties" index — every project site this root page links out to.
 * Single source for the landing list. Hrefs are ABSOLUTE root paths to
 * separate GitHub Pages deployments; they must NOT route through withBase().
 */
export interface Project {
  title: string;
  blurb: string;
  href: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Blog',
    blurb:
      'Notes on software, AI security, and tuning systems until they sing.',
    href: '/blog',
  },
  {
    title: 'Agentic 101',
    blurb:
      'A free, no-math, interactive course on how AI learns, gets trained, and gets used.',
    href: '/agentic-101',
  },
  {
    title: 'Today',
    blurb:
      'A daily new tab page that Claude writes from your browser history.',
    href: '/today',
  },
  {
    title: 'Agentic Harnesses',
    blurb:
      'Four agentic coding harnesses compared, with an interactive loop visualizer.',
    href: '/agentic-harnesses',
  },
  {
    title: 'Spec-Driven Development Tools',
    blurb:
      'Eleven spec-driven tools compared — feature matrix and use-case heatmap.',
    href: '/spec-compare',
  },
  {
    title: 'Understanding Claude Code',
    blurb:
      'Claude Code, concept by concept — forks, subagents, and the ideas that catch people.',
    href: '/understanding-claude-code',
  },
  {
    // A separate project Pages site (cameronsjo/artificer) mounted at
    // /artificer/ — it owns this path and shadows any in-site route here.
    // No trailing slash, like every other href: slug() renders the href as
    // the row name, and Pages redirects /artificer to /artificer/.
    title: 'Artificer Design System',
    blurb:
      'The dark-first design system these sites are built on — intent, components, and how it grew.',
    href: '/artificer',
  },
];
