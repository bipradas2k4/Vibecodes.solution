export type PromptCategory = 'SECURITY' | 'AUTH & API' | 'REFACTORING';

export interface PromptItem {
  id: string;
  title: string;
  category: PromptCategory;
  description: string;
  isFree: boolean;
  price: number;
  previewSnippet: string;
  fullPrompt: string;
  isFeaturedLime: boolean;
}

/**
 * Curated prompt catalog for Bepro.ai.
 * Free prompt bodies live here; Pro prompt bodies live strictly server-side
 * in server/proPrompts.mjs and are returned only after verified Razorpay payment.
 */
export const PROMPTS_DATA: PromptItem[] = [
  {
    id: 'antigravity-mobile-desktop-pdf',
    title: 'Antigravity Mobile-to-Desktop Control PDF Guide',
    category: 'AUTH & API',
    description:
      'Complete PDF guide + system prompt for pairing the Antigravity mobile app with desktop agents, approving commands, and streaming localhost.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `// ANTIGRAVITY REMOTE CONTROL PDF GUIDE + PROMPT
1. Settings > System > Environments > Enable Remote Control
2. Pair Android/iOS via QR + Biometric WebRTC Tunnel
3. Includes Mobile Companion System Prompt (PDF + .md)`,
    fullPrompt: '',
  },
  {
    id: 'env-gitignore-hardener',
    title: 'Environment Variable & Gitignore Hardener',
    category: 'SECURITY',
    description:
      'Generates strict Zod-validated env schemas, safe .env.example templates, and bulletproof .gitignore rules so secrets never hit Git history.',
    isFree: true,
    price: 0,
    isFeaturedLime: false,
    previewSnippet: `// src/lib/env.ts — Fail-fast runtime validation
export const env = z.object({
  DATABASE_URL: z.string().url(),
  AUTH_SECRET: z.string().min(32),
}).parse(process.env);`,
    fullPrompt: `ROLE: DevSecOps & Build Hardening Specialist.

THREAT MODEL:
AI coding tools routinely scatter unvalidated \`process.env.X\` lookups across files, invent fallback secrets, or forget \`.env.local\` / \`*.key\` entries in \`.gitignore\`, leading to silent runtime failures or accidental credential commits.

MANDATORY IMPLEMENTATION RULES:
1. BULLETPROOF .GITIGNORE HYGIENE:
   - Audit \`.gitignore\` and guarantee explicit ignore rules for \`.env\`, \`.env.*\`, \`!.env.example\`, \`*.pem\`, \`*.key\`, \`*.p12\`, and cloud service-account JSON credentials.
   - Check \`git status\` / tracked files; if any \`.env\` file is already tracked, output exact \`git rm --cached\` remediation commands.
2. CENTRALIZED FAIL-FAST ENV VALIDATOR:
   - Create a single \`src/lib/env.ts\` (or \`server/env.mjs\`) module using Zod (or strict runtime assertions) that validates all required environment variables at startup.
   - Enforce minimum entropy/length constraints on signing secrets (\`min(32)\`) and URL format validation on database/webhook endpoints.
   - Replace every scattered \`process.env.X\` call across the server codebase with typed imports from this module.
3. SAFE .ENV.EXAMPLE GENERATION:
   - Generate or update \`.env.example\` with every required key name, unit/format comment, and non-secret placeholder values only.

FORBIDDEN ANTI-PATTERNS:
- Never use \`process.env.SECRET || 'fallback'\`.
- Never log full \`env\` objects on startup or inside error responses.

VERIFICATION CHECKLIST:
- [ ] Booting the app without a required env var fails immediately with a clear, non-leaky error.
- [ ] \`.env.example\` contains zero real keys, tokens, or internal IP/hostnames.`,
  },
  {
    id: 'input-validation-sqli-blocker',
    title: 'Input Validation & SQLi Blocker',
    category: 'AUTH & API',
    description:
      'Eliminates raw string-interpolated SQL and unvalidated request payloads by enforcing parameterized queries and strict schema parsing.',
    isFree: true,
    price: 0,
    isFeaturedLime: true,
    previewSnippet: `// BLOCKED: \`SELECT * FROM users WHERE id = '\${id}'\`
// ENFORCED: Parameterized + Zod-validated input
const { id } = ParamsSchema.parse(req.params);
const user = await db.query('SELECT id, role FROM users WHERE id = $1', [id]);`,
    fullPrompt: `ROLE: Senior Backend Security Architect.

THREAT MODEL:
AI assistants frequently interpolate user input directly into SQL/NoSQL templates, accept raw \`req.body\` objects into ORM \`.create()\`/\`.update()\` calls (mass assignment), and allow unbounded pagination or arbitrary \`ORDER BY\` column injection.

MANDATORY IMPLEMENTATION RULES:
1. ZERO STRING-INTERPOLATED QUERIES:
   - NEVER concatenate or template-interpolate user input into SQL, GraphQL, shell commands, or regexes.
   - Use parameterized placeholders (\`$1, $2\` / \`?\`) or typed ORM query builders exclusively.
2. STRICT SCHEMA PARSING & MASS-ASSIGNMENT PROTECTION:
   - Validate 100% of incoming \`req.body\`, \`req.query\`, \`req.params\`, and Server Action inputs with Zod \`.strict()\` schemas to reject unknown fields like \`role: "admin"\` or \`isPro: true\`.
3. WHITELISTED SORTING & BOUNDED PAGINATION:
   - Map sort/filter query parameters through an explicit server-side \`Record<string, Column>\` allowlist—never pass user strings to \`ORDER BY\`.
   - Clamp page size limits (\`Math.min(Math.max(limit, 1), 100)\`).
4. SAFE ERROR RESPONSES:
   - Catch database/validation errors cleanly: return \`400\` with field-level validation messages for bad input, and generic \`500\` responses without SQL query text or stack traces.

VERIFICATION CHECKLIST:
- [ ] Every route handler parses input with \`.strict()\` before touching the DB.
- [ ] Attempting \`id = "1' OR '1'='1"\` or extra body fields (\`role: "admin"\`) fails validation cleanly.`,
  },
  {
    id: 'api-key-leak-guard',
    title: 'API Key Leak Prevention Guard',
    category: 'SECURITY',
    description:
      'Forces AI coding agents to isolate secrets into server-only modules, block NEXT_PUBLIC_/VITE_ exposure, and scan diffs before commit.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `// ENFORCE SERVER-ONLY SECRET BOUNDARY
if (typeof window !== 'undefined') {
  throw new Error('FATAL: Secret module imported in client');
}
const apiKey = process.env.STRIPE_SECRET_KEY; // Never VITE_*`,
    fullPrompt: '',
  },
  {
    id: 'zero-trust-jwt-rotation',
    title: 'Zero-Trust JWT & Session Rotation',
    category: 'AUTH & API',
    description:
      'Replaces naive localStorage tokens and long-lived JWTs with HttpOnly SameSite cookies, refresh token rotation, and reuse detection.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `// HttpOnly + Strict Cookie + Rotation Family Check
res.cookie('__Host-sid', token, {
  httpOnly: true, secure: true, sameSite: 'lax', path: '/'
});
// Detect token reuse -> revoke entire session family`,
    fullPrompt: '',
  },
  {
    id: 'rate-limiting-ddos-shield',
    title: 'Production Rate-Limiting & DDoS Shield',
    category: 'SECURITY',
    description:
      'Adds sliding-window rate limits, per-IP and per-user quotas, payload size caps, and brute-force lockouts on auth and AI endpoints.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `// Sliding window limiter on expensive/auth routes
const { success, reset } = await ratelimit.limit(\`auth:\${clientIp}\`);
if (!success) return NextResponse.json({ error: 'Too many requests' }, {
  status: 429, headers: { 'Retry-After': String(reset) }
});`,
    fullPrompt: '',
  },
  {
    id: 'stripe-webhook-verifier',
    title: 'Stripe & Razorpay Webhook Verifier',
    category: 'AUTH & API',
    description:
      'Fixes the #1 AI-generated billing bug: raw-body HMAC signature verification, idempotent event processing, and replay-attack prevention.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `// MUST read raw unparsed body buffer before JSON.parse
const rawBody = await req.text();
const event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
await db.processedEvents.insert({ id: event.id }); // Idempotency`,
    fullPrompt: '',
  },
  {
    id: 'supabase-rls-policy-auditor',
    title: 'Supabase RLS Policy Auditor',
    category: 'SECURITY',
    description:
      'Audits Postgres tables for missing Row-Level Security, overly broad USING(true) policies, and exposed service_role keys.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `ALTER TABLE public.vault_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own orders" ON public.vault_orders
  FOR SELECT USING ((SELECT auth.uid()) = user_id);`,
    fullPrompt: '',
  },
  {
    id: 'dependency-supply-chain-check',
    title: 'Dependency Confusion & Supply Chain Check',
    category: 'SECURITY',
    description:
      'Catches hallucinated npm/PyPI packages, typosquatting, unpinned lockfiles, and risky postinstall scripts before they run.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `# Verify package exists & check provenance before install
npm view <pkg> time.created maintainers dist.integrity
npm ci --ignore-scripts # Block arbitrary postinstall execution`,
    fullPrompt: '',
  },
  {
    id: 'fullstack-memory-leak-refactor',
    title: 'Full-Stack Memory Leak & N+1 Refactor',
    category: 'REFACTORING',
    description:
      'Refactors tangled AI-generated spaghetti into clean modules, fixes N+1 database loops, and cleans up unclosed listeners and timers.',
    isFree: false,
    price: 29,
    isFeaturedLime: false,
    previewSnippet: `// BEFORE: N+1 await inside .map()
// AFTER: Single batched IN query + O(1) lookup map
const rows = await db.select().from(items).where(inArray(items.ownerId, ids));
const byOwner = groupBy(rows, (r) => r.ownerId);`,
    fullPrompt: '',
  },
];
