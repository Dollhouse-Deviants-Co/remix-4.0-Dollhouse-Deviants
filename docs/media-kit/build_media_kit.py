#!/usr/bin/env python3
"""Build Sonja Kelley / Dollhouse Deviants media kit PDF (2 pages, Letter)."""
from fpdf import FPDF

PINK = (255, 30, 137)
CYAN = (0, 229, 255)
WHITE = (242, 242, 242)
GREY = (190, 190, 190)
BG = (5, 5, 5)
PANEL = (18, 18, 18)
W, H = 215.9, 279.4
M = 16
CW = W - 2 * M


class Kit(FPDF):
    def bg(self):
        self.set_fill_color(*BG)
        self.rect(0, 0, W, H, "F")

    def h2(self, text):
        self.ln(4)
        self.set_font("helvetica", "B", 12)
        self.set_text_color(*PINK)
        self.cell(CW, 7, text.upper(), new_x="LMARGIN", new_y="NEXT")
        y = self.get_y()
        self.set_draw_color(*PINK)
        self.set_line_width(0.6)
        self.line(M, y, M + CW, y)
        self.ln(2.5)

    def para(self, text, size=10.5, color=WHITE, style=""):
        self.set_font("helvetica", style, size)
        self.set_text_color(*color)
        self.multi_cell(CW, 5.2, text)
        self.ln(1.5)

    def rich(self, segments, size=10.5, lh=5.2, indent=0):
        """segments: (text, color, style, link_or_None). Every link segment is clickable."""
        self.set_left_margin(M + indent)
        self.set_x(M + indent)
        for text, color, style, link in segments:
            self.set_font("helvetica", style, size)
            self.set_text_color(*color)
            self.write(lh, text, link=link)
        self.ln(lh + 1.2)
        self.set_left_margin(M)
        self.set_x(M)

    def bullet(self, segments):
        self.set_font("helvetica", "B", 10.5)
        self.set_text_color(*PINK)
        self.set_xy(M, self.get_y())
        self.cell(6, 5.2, "-")
        # rich text with hanging indent; first line starts after the dash
        self.set_left_margin(M + 6)
        self.set_x(M + 6)
        for text, color, style, link in segments:
            self.set_font("helvetica", style, 10.5)
            self.set_text_color(*color)
            self.write(5.2, text, link=link)
        self.ln(6.4)
        self.set_left_margin(M)
        self.set_x(M)


pdf = Kit(orientation="P", unit="mm", format="Letter")
pdf.set_auto_page_break(False)
pdf.set_margins(M, M, M)
pdf.set_title("Sonja Kelley / Dollhouse Deviants - Media Kit")
pdf.set_author("Sonja Kelley")

