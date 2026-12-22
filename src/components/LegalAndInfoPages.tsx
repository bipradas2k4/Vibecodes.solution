import React, { useState } from 'react';
import { ArrowLeft, Check, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

export type PageRoute =
  | '/'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/terms'
  | '/refund-policy'
  | '/shipping-delivery'
  | '/antigravity-remote-guide';

interface LegalPageProps {
  route: Exclude<PageRoute, '/' | '/antigravity-remote-guide'>;
  onNavigate: (path: PageRoute) => void;
}

const PAGE_META: Record<
  Exclude<PageRoute, '/' | '/antigravity-remote-guide'>,
  { badge: string; title: string; subtitle: string; updated: string }
> = {
  '/about': {
    badge: 'ABOUT BEPRO.AI',
    title: 'BUILT TO STOP VULNERABLE AI CODE',
    subtitle:
      'Independent security engineering prompt library founded by Bipra Das to help developers ship production-safe software with AI coding assistants.',
    updated: 'December 21, 2026',
  },
  '/contact': {
    badge: 'SUPPORT & INQUIRIES',
    title: 'CONTACT US',
    subtitle:
      'Questions about Razorpay billing, prompt licensing, custom team rulesets, or security disclosures? Reach our team directly.',
    updated: 'December 21, 2026',
  },
  '/privacy-policy': {
    badge: 'LEGAL & ADSENSE COMPLIANCE',
    title: 'PRIVACY POLICY',
    subtitle:
      'How Bepro.ai handles entitlement cookies, Razorpay payment verification, and Google AdSense / Search Console disclosures.',
    updated: 'December 21, 2026',
  },
  '/terms': {
    badge: 'LEGAL TERMS',
    title: 'TERMS & CONDITIONS',
    subtitle:
      'Licensing terms, acceptable use, intellectual property rights, and governing law for Bepro.ai digital prompt products.',
    updated: 'December 21, 2026',
  },
  '/refund-policy': {
    badge: 'BILLING POLICY',
    title: 'CANCELLATION & REFUND POLICY',
    subtitle:
      'Transparent refund and cancellation rules for ₹29 single prompt unlocks and ₹999 Lifetime Vault purchases via Razorpay.',
    updated: 'December 21, 2026',
  },
  '/shipping-delivery': {
    badge: 'DIGITAL FULFILLMENT',
    title: 'SHIPPING & DIGITAL DELIVERY POLICY',
    subtitle:
      'All Bepro.ai products are 100% digital software rulesets delivered instantaneously after payment verification.',
    updated: 'December 21, 2026',
  },
};

export const LegalAndInfoPage: React.FC<LegalPageProps> = ({
  route,
  onNavigate,
}) => {
  const meta = PAGE_META[route];
  const [contactSubmitted, setContactSubmitted] = useState(false);

  return (
    <section className="w-full bg-[#F8F9FA] py-12 sm:py-20">
      <div className="mx-auto max-w-[920px] px-5 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 rounded-full border border-[#111111] bg-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#D4FA33] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          <span>BACK TO HOME</span>
        </button>

        <div className="mt-8 rounded-2xl bg-white border border-[#E2E5EB] p-6 sm:p-10">
          <span className="inline-block rounded-full bg-[#D4FA33] border border-[#111111] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
            {meta.badge}
          </span>
          <h1 className="mt-4 font-display text-2xl sm:text-4xl font-black uppercase leading-[1.05] tracking-[-0.03em] text-[#111111]">
            {meta.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A6072]">
            {meta.subtitle}
          </p>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A6072]">
            LAST UPDATED: {meta.updated} · OPERATED BY BEPRO.AI
          </p>

          <div className="my-8 h-px w-full bg-[#E2E5EB]" />

          {route === '/about' && (
            <div className="space-y-6 text-sm leading-relaxed text-[#111111]">
              <div>
                <h2 className="font-display text-base font-extrabold uppercase tracking-[-0.01em]">
                  OUR MISSION
                </h2>
                <p className="mt-2 text-[#5A6072]">
                  AI coding assistants such as Cursor, Antigravity, Windsurf,
                  Claude Code, GitHub Copilot, and Bolt accelerate software
                  delivery—but default prompts frequently produce exposed
                  client-side API keys, raw SQL interpolation, missing
                  authentication checks, unverified payment webhooks, and N+1
                  query bottlenecks. Bepro.ai exists to eliminate
                  those production vulnerabilities before code is ever committed.
                </p>
              </div>
              <div>
                <h2 className="font-display text-base font-extrabold uppercase tracking-[-0.01em]">
                  HOW EVERY PROMPT IS VERIFIED
                </h2>
                <p className="mt-2 text-[#5A6072]">
                  Each system prompt in our vault is authored by Bipra Das and
                  stress-tested against real Next.js, Vite, Express, Postgres,
                  Supabase, and Razorpay/Stripe codebases. Rather than vague
                  advice, every prompt enforces deterministic threat models,
                  strict TypeScript/Zod schemas, and pre-commit verification
                  checklists.
                </p>
              </div>
              <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E5EB] p-5 flex items-start gap-3">
                <ShieldCheck
                  className="h-5 w-5 text-[#2132D9] shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <p className="text-xs text-[#5A6072]">
                  Official Website:{' '}
                  <strong className="text-[#111111]">
                    https://beproai.vercel.app
                  </strong>{' '}
                  · Support:{' '}
                  <strong className="text-[#111111]">
                    bepro318@gmail.com
                  </strong>
                </p>
              </div>
            </div>
          )}

          {route === '/contact' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-5 text-sm text-[#5A6072]">
                <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                  OFFICIAL CONTACT DETAILS
                </h2>
                <p>
                  For billing assistance, Razorpay transaction inquiries,
                  licensing, or security reports, contact us using the details
                  below. We respond within 24–48 business hours.
                </p>
                <div className="space-y-3 rounded-xl bg-[#F8F9FA] border border-[#E2E5EB] p-5 text-xs text-[#111111]">
                  <p>
                    <strong>Business Name:</strong> Bepro.ai
                  </p>
                  <p>
                    <strong>Proprietor:</strong> Bipra Das
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#2132D9]" strokeWidth={2} />
                    <span>bepro318@gmail.com</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#2132D9]" strokeWidth={2} />
                    <span>+91 7001008912</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#2132D9]" strokeWidth={2} />
                    <span>West Bengal, India</span>
                  </p>
                </div>
              </div>

              <div>
                {contactSubmitted ? (
                  <div className="rounded-xl bg-[#D4FA33] border border-[#111111] p-6 text-[#111111]">
                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-[#D4FA33]">
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    </div>
                    <h3 className="mt-3 font-display text-base font-extrabold uppercase">
                      MESSAGE RECEIVED
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed">
                      Thank you for reaching out. Our team will reply to your
                      email within 24–48 business hours.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#111111]"
                      >
                        YOUR NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Bipra Das"
                        className="mt-1.5 w-full rounded-xl border border-[#E2E5EB] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#2132D9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#111111]"
                      >
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E2E5EB] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#2132D9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-msg"
                        className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#111111]"
                      >
                        MESSAGE
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={4}
                        required
                        placeholder="How can we help?"
                        className="mt-1.5 w-full rounded-xl border border-[#E2E5EB] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#2132D9] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#2132D9] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#111111] cursor-pointer"
                    >
                      SEND MESSAGE
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {route === '/privacy-policy' && (
            <div className="space-y-5 text-sm leading-relaxed text-[#5A6072]">
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                1. INFORMATION WE COLLECT
              </h2>
              <p>
                Bepro.ai operates without requiring user accounts for
                browsing free prompts. When you purchase a Pro prompt (₹29) or
                the Lifetime Vault (₹999), checkout is processed securely by
                Razorpay. We do not collect or store your credit/debit card
                numbers, UPI PINs, or net-banking credentials on our servers.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                2. ENTITLEMENT COOKIES
              </h2>
              <p>
                After Razorpay verifies your payment via cryptographic
                HMAC-SHA256 signature validation, we set an{' '}
                <code>HttpOnly</code>, <code>SameSite=Lax</code> signed cookie (
                <code>vc_entitlement</code>) strictly to keep your purchased
                prompts unlocked across page reloads.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                3. GOOGLE ADSENSE, COOKIES & ANALYTICS
              </h2>
              <p>
                We may use Google Search Console, analytics, and Google AdSense
                to measure traffic and serve relevant advertisements. Third-party
                vendors, including Google, use cookies to serve ads based on a
                user&apos;s prior visits to this website or other websites.
                Google&apos;s use of advertising cookies enables it and its
                partners to serve ads based on your visit to our site. Users may
                opt out of personalized advertising by visiting{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#2132D9] underline"
                >
                  Google Ads Settings
                </a>
                .
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                4. CONTACT FOR PRIVACY REQUESTS
              </h2>
              <p>
                You may request deletion or clarification of any support
                correspondence by emailing{' '}
                <strong className="text-[#111111]">
                  bepro318@gmail.com
                </strong>
                .
              </p>
            </div>
          )}

          {route === '/terms' && (
            <div className="space-y-5 text-sm leading-relaxed text-[#5A6072]">
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                1. LICENSE GRANT
              </h2>
              <p>
                Free prompts may be used in unlimited personal and commercial
                software projects. Upon verified purchase of a Pro prompt (₹29)
                or the Lifetime Vault (₹999), Bepro.ai grants you a
                non-exclusive, non-transferable, lifetime license to use and
                modify the prompts for your personal and commercial client
                projects.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                2. RESTRICTIONS
              </h2>
              <p>
                You may not resell, redistribute, publish, or bundle the paid
                Bepro.ai prompt texts as a competing prompt pack,
                template marketplace, or public repository.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                3. DISCLAIMER OF WARRANTY
              </h2>
              <p>
                Our security prompts enforce industry best practices, but
                software security depends on your full implementation, hosting
                environment, and independent code review. Bepro.ai is
                provided &ldquo;as is&rdquo; without warranty of any kind.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                4. GOVERNING LAW
              </h2>
              <p>
                These Terms are governed by the laws of India, with exclusive
                jurisdiction in the courts of West Bengal, India.
              </p>
            </div>
          )}

          {route === '/refund-policy' && (
            <div className="space-y-5 text-sm leading-relaxed text-[#5A6072]">
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                1. DIGITAL PRODUCT NATURE
              </h2>
              <p>
                Because Bepro.ai provides instant digital access to
                downloadable and copyable engineering system prompts (₹29 per
                single prompt or ₹999 for the Lifetime Vault), all sales are
                generally final once the prompt content has been unlocked.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                2. ELIGIBLE REFUNDS (7-DAY WINDOW)
              </h2>
              <p>
                We provide a full 100% refund within 7 days of purchase in the
                following cases:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Duplicate charge or accidental double payment for the same
                  prompt or Lifetime Vault.
                </li>
                <li>
                  Technical failure where payment was debited by Razorpay but
                  the prompt failed to unlock after contacting support.
                </li>
              </ul>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                3. CANCELLATIONS & PROCESSING TIMELINE
              </h2>
              <p>
                All plans are one-time payments—there are no recurring
                subscriptions to cancel. Approved refunds are processed within{' '}
                <strong className="text-[#111111]">5–7 business days</strong>{' '}
                back to your original payment method via Razorpay. To request a
                refund, email{' '}
                <strong className="text-[#111111]">
                  bepro318@gmail.com
                </strong>{' '}
                with your Razorpay Payment ID.
              </p>
            </div>
          )}

          {route === '/shipping-delivery' && (
            <div className="space-y-5 text-sm leading-relaxed text-[#5A6072]">
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                1. 100% DIGITAL INSTANT DELIVERY
              </h2>
              <p>
                Bepro.ai sells digital software engineering prompt
                packs only. There are{' '}
                <strong className="text-[#111111]">
                  no physical goods shipped
                </strong>{' '}
                and zero shipping charges.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                2. DELIVERY TIMELINE
              </h2>
              <p>
                Delivery is <strong className="text-[#111111]">instantaneous</strong>{' '}
                (under 5 seconds) upon successful Razorpay payment verification.
                Purchased prompts unblur immediately in your browser, activate
                one-click clipboard copy, and can be downloaded as{' '}
                <code>.cursorrules.md</code> files.
              </p>
              <h2 className="font-display text-base font-extrabold uppercase text-[#111111]">
                3. DELIVERY ISSUES
              </h2>
              <p>
                If your payment succeeds but your prompts do not unlock
                immediately, contact{' '}
                <strong className="text-[#111111]">
                  bepro318@gmail.com
                </strong>{' '}
                with your Razorpay Order/Payment ID for manual fulfillment
                within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
