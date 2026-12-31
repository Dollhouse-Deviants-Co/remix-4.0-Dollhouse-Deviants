import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Download, Code2, Briefcase, Camera, MessageCircle, AtSign, Hash, Cloud, Send, Newspaper } from 'lucide-react';

/**
 * Connect With Sonja — personal link hub.
 * These are Sonja's own accounts for connecting with her, NOT
 * Dollhouse Deviants brand socials (those come later, separately).
 * Facebook and Snapchat are deliberately excluded (Sonja, 2026-12-12) —
 * that exclusion is for Sonja's personal accounts. The Dollhouse Deviants
 * brand Facebook Page (created 2026-12-30) is listed separately below,
 * clearly labeled as the brand, per Sonja's 2026-12-30 SEO decision.
 * Adult links never appear here; the public site stays PG-13.
 */
const MEDIA_KIT_URL = '/media-kit.pdf';

interface LinkItem {
  label: string;
  handle: string;
  href: string;
  blurb: string;
  icon: React.ReactNode;
  relMe?: boolean;
}

const GROUPS: { title: string; items: LinkItem[] }[] = [
  {
    title: 'Build With Me',
    items: [
      {
        label: 'GitHub',
        handle: '@musclehed03',
        href: 'https://github.com/musclehed03',
        blurb: 'Open-source builds, forks, and the scrollbar extension',
        icon: <Code2 size={22} />,
      },
      {
        label: 'LinkedIn',
        handle: 'Sonja Kelley',
        href: 'https://www.linkedin.com/in/sonja-kelley-963a0644',
        blurb: 'Founder & CEO, Dollhouse Deviants — consulting and collaboration',
        icon: <Briefcase size={22} />,
      },
      {
        label: 'Hacker News',
        handle: '@musclehed03',
        href: 'https://news.ycombinator.com/user?id=musclehed03',
        blurb: 'Dev discussion, agent memory, accessibility in practice',
        icon: <Newspaper size={22} />,
      },
    ],
  },
  {
    title: 'Follow Along',
    items: [
      {
        label: 'Instagram',
        handle: '@sonja.on.fire',
        href: 'https://www.instagram.com/sonja.on.fire',
        blurb: 'Builds, jewelry, and daily dev notes in pictures',
        icon: <Camera size={22} />,
      },
      {
        label: 'Threads',
        handle: '@sonja.on.fire',
        href: 'https://www.threads.net/@sonja.on.fire',
        blurb: 'Same fire, more words',
        icon: <AtSign size={22} />,
      },
      {
        label: 'X',
        handle: '@Sonja_On_Fire',
        href: 'https://x.com/Sonja_On_Fire',
        blurb: 'Quick hits from the workbench',
        icon: <Hash size={22} />,
      },
      {
        label: 'TikTok',
        handle: '@sonja.on.fire',
        href: 'https://www.tiktok.com/@sonja.on.fire',
        blurb: 'Short-form builds and maker life',
        icon: <PlayIcon />,
      },
      {
        label: 'Mastodon',
        handle: '@SonjaOnFire@mastodon.social',
        href: 'https://mastodon.social/@SonjaOnFire',
        blurb: 'Accessibility, indie dev, trans joy, neurodivergent community',
        icon: <MessageCircle size={22} />,
        relMe: true,
      },
      {
        label: 'Bluesky',
        handle: '@sonjaonfire.bsky.social',
        href: 'https://bsky.app/profile/sonjaonfire.bsky.social',
        blurb: 'Dev notes and community, SFW here',
        icon: <Cloud size={22} />,
      },
      {
        label: 'Telegram',
        handle: '@sonja_gram',
        href: 'https://t.me/sonja_gram',
        blurb: 'Sonja-On-Fire-Gram — dev notes and builds channel',
        icon: <Send size={22} />,
      },
    ],
  },
  {
    title: 'Dollhouse Deviants — The Brand',
    items: [
      {
        label: 'Facebook Page',
        handle: 'Dollhouse Deviants',
        href: 'https://www.facebook.com/DollhouseDeviants',
        blurb: 'The brand’s Facebook Page — website features and new drops (not Sonja’s personal profile)',
        icon: <Newspaper size={22} />,
      },
    ],
  },
];

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function Links() {
  return (
    <main className="bg-black text-zinc-300 min-h-screen px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-[#FF1E89] font-black uppercase tracking-[0.2em] text-3xl glow-shift glow-pink glow-s9">
          Connect With Sonja
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          I'm Sonja Kelley — solo full-stack dev in Iowa, founder of Dollhouse Deviants.
          These are my personal accounts: where I build in public, post daily, and actually
          answer. This is a real person, just busy — human in the loop, always.
        </p>

        {GROUPS.map((group) => (
          <section key={group.title} className="mt-12" aria-label={group.title}>
            <h2 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-4">
              {group.title}
            </h2>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel={item.relMe ? 'me noopener noreferrer' : 'noopener noreferrer'}
                    className="flex items-center gap-4 border border-zinc-800 hover:border-[#FF1E89] bg-[#121212] px-5 py-4 min-h-[64px] transition-colors group"
                  >
                    <span className="text-[#FF1E89] shrink-0" aria-hidden="true">{item.icon}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-white font-bold uppercase tracking-widest text-sm">
                        {item.label}{' '}
                        <span className="text-zinc-400 normal-case tracking-normal font-normal">{item.handle}</span>
                      </span>
                      <span className="block text-xs text-zinc-400 mt-1">{item.blurb}</span>
                    </span>
                    <ExternalLink size={16} className="text-zinc-500 group-hover:text-[#FF1E89] shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mt-12" aria-label="Media kit">
          <h2 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-4">
            Press &amp; Collaboration
          </h2>
          <a
            href={MEDIA_KIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border border-[#FF1E89] bg-[#121212] px-5 py-4 min-h-[64px] hover:bg-[#1A1A1A] transition-colors"
          >
            <Download size={22} className="text-[#FF1E89] shrink-0" aria-hidden="true" />
            <span className="flex-1">
              <span className="block text-white font-bold uppercase tracking-widest text-sm">Download Media Kit</span>
              <span className="block text-xs text-zinc-400 mt-1">Brand assets, bio, and collaboration info</span>
            </span>
          </a>
          <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
            Looking for the brand itself? Start at{' '}
            <Link to="/our-story" className="text-[#FF69B4] hover:text-white">Our Story</Link>,{' '}
            <Link to="/studio" className="text-[#FF69B4] hover:text-white">The Studio</Link>, or{' '}
            <Link to="/boutique" className="text-[#FF69B4] hover:text-white">The Boutique</Link>.
            Dollhouse Deviants brand socials are coming separately — these links are me.
          </p>
        </section>
      </div>
    </main>
  );
}
