import "dotenv/config";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import path from "path";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { GoogleAuth } from "google-auth-library";
import {
  applicationDefault,
  getApps as getAdminApps,
  initializeApp as initializeAdminApp,
} from "firebase-admin/app";
import { getAuth as getAdminAuth } from "firebase-admin/auth";
import { rateLimit } from "express-rate-limit";
import {
  checkoutConfig,
  createCheckoutSession,
  stripeWebhook,
} from "./src/server/stripe.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ADMIN_EMAIL = "musclehed03@gmail.com";

const adminApp =
  getAdminApps()[0] ??
  initializeAdminApp({
    credential: applicationDefault(),
    projectId: "dollhouse-deviants",
  });

type AuthenticatedRequest = Request & {
  authUid?: string;
};

async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authorization = req.get("authorization") ?? "";
  const token = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";

  if (!token) {
    return res.status(401).json({
      error: "unauthenticated",
      message: "Sign in is required.",
    });
  }

  try {
    const decoded = await getAdminAuth(adminApp).verifyIdToken(token);

    if (
      decoded.email !== ADMIN_EMAIL ||
      decoded.email_verified !== true
    ) {
      return res.status(403).json({
        error: "forbidden",
        message: "Pinkie is currently restricted to the founder.",
      });
    }

    (req as AuthenticatedRequest).authUid = decoded.uid;
    return next();
  } catch {
    return res.status(401).json({
      error: "unauthenticated",
      message: "Your session is invalid or has expired.",
    });
  }
}

const auditLimiter = rateLimit({
  windowMs: 60_000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: (req) =>
    (req as AuthenticatedRequest).authUid ?? "unauthenticated",
  message: {
    error: "rate_limited",
    message: "Too many requests. Try again shortly.",
  },
});

const checkoutLimiter = rateLimit({
  windowMs: 60_000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "rate_limited",
    message: "Too many checkout attempts. Try again shortly.",
  },
});
async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  // Hardening 2026-12-30: the app sits behind the nginx reverse proxy on
  // the same box. Trust only the loopback proxy so req.ip (and the
  // rate limiters keyed on it) see the real client IP from
  // X-Forwarded-For instead of every visitor appearing as 127.0.0.1.
  app.set("trust proxy", "loopback");
  const PORT = Number(process.env.PORT ?? 8080);
  // Bind loopback by default: nginx is the only intended caller.
  // HOST=0.0.0.0 restores the old behaviour for container deployments.
  const HOST = process.env.HOST ?? "127.0.0.1";

  // Hardening 2026-12-30: dotfile paths (/.env, /.git, ...) are never
  // served and never fall through to the SPA page — a real 404.
  // /.well-known/ stays allowed (security.txt etc. live there).
  app.use((req, res, next) => {
    if (
      req.path.startsWith("/.") &&
      !req.path.startsWith("/.well-known/")
    ) {
      return res.status(404).json({
        error: "not_found",
        message: "Not found.",
      });
    }
    return next();
  });

  // Stripe webhook needs the raw body for signature verification, so it
  // is registered BEFORE the JSON parser below. See src/server/stripe.ts.
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json", limit: "16kb" }),
    stripeWebhook,
  );

  // JSON Body Parser for API routes
app.use(express.json({ limit: "16kb" }));

  // Implement requested headers
app.use((req, res, next) => {
  if (req.path.startsWith("/api/")) {
    res.set("Cache-Control", "private, no-store");
  } else {
    res.set("Cache-Control", "public, no-cache, must-revalidate");
  }

  next();
});

