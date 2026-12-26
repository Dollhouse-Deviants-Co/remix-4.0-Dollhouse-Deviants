import React from 'react';
import Layout from '../components/Layout';
import { Shield } from 'lucide-react';

export default function SocialHoppaPrivacy() {
  return (
    <Layout>
      <div className="w-full max-w-4xl mx-auto space-y-12">
        <header className="mb-20 border-b border-zinc-900 pb-10">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="text-[#FF69B4]" size={32} />
            <span className="text-xs uppercase tracking-[0.4em] font-bold text-zinc-600">
              Privacy Policy
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Privacy Policy — DD's - Social Hoppa'™
          </h1>
          <p className="mt-4 text-zinc-500 italic max-w-2xl">Another quality offering from Dollhouse Deviants.</p>
          <p className="mt-4 text-zinc-500 italic max-w-2xl">Version 1.0 · Effective: December 26, 2026 · Last updated: December 26, 2026</p>
        </header>
        <div className="space-y-16 text-sm leading-relaxed tracking-wide text-zinc-400">
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">1. Who we are</h2>
            <p className="mb-4">DD's - Social Hoppa' ("Hoppa'", "the app") is a social media management app made by Dollhouse Deviants (Sonja Kelley, sole proprietor), Gilbertville, Iowa, USA.</p>
            <p className="mb-4">Contact: Dollhouse Deviants, PO Box 556, Gilbertville, IA 50634 · musclehed03@gmail.com · +1 319 254 5780.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">2. The short version</h2>
            <ul className="list-disc pl-6 space-y-3 mb-4 text-zinc-400">
              <li>We collect the least data we can run the app on.</li>
              <li>We never sell your data. Ever.</li>
              <li>We run no ads and no third-party ad trackers.</li>
              <li>We never train AI models on your data.</li>
              <li>What you connect, you can disconnect — and disconnecting deletes it, backups included, within 30 days.</li>
              <li>Jax, your persona, is built from templates and your quiz answers. It is yours.</li>
            </ul>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">3. What we collect, and why</h2>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.1 Account information</h3>
            <p className="mb-4">Email address and password (stored hashed) to create and secure your account. Your date of birth, used once to confirm you meet the app's 16+ age requirement and to place accounts in the right tier (16–17 teen tier, or 18+). We store the tier result.</p>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.2 Persona and quiz data</h3>
            <p className="mb-4">Your quiz answers, the stance you chose for each run (as I am / as I was / as I want to be seen / as I should be seen), the dimension scores and persona versions formed from them, your preset and presentation choices, and your interest picks. This data is the product: it is how Jax learns to sound like you. Persona profiles are versioned, and restarting a persona never deletes your posts or history.</p>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.3 Appearance and representation choices</h3>
            <p className="mb-4">The choices you make about how Jax represents you — fur, markings, eyes, identity presentation, assistive devices, prosthetics, amputation levels, and similar options — plus anything you self-report in the app. These choices are always yours, always optional, and always changeable. We never infer them.</p>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.4 Connected social accounts</h3>
            <p className="mb-4">When you connect a social platform, we store that platform's access token, encrypted. With your authorization we sync your own content from that platform: your posts, replies and mentions to you, and engagement counts on your content. We also record interaction signals — who interacts with your content, how often, and when we first saw it — so the app can show you your own patterns. We access only what the platform's authorization you approved allows.</p>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.5 Content you create</h3>
            <p className="mb-4">Drafts, scheduled posts, and posts you approve for sending, along with their delivery results per platform.</p>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.6 Payment information</h3>
            <p className="mb-4">Subscriptions are processed by our payment provider. We never receive or store your full card number, CVV, or expiry date. We store a customer reference, your subscription status, and which features your plan unlocks.</p>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.7 Settings and device information</h3>
            <p className="mb-4">Your accessibility settings, per-device layout choices, language choice, and basic technical information needed to run and secure the app (such as sign-in and error logs).</p>
            <h3 className="text-white font-bold tracking-wide text-base mt-8 mb-3">3.8 Requests and messages you send us</h3>
            <p className="mb-4">Representation requests, support messages, and reports, kept so we can act on them and show you their status truthfully.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">4. How we use your data</h2>
            <p className="mb-4">Only to run the app for you: forming and updating your persona, building your inbox and heat views, drafting in your voice for your approval, scheduling and sending what you approve, syncing your devices, keeping the service secure, and meeting legal obligations. Nothing else.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">5. What we never do</h2>
            <ul className="list-disc pl-6 space-y-3 mb-4 text-zinc-400">
              <li>Never sell, rent, or trade your personal data.</li>
              <li>Never use your data for advertising, ours or anyone else's.</li>
              <li>Never train AI models on your content, answers, or interactions.</li>
              <li>Never access a connected account beyond the authorization you granted.</li>
              <li>Never post anything from your accounts without your explicit approval of that item.</li>
            </ul>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">6. Sharing</h2>
            <p className="mb-4">We share data only with the service providers who run the app's infrastructure (hosting, payment processing), under agreements that limit them to providing their service. We may disclose information if the law requires it. If the app is ever sold or transferred, your data moves with it only under this policy or a successor policy that protects it at least as much, and we will tell you first.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">7. Platform data</h2>
            <p className="mb-4">Data from connected platforms is also governed by those platforms' own terms and privacy policies. When you disconnect a platform in Hoppa', we revoke and delete its token and delete the data synced from it.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">8. Retention and deletion</h2>
            <ul className="list-disc pl-6 space-y-3 mb-4 text-zinc-400">
              <li>Connected-platform data is kept only while that account stays connected. On disconnect it is deleted, and backup copies are purged within 30 days.</li>
              <li>If you delete your Hoppa' account, your account data, persona data, and connected-platform data are deleted on the same terms.</li>
              <li>Records we must keep for tax, payment, or legal reasons are kept only as long as the law requires, and nothing else rides along with them.</li>
            </ul>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">9. Security</h2>
            <p className="mb-4">Access tokens are encrypted at rest; data moves over encrypted connections; access inside our systems is limited to what the work requires. No system is perfect, and we will tell affected users promptly if a breach exposes their data.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">10. Your choices and rights</h2>
            <p className="mb-4">You can view, correct, export, and delete your information from inside the app or by contacting us. You can disconnect any platform, restart your persona, and change any representation choice at any time. Depending on where you live, you may have additional rights (access, portability, objection, complaint to a regulator) — we honor them wherever they apply.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">11. Users aged 16–17</h2>
            <p className="mb-4">Hoppa' is 16+. Accounts for 16–17-year-olds run in a teen tier with age-appropriate limits. We collect the same minimum from teen accounts as from adult ones, run no ads to anyone, and sell no one's data.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">12. Cookies and local storage</h2>
            <p className="mb-4">The app uses the minimum storage needed to keep you signed in, remember your settings, and hold your per-device layout. No advertising cookies, no cross-site trackers.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">13. International users</h2>
            <p className="mb-4">Hoppa' is operated from the United States. If you use it from elsewhere, your data is processed in the US under this policy. The app speaks many languages; this policy's controlling language is English.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">14. Changes to this policy</h2>
            <p className="mb-4">This policy is versioned. When we change it, we will update the version and date at the top, note the change in the change log below, and — for changes that matter — tell you in the app before they take effect. New features that need new kinds of data get a new section here first, never a quiet edit.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">15. Contact</h2>
            <p className="mb-4">Questions, requests, or complaints: Dollhouse Deviants, PO Box 556, Gilbertville, IA 50634 · musclehed03@gmail.com · +1 319 254 5780.</p>
          </section>
          <section className="bg-zinc-900/10 border border-zinc-800 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF69B4]/50 transition-colors">
            <h2 className="text-white font-black tracking-widest text-lg mb-6">Change log</h2>
            <ul className="list-disc pl-6 space-y-3 mb-4 text-zinc-400">
              <li>v1.0 — December 26, 2026 — Initial policy.</li>
            </ul>
          </section>
        </div>
      </div>
    </Layout>
  );
}
