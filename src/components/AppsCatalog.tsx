import React, { useEffect, useState } from 'react';
import Package from 'lucide-react/dist/esm/icons/package';
import Download from 'lucide-react/dist/esm/icons/download';
import Github from 'lucide-react/dist/esm/icons/github';
import { Tooltip } from './Tooltip';

const MINT = '#7CF5D3';
const PINK = '#FF1E89';
const GOLD = '#FFD700';

/**
 * The Shelf — shipped & published things, with one honest way to get each.
 * Rules (catalog plan, 2026-12-19): if a store published it, link the store
 * (official badge where one exists, unmodified); if it lives on GitHub,
 * the button goes straight to the right file for your system — never the
 * repo front page. Nothing in review gets a store link (no dead links).
 * Every outbound CTA carries data-store-product / data-store-name so GA
 * logs a store_click (see lib/analytics.ts).
 */

function StatusChip({ label, tone }: { label: string; tone: 'live' | 'pending' }) {
  const color = tone === 'live' ? MINT : GOLD;
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest"
      style={{ borderColor: `${color}66`, color }}
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
      {label}
    </span>
  );
}

function CardShell({
  name,
  version,
  blurb,
  children,
}: {
  name: string;
  version: string;
  blurb: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-3xl border border-zinc-800 bg-[#121212] p-6 md:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <img
          src="/coder-girl-avatar.jpg"
          alt="Sonja Kelley, the coder girl — Dollhouse Deviants developer avatar"
          className="h-12 w-12 rounded-full border-2 object-cover"
          style={{ borderColor: PINK }}
          loading="lazy"
        />
        <div>
          <h3 className="text-xl font-black uppercase tracking-wide text-white">{name}</h3>
          <p className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: MINT }}>
            {version}
          </p>
        </div>
      </div>
      <p className="max-w-3xl text-sm font-medium leading-relaxed text-zinc-200">{blurb}</p>
      {children}
      <p className="mt-6 border-t border-zinc-800 pt-4 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
        Sonja On Fire ★ Coder ★ Dev Girl · github.com/musclehed03 · dollhousedeviants.com
      </p>
    </article>
  );
}

const btnBase =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold uppercase tracking-widest transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

function ScrollbarsCard() {
  return (
    <CardShell
      name="Deviant Pink Scrollbars"
      version="v2.12 — Browser extension"
      blurb="Big, finger-friendly pink scrollbars you can resize, recolor, or switch off — with typed colorblind palettes including achromatopsia, fast tooltips, and settings you can try in place. An accessibility tool first; the pink is just honest advertising."
    >
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <StatusChip label="Live — Chrome" tone="live" />
        <StatusChip label="Edge: v2.11 live · v2.12 in review" tone="pending" />
        <StatusChip label="Firefox: in review" tone="pending" />
        <StatusChip label="Opera: in review" tone="pending" />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Tooltip content="Install Deviant Pink Scrollbars from the Chrome Web Store">
          <a
            href="https://chromewebstore.google.com/detail/ikgmjjfoekgnbaeblokbibfggbpbinpa"
            target="_blank"
            rel="noopener noreferrer"
            data-store-product="deviant-pink-scrollbars"
            data-store-name="chrome-web-store"
            className="inline-flex min-h-[48px] items-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <img
              src="/badges/chrome-web-store-badge.png"
              alt="Available in the Chrome Web Store — get Deviant Pink Scrollbars"
              width={206}
              height={58}
              className="h-[58px] w-[206px]"
            />
          </a>
        </Tooltip>
        <Tooltip content="Get Deviant Pink Scrollbars on Microsoft Edge Add-ons">
          <a
            href="https://microsoftedge.microsoft.com/addons/detail/lpmjjdeeepnjpakemnkdndiflipjdmca"
            target="_blank"
            rel="noopener noreferrer"
            data-store-product="deviant-pink-scrollbars"
            data-store-name="edge-add-ons"
            className={btnBase}
            style={{ backgroundColor: PINK, color: '#fff' }}
          >
            <Download size={16} aria-hidden="true" /> Get it on Edge
          </a>
        </Tooltip>
      </div>
      <div className="mt-5 grid gap-4 text-sm leading-relaxed text-zinc-300 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: MINT }}>
            Added in 2.12
          </p>
          <p className="mt-1">
            The scrollbar steps aside for menus: when a website menu, popover, or
            dialog opens over the bar&apos;s edge, the bar hides until the menu
            closes — then it comes right back. Menus always win.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: MINT }}>
            Fixed in 2.12
          </p>
          <p className="mt-1">
            The strip painting over website dropdown menus at the edge of the
            window, which made the items underneath impossible to click —
            reported live on an AWS console menu, fixed and click-tested.
          </p>
        </div>
      </div>
    </CardShell>
  );
}