// PINKIE AUDITOR PROXY
app.post(
  "/api/audit",
  requireAdmin,
  auditLimiter,
  async (req, res) => {
    const targetProjectId = "dollhouse-deviants";
    const location = "us-east1";
    const engineId = "7333900886940319744";

    const input = req.body?.input;

    if (typeof input !== "string") {
      return res.status(400).json({
        error: "invalid_input",
        message: "Input must be text.",
      });
    }

    const prompt = input.trim();

    if (prompt.length === 0 || prompt.length > 2000) {
      return res.status(400).json({
        error: "invalid_input",
        message: "Input must contain between 1 and 2000 characters.",
      });
    }

    const auth = new GoogleAuth({
      scopes: "https://www.googleapis.com/auth/cloud-platform",
    });

    const url =
      `https://${location}-aiplatform.googleapis.com/v1/` +
      `projects/${targetProjectId}/locations/${location}/` +
      `reasoningEngines/${engineId}:query`;

    try {
      const client = await auth.getClient();

      const response = await client.request<any>({
        url,
        method: "POST",
        timeout: 30_000,
        data: {
          input: {
            class_method: "async_search_memory",
            input: prompt,
          },
        },
      });

      const resultData = response.data ?? {};
      let outputText = "Pinkie returned no usable response.";

      if (resultData.output !== undefined) {
        outputText =
          typeof resultData.output === "string"
            ? resultData.output
            : JSON.stringify(resultData.output);
      } else if (resultData.queryResult) {
        outputText =
          resultData.queryResult?.responseMessages?.find(
            (message: any) => message.text,
          )?.text?.text?.[0] ??
          resultData.queryResult?.fulfillmentText ??
          outputText;
      }

      return res.json({
        output: outputText,
      });
    } catch (error: any) {
      console.error("[Pinkie Audit] request failed", {
        status: error?.response?.status,
        message:
          error instanceof Error ? error.message : String(error),
      });

      return res.status(502).json({
        error: "upstream_unavailable",
        message: "Pinkie is temporarily unavailable.",
      });
    }
  },
);
  // STRIPE CHECKOUT (Boutique + Supporter). Test mode only for now.
  // No keys configured => /api/checkout answers 501 and the client keeps
  // the mailto fallback. No fulfillment is built yet (see stripeWebhook).
  app.get("/api/checkout/config", checkoutConfig);
  app.post("/api/checkout", checkoutLimiter, createCheckoutSession);

  // SEO 2026-12-30: /links and /connect rendered the identical Connect
  // page (duplicate content). /connect is canonical; /links 301s to it
  // so existing shared /links URLs keep working.
  app.get("/links", (_req, res) => {
    res.redirect(301, "/connect");
  });

  // Vite middleware for development. Vite is imported dynamically so
  // the production server bundle never loads (or needs) the dev
  // toolchain — it is a devDependency only (hardening 2026-12-30).
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Hardening 2026-12-30: unmatched /api routes get a real JSON 404,
    // not the SPA page (which masked broken routes and scanner probes).
    app.use("/api", (_req, res) => {
      res.status(404).json({
        error: "not_found",
        message: "Not found.",
      });
    });
    const distPath = path.join(process.cwd(), 'dist');

    // Serve static assets with long-term caching
    app.use('/assets', express.static(path.join(distPath, 'assets'), {
      maxAge: '1y',
      immutable: true,
      setHeaders: (res) => {
         res.set("Cache-Control", "public, max-age=31536000, immutable");
      }
    }));

    // SEO 2026-12-30: per-route <head> injection. Every route used to
    // serve the identical SPA shell whose canonical pointed at the
    // homepage, so crawlers treated every page as the homepage. The
    // shell is now served with the route's own title, description and
    // self-referencing canonical substituted in. Unknown routes get a
    // real 404 status (the SPA still loads and routes the visitor home,
    // per the client catch-all). index:false keeps express.static from
    // bypassing this handler for "/".
    const shellHtml = readFileSync(path.join(distPath, 'index.html'), 'utf8');
    const SITE = 'https://dollhousedeviants.com';
    const DEFAULT_DESC = 'A digital sanctuary and creative hub built by Sonja Kelley. Empowering trans creators, neurodivergent minds, and the beautifully unconventional through art, community, and advocacy.';
    const ROUTE_META: Record<string, { title: string; description: string }> = {
      '/': { title: 'Dollhouse Deviants | A Sanctuary for the Unconventional', description: DEFAULT_DESC },
      '/hub': { title: 'The Hub | Dollhouse Deviants', description: DEFAULT_DESC },
      '/dev-locker': { title: 'The DEV Locker | Dollhouse Deviants', description: 'The DEV Locker — shipped apps, tools, and releases from Dollhouse Deviants: Deviant Pink Scrollbars, Le\'DeviantScope, Flow DD Tuned, and more.' },
      '/trevor-project': { title: 'What Is The Trevor Project? | Dollhouse Deviants', description: 'What The Trevor Project is, why Dollhouse Deviants supports it, and how to reach crisis support — free, confidential, 24/7.' },
      '/boutique': { title: 'The Boutique | Dollhouse Deviants', description: 'The Dollhouse Deviants boutique — preset packs and digital goods from Sonja Kelley.' },
      '/circuit': { title: 'The Circuit | Dollhouse Deviants', description: 'The Circuit — the Dollhouse Deviants member feed and community board.' },
      '/osint': { title: 'Deviant OSINT | Dollhouse Deviants', description: 'Deviant OSINT — free, public open-source intelligence tools and resources from Dollhouse Deviants.' },
      '/connect': { title: 'Connect | Dollhouse Deviants', description: 'Connect with Dollhouse Deviants — every official link and social profile in one place.' },
      '/creations': { title: 'The Creations | Dollhouse Deviants', description: 'Creations from Dollhouse Deviants — art, photography, and visual work by Sonja Kelley.' },
      '/echoes': { title: 'The Echoes | Dollhouse Deviants', description: 'The Echoes — writing and dispatches from Dollhouse Deviants.' },
      '/our-story': { title: 'Our Story | Dollhouse Deviants', description: 'Our Story — how Dollhouse Deviants began and what it stands for.' },
      '/about': { title: 'About | Dollhouse Deviants', description: DEFAULT_DESC },
      '/support': { title: 'Support | Dollhouse Deviants', description: DEFAULT_DESC },
      '/privacy': { title: 'Privacy Policy | Dollhouse Deviants', description: DEFAULT_DESC },
      '/terms': { title: 'Terms of Service | Dollhouse Deviants', description: DEFAULT_DESC },
      '/safety': { title: 'Safety | Dollhouse Deviants', description: DEFAULT_DESC },
      '/social-hoppa/privacy': { title: 'Social Hoppa\' Privacy Policy | Dollhouse Deviants', description: DEFAULT_DESC },
      '/profile': { title: 'Your Profile | Dollhouse Deviants', description: DEFAULT_DESC },
      '/admin': { title: 'Admin | Dollhouse Deviants', description: DEFAULT_DESC },
      '/studio': { title: 'The Studio | Dollhouse Deviants', description: DEFAULT_DESC },
    };
    const renderShell = (routePath: string): { status: number; html: string } => {
      const meta = ROUTE_META[routePath];
      const title = meta ? meta.title : 'Page Not Found | Dollhouse Deviants';
      const description = meta ? meta.description : DEFAULT_DESC;
      const canonical = SITE + (routePath === '/' ? '/' : routePath);
      let html = shellHtml
        .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
        .replace(/(<meta name="title" content=")[^"]*(")/, (_m, a, b) => a + title + b)
        .replace(/(<meta name="description" content=")[^"]*(")/, (_m, a, b) => a + description + b)
        .replace(/(<meta property="og:url" content=")[^"]*(")/, (_m, a, b) => a + canonical + b)
        .replace(/(<meta property="og:title" content=")[^"]*(")/, (_m, a, b) => a + title + b)
        .replace(/(<meta property="og:description" content=")[^"]*(")/, (_m, a, b) => a + description + b)
        .replace(/(<meta property="twitter:url" content=")[^"]*(")/, (_m, a, b) => a + canonical + b)
        .replace(/(<meta property="twitter:title" content=")[^"]*(")/, (_m, a, b) => a + title + b)
        .replace(/(<meta property="twitter:description" content=")[^"]*(")/, (_m, a, b) => a + description + b);
      if (meta) {
        html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, (_m, a, b) => a + canonical + b);
      } else {
        // No canonical on a 404.
        html = html.replace(/\s*<link rel="canonical"[^>]*>/, '');
      }
      return { status: meta ? 200 : 404, html };
    };

    app.use(express.static(distPath, { index: false }));
    app.get('*', (req, res) => {
      const routePath = req.path.length > 1 ? req.path.replace(/\/+$/, '') : req.path;
      const { status, html } = renderShell(routePath);
      res.status(status).type('html').send(html);
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
  });
}

startServer();
