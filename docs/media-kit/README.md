# Media kit

Canonical copy: `public/media-kit.pdf`, served at https://dollhousedeviants.com/media-kit.pdf
Footer, /connect, and About all link there. Do not link Drive copies from the site.

Rebuild after editing copy in `build_media_kit.py`:

```bash
python3 -m venv .venv && .venv/bin/pip install fpdf2
.venv/bin/python build_media_kit.py   # writes sonja-kelley-media-kit.pdf here
cp sonja-kelley-media-kit.pdf ../../public/media-kit.pdf
```

Rules: every handle, domain, and the contact email must be a clickable link
(email is mailto:); live-check every destination before deploying; date the
kit on page 1; if the kit and /connect disagree, /connect wins.