# ---------- Page 1 ----------
pdf.add_page()
pdf.bg()
pdf.image("logo.jpg", x=M, y=10, w=68, link="https://dollhousedeviants.com")
pdf.set_y(50)
pdf.set_font("helvetica", "B", 26)
pdf.set_text_color(*PINK)
pdf.cell(CW, 11, "Sonja Kelley", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("helvetica", "B", 11.5)
pdf.set_text_color(*WHITE)
pdf.multi_cell(CW, 5.8, "Founder, Dollhouse Deviants - solo full-stack developer, AI systems builder, and handmade jewelry artist in Iowa. She/her.")
pdf.ln(1)
pdf.set_font("helvetica", "U", 10.5)
pdf.set_text_color(*CYAN)
pdf.cell(52, 6, "dollhousedeviants.com", link="https://dollhousedeviants.com")
pdf.set_text_color(*GREY)
pdf.cell(6, 6, "|")
pdf.set_font("helvetica", "U", 10.5)
pdf.set_text_color(*CYAN)
pdf.cell(70, 6, "dollhousedeviants.com/connect", link="https://dollhousedeviants.com/connect", new_x="LMARGIN", new_y="NEXT")

pdf.h2("Overview")
pdf.para("Dollhouse Deviants is a high-concept creative studio and digital brand founded by Sonja Kelley. It sits at the intersection of professional \"builder\" precision and avant-garde \"deviant\" artistry: working software, accessible design, neon-infused visual storytelling, and handmade jewelry - built in public, with intellectual honesty.")
pdf.para("Accessibility is not an add-on here. It ships in version one: typed color-vision palettes (including achromatopsia / monochromacy), large user-resizable scrollbars, fast plain-language tooltips, reduced-motion and focus modes, and a standing rule that nothing on screen may cover text or a tappable control.")

# callout
y = pdf.get_y() + 2
pdf.set_fill_color(*PANEL)
pdf.set_draw_color(*PINK)
pdf.set_line_width(0.6)
pdf.rect(M, y, CW, 19, "DF")
pdf.set_xy(M + 4, y + 3)
pdf.set_font("helvetica", "B", 10.5)
pdf.set_text_color(*WHITE)
pdf.multi_cell(CW - 8, 5.2, "THIS IS A REAL PERSON. I'm just busy - I use scheduling and AI assistance for drafts and artwork, and I review everything before it posts. HUMAN IN THE LOOP.")
pdf.set_y(y + 22)

pdf.h2("What I build")
pdf.bullet([("Dollhouse Deviants", WHITE, "B", "https://dollhousedeviants.com"), (" - live at ", WHITE, "", None), ("dollhousedeviants.com", CYAN, "U", "https://dollhousedeviants.com"), (": studio, gallery, boutique, DEV Locker, and a free Deviant OSINT hub.", WHITE, "", None)])
pdf.bullet([("Deviant Pink Scrollbars", WHITE, "B", "https://github.com/musclehed03/deviant-pink-scrollbars"), (" - a Brave/Chrome accessibility extension: 50px finger-sized pink scrollbar, half-speed readable drag, no-cover gutter. Open source on ", WHITE, "", None), ("GitHub", CYAN, "U", "https://github.com/musclehed03/deviant-pink-scrollbars"), ("; submitted to the Chrome Web Store (Accessibility).", WHITE, "", None)])
pdf.bullet([("Dollhouse Deviants Tuned", WHITE, "B", "https://github.com/musclehed03/Flow-Desktop"), (" - her fork of the Flow desktop media player: music-video-first playback, persistent volume/EQ, accessibility controls as ordinary settings.", WHITE, "", None)])
pdf.bullet([("Dollhouse Deviants Sensory Suite", WHITE, "B", "https://dollhousedeviants.com"), (" - Focus Mode, Safe Motion, Readable Font, High Contrast, typed Color Blind Support, Light Theme, and Simplified View, persisted across sessions. It names neurodivergence, because some brains can't take that much stimulation while listening, watching, or learning.", WHITE, "", None)])
pdf.bullet([("Handmade jewelry", WHITE, "B", "https://dollhousedeviants.com/boutique"), (" and neon photography - high-contrast, high-saturation editorial work that pops on any feed.", WHITE, "", None)])

pdf.h2("Collaboration")
pdf.para("Brand partnerships and product reviews, accessibility consultation, full-stack development and security hardening, and creative photography/jewelry features. I don't \"sell\" - I share solutions that work, and I understand how products are built because I build them.")
pdf.set_y(H - 13)
pdf.rich([("Media kit updated December 2026. Current links always live at ", GREY, "", None), ("dollhousedeviants.com/connect", CYAN, "U", "https://dollhousedeviants.com/connect"), (" - if this copy and that page ever disagree, the page wins.", GREY, "", None)], size=8.5, lh=4.2)

# ---------- Page 2 ----------
pdf.add_page()
pdf.bg()
pdf.image("founder.jpg", x=M, y=14, w=52, link="https://dollhousedeviants.com/connect")
pdf.set_draw_color(*PINK)
pdf.set_line_width(0.8)
pdf.rect(M, 14, 52, 83.2)
pdf.set_xy(M, 99)
pdf.set_font("helvetica", "", 8.5)
pdf.set_text_color(*GREY)
pdf.cell(52, 5, "Sonja Kelley, Founder")

# founder text column
pdf.set_xy(M + 58, 14)
col_w = CW - 58
pdf.set_font("helvetica", "B", 12)
pdf.set_text_color(*PINK)
pdf.cell(col_w, 7, "THE FOUNDER", new_x="LEFT", new_y="NEXT")
pdf.set_x(M + 58)
y = pdf.get_y()
pdf.line(M + 58, y, M + CW, y)
pdf.ln(3)
for text in [
    "\"For years, I lived in a Dollhouse built by other people - a place where I was expected to sit still, follow a script that wasn't mine, and hide the parts of me that didn't fit the mold.",
    "A Dollhouse is only a prison if you didn't build it yourself. So I built my own. The 'Dollhouse' is the curated aesthetic; the 'Deviant' is the refusal to conform.\"",
    "Sonja is a creator, builder, and advocate based in Iowa, with a professional history spanning construction, project management, and intensive crisis advocacy. As a transgender woman and a survivor of complex life challenges, she brings a \"simplest effective solution\" mindset to everything she touches - and a bold voice for LGBTQ+, transgender, and neurodivergent communities.",
]:
    pdf.set_x(M + 58)
    pdf.set_font("helvetica", "", 10)
    pdf.set_text_color(*WHITE)
    pdf.multi_cell(col_w, 5, text)
    pdf.ln(1.5)
pdf.set_left_margin(M + 58)
pdf.set_x(M + 58)
for text, color, style, link in [("Dollhouse Deviants proudly supports ", WHITE, "", None), ("The Trevor Project", CYAN, "U", "https://dollhousedeviants.com/trevor-project"), (" on the site. (Supporter, not an affiliate.)", WHITE, "", None)]:
    pdf.set_font("helvetica", style, 10)
    pdf.set_text_color(*color)
    pdf.write(5, text, link=link)
pdf.ln(6.5)
pdf.set_left_margin(M)
pdf.set_x(M)

pdf.set_y(118)
pdf.h2("Audience")
pdf.para("Creators, developers, tech enthusiasts, and DIY \"builders\" - including LGBTQ+ and neurodivergent folks - who value bold aesthetics, transparency, and creators who tell it like it is. Daily build-in-public posting across the accounts below; every post carries an image with alt text.")

pdf.h2("Find me")
rows = [
    ("GitHub", "github.com/musclehed03", "https://github.com/musclehed03", "Open-source builds and forks"),
    ("LinkedIn", "linkedin.com/in/sonja-kelley-963a0644", "https://www.linkedin.com/in/sonja-kelley-963a0644", "Founder & CEO - consulting, collaboration"),
    ("Instagram", "@sonja.on.fire", "https://www.instagram.com/sonja.on.fire", "Builds, jewelry, daily dev notes"),
    ("Threads", "@sonja.on.fire", "https://www.threads.com/@sonja.on.fire", "Same fire, more words"),
    ("TikTok", "@sonja.on.fire", "https://www.tiktok.com/@sonja.on.fire", "Short-form builds and maker life"),
    ("X", "@Sonja_On_Fire", "https://x.com/Sonja_On_Fire", "Quick hits from the workbench"),
    ("Mastodon", "@SonjaOnFire@mastodon.social", "https://mastodon.social/@SonjaOnFire", "Accessibility, indie dev, trans joy"),
    ("Bluesky", "@sonjaonfire.bsky.social", "https://bsky.app/profile/sonjaonfire.bsky.social", "Dev notes and community"),
    ("Telegram", "@sonja_gram", "https://t.me/sonja_gram", "Sonja-On-Fire-Gram dev notes channel"),
    ("Hacker News", "@musclehed03", "https://news.ycombinator.com/user?id=musclehed03", "Dev discussion, accessibility in practice"),
]
for label, handle, url, blurb in rows:
    pdf.set_font("helvetica", "B", 9.5)
    pdf.set_text_color(*WHITE)
    pdf.cell(46, 5.6, label)
    pdf.set_font("helvetica", "U", 9.5)
    pdf.set_text_color(*CYAN)
    pdf.cell(68, 5.6, handle, link=url)
    pdf.set_text_color(*GREY)
    pdf.cell(CW - 114, 5.6, blurb, new_x="LMARGIN", new_y="NEXT")
pdf.ln(1)
pdf.para("These are Sonja's personal accounts. Dollhouse Deviants brand socials come separately.", size=9, color=GREY)

pdf.h2("Contact")
pdf.set_font("helvetica", "B", 10.5); pdf.set_text_color(*WHITE)
pdf.cell(CW, 5.6, "Sonja Kelley", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("helvetica", "U", 10.5); pdf.set_text_color(*CYAN)
pdf.cell(CW, 5.6, "sonjakelley1977@gmail.com", link="mailto:sonjakelley1977@gmail.com", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("helvetica", "", 10.5); pdf.set_text_color(*WHITE)
pdf.cell(CW, 5.6, "Iowa, USA", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("helvetica", "U", 10.5); pdf.set_text_color(*CYAN)
pdf.cell(CW, 5.6, "dollhousedeviants.com/connect", link="https://dollhousedeviants.com/connect", new_x="LMARGIN", new_y="NEXT")
pdf.set_y(H - 13)
pdf.rich([("Brand assets and current bio: ", GREY, "", None), ("dollhousedeviants.com/connect", CYAN, "U", "https://dollhousedeviants.com/connect"), (". Please link the rights-holder when featuring work you were granted use of - credit plus a clickable link, their actual image, never Dollhouse Deviants branding over their work.", GREY, "", None)], size=8.5, lh=4.2)

pdf.output("sonja-kelley-media-kit.pdf")
print("pages", pdf.page_no())