function DeviantScopeCard() {
  return (
    <CardShell
      name="Le'DeviantScope"
      version="v1.0.0 — Android app"
      blurb="A light-bending visual instrument: four visualizer types over your own music and live streams, a live-only microphone mode that never records, playlists and a real queue, 30 languages, and the full Dollhouse Deviants Sensory Suite. Educational and performance tool in one."
    >
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <StatusChip label="Live on Amazon Appstore" tone="live" />
        <Tooltip content="Get Le'DeviantScope on the Amazon Appstore">
          <a
            href="https://www.amazon.com/gp/product/B0HWWKWVWW"
            target="_blank"
            rel="noopener noreferrer"
            data-store-product="le-deviantscope"
            data-store-name="amazon-appstore"
            className="inline-flex min-h-[48px] items-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <img
              src="/badges/amazon-appstore-badge.png"
              alt="Available at Amazon Appstore — get Le'DeviantScope"
              width={197}
              height={58}
              className="h-[58px] w-[197px]"
            />
          </a>
        </Tooltip>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300">
        Live December 21, 2026 for Fire Tablets. The 1.1.0 update — Deviant
        NomosLock™ built in — is in Amazon review now and arrives as a free
        update when it clears.
      </p>
    </CardShell>
  );
}

type FlowDownload = { label: string; url: string; format: string };
type FlowManifest = {
  version: string;
  releasePage: string;
  downloads: Record<string, FlowDownload>;
  macos: null;
};

const FLOW_FALLBACK: FlowManifest = {
  version: '0.1.0-beta7.21',
  releasePage: 'https://github.com/musclehed03/Flow-Desktop/releases/tag/v0.1.0-beta7.21',
  downloads: {
    'windows-x64': {
      label: 'Windows (most PCs) — installer',
      url: 'https://github.com/musclehed03/Flow-Desktop/releases/download/v0.1.0-beta7.21/Flow_0.1.0-beta7.21_windows_x64-setup.exe',
      format: 'windows',
    },
    'linux-x64-deb': {
      label: 'Linux (Ubuntu / Mint / Debian) — .deb',
      url: 'https://github.com/musclehed03/Flow-Desktop/releases/download/v0.1.0-beta7.21/Flow_0.1.0-beta7.21_linux_amd64.deb',
      format: 'deb',
    },
    'linux-x64-appimage': {
      label: 'Linux (any distro) — AppImage',
      url: 'https://github.com/musclehed03/Flow-Desktop/releases/download/v0.1.0-beta7.21/Flow_0.1.0-beta7.21_linux_amd64.AppImage',
      format: 'appimage',
    },
  },
  macos: null,
};

const FLOW_STEPS: Record<string, string[]> = {
  windows: [
    'Tap Install — the setup file downloads.',
    'Open the downloaded file (it is in your Downloads folder).',
    'If Windows asks about a new app, tap “More info”, then “Run anyway” — then follow the installer.',
  ],
  deb: [
    'Tap Install — the .deb file downloads.',
    'Open it with your software installer (usually a double-click).',
    'Tap Install, then open Flow from your apps menu.',
  ],
  appimage: [
    'Tap Install — the AppImage file downloads.',
    'Right-click it → Properties → tick “Allow executing as program” (or run chmod +x on it).',
    'Double-click to run. Nothing to install — the file is the app.',
  ],
  rpm: [
    'Tap Install — the .rpm file downloads.',
    'Open it with your software installer (usually a double-click).',
    'Tap Install, then open Flow from your apps menu.',
  ],
};

function detectFlowKey(m: FlowManifest): string {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('win')) return 'windows-x64';
  if (ua.includes('linux') || ua.includes('x11')) {
    return m.downloads['linux-x64-deb'] ? 'linux-x64-deb' : Object.keys(m.downloads)[0];
  }
  return 'windows-x64';
}

function FlowInstall() {
  const [manifest, setManifest] = useState<FlowManifest>(FLOW_FALLBACK);
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    fetch('/flow/version.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('manifest'))))
      .then((data: FlowManifest) => {
        if (live && data && data.downloads) setManifest(data);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);

  const keys = Object.keys(manifest.downloads);
  const selected = choice && manifest.downloads[choice] ? choice : detectFlowKey(manifest);
  const current = manifest.downloads[selected];
  const steps = FLOW_STEPS[current?.format] || FLOW_STEPS.windows;
  const isPhone = typeof navigator !== 'undefined' && /android|iphone|ipad/i.test(navigator.userAgent);

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-3">
        <StatusChip label={`Current version — beta${manifest.version.replace('0.1.0-beta', '')}`} tone="live" />
        <StatusChip label="Free — GitHub Releases" tone="live" />
      </div>
      {current && (
        <div className="mt-5">
          <Tooltip content={`Download Flow ${manifest.version} for your system`}>
            <a
              href={current.url}
              data-store-product="flow-dollhouse-deviants-tuned"
              data-store-name="github-releases"
              className={btnBase}
              style={{ backgroundColor: PINK, color: '#fff' }}
            >
              <Download size={18} aria-hidden="true" /> Install the current version
            </a>
          </Tooltip>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
            Picked for your system: {current.label}
          </p>
          {isPhone && (
            <p className="mt-2 max-w-xl text-sm font-medium text-zinc-200">
              You&apos;re on a phone — Flow is a desktop app. Open this page on
              your computer, or pick your computer&apos;s system below and send
              yourself the link.
            </p>
          )}
        </div>
      )}
      <div className="mt-5 max-w-xl rounded-2xl border border-zinc-800 bg-black/40 p-5">
        <p className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: MINT }}>
          Installing takes 3 steps
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm font-medium leading-relaxed text-zinc-100">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
      <div className="mt-5">
        <label
          htmlFor="flow-os-picker"
          className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-300"
        >
          Not your system? Pick yours:
        </label>
        <select
          id="flow-os-picker"
          value={selected}
          onChange={(e) => setChoice(e.target.value)}
          className="mt-2 block min-h-[48px] w-full max-w-xl rounded-xl border border-zinc-700 bg-[#0a0a0a] px-4 py-3 text-sm font-medium text-white"
        >
          {keys.map((k) => (
            <option key={k} value={k}>
              {manifest.downloads[k].label}
            </option>
          ))}
        </select>
        <p className="mt-2 text-sm text-zinc-400">
          Mac: no Mac build yet — Flow is Windows and Linux today.{' '}
          <a
            href={manifest.releasePage}
            target="_blank"
            rel="noopener noreferrer"
            data-store-product="flow-dollhouse-deviants-tuned"
            data-store-name="github-releases-page"
            className="font-bold text-white underline decoration-[#FF1E89] underline-offset-4 hover:text-[#FF69B4]"
          >
            All files on the release page
          </a>
        </p>
      </div>
    </div>
  );
}

function FlowCard() {
  return (
    <CardShell
      name="Flow — Dollhouse Deviants Tuned"
      version="Music + music-video player — Desktop"
      blurb="Sonja's fork of Flow, tuned into one player for music and music videos: Cast to your TVs, a queue that stays music videos, Last.fm scrobbling with your own key, and the uniform Deviant controls. This is the app the whole shop runs on."
    >
      <FlowInstall />
    </CardShell>
  );
}

function DevToolCard({
  name,
  version,
  blurb,
  repo,
  product,
}: {
  name: string;
  version: string;
  blurb: string;
  repo: string;
  product: string;
}) {
  return (
    <CardShell name={name} version={version} blurb={blurb}>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <StatusChip label="Open source — GitHub" tone="live" />
        <Tooltip content={`Open ${name} on GitHub`}>
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            data-store-product={product}
            data-store-name="github"
            className={btnBase}
            style={{ backgroundColor: '#1A1A1A', color: '#fff', border: `1px solid ${MINT}66` }}
          >
            <Github size={16} aria-hidden="true" /> Get it on GitHub
          </a>
        </Tooltip>
      </div>
      <p className="mt-3 text-sm text-zinc-400">
        A developer tool — install from GitHub, or ask the AI built into GitHub
        to walk you through it.
      </p>
    </CardShell>
  );
}

export default function AppsCatalog() {
  return (
    <section aria-labelledby="the-shelf" className="mt-16">
      <div className="mb-6 flex items-center gap-3">
        <Package size={22} style={{ color: PINK }} aria-hidden="true" />
        <h2
          id="the-shelf"
          className="box-decoration-clone rounded-md bg-[#121212]/75 px-2 py-1 text-2xl font-black uppercase tracking-widest text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_0_3px_rgba(0,0,0,0.9)] md:text-3xl"
        >
          Shipped — <span style={{ color: PINK }}>take it home</span>
        </h2>
      </div>
      <p className="mb-8 w-fit max-w-2xl box-decoration-clone rounded-md bg-[#121212]/75 px-2 py-1 text-base font-medium leading-relaxed text-zinc-100 [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_0_3px_rgba(0,0,0,0.9)]">
        Finished things, published things, one honest way to get each: the
        store button when a store carries it, one big install button when it
        lives on GitHub. If it says “in review”, it is — no fake install
        buttons here.
      </p>
      <div className="space-y-6">
        <ScrollbarsCard />
        <DeviantScopeCard />
        <FlowCard />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DevToolCard
            name="No-Cover Tool"
            version="v0.2.0 — Developer tool"
            blurb="The no-cover rule as a command: it fails the build when a fixed or floating element covers readable text, a button, or a tappable control at any viewport width — the ship-blocker check every Dollhouse Deviants project runs."
            repo="https://github.com/Dollhouse-Deviants-Co/-No-Cover-"
            product="no-cover-tool"
          />
          <DevToolCard
            name="DD's TM/C Tool"
            version="v0.1.0 — Developer tool"
            blurb="A trademark/copyright checker for app interfaces: inventories your UI strings, tooltips, and icon glyphs, compares them against the big players, and hands you a USPTO-ready report — the gap nobody checks before shipping."
            repo="https://github.com/musclehed03/DD-s-TM-C-Tool"
            product="dds-tmc-tool"
          />
        </div>
      </div>
    </section>
  );
}
