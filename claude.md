Build Prompt — "Lovebug" Birthday Website

Paste everything below into Claude Code as your first message (or save as CLAUDE.md in an empty project folder and say "build this"). It's written as a complete, one-shot instruction set.


Instructions to Claude

You are building a single-page, scroll-driven, interactive birthday website as a gift from one partner to another (nicknamed "Lovebug"). This is a personal, romantic gift — treat it with the same craft as a premium brand microsite, not a generic template. Build it as static HTML/CSS/vanilla JS (no build step, no frameworks) so it can be opened directly or dropped on any static host. Mobile-responsive, keyboard-accessible, and respects prefers-reduced-motion.

Design tokens — use these exactly

Color


--teal-deep: #0B3D3E — primary background, night-sky base
--teal-mid: #164B4C — secondary panels, gradients
--gold: #C9A66B — accents, hairlines, glow color
--gold-bright: #E4C689 — hover states, firefly glow
--cream: #FAF6EF — card backgrounds, the love-letter surface
--ink: #1C2321 — body text on cream surfaces


Type


Display / headline: "Cormorant Garamond" (Google Fonts) — elegant, romantic serif, used large and restrained
Script accent: "Parisienne" (Google Fonts) — used ONLY for her nickname "Lovebug" and the closing signature, never for body copy
Body: "Jost" (Google Fonts) — clean geometric sans for readability, light weight


Layout concept
Full-bleed vertical scroll, one idea per section, generous negative space. Cream is used sparingly — only for the love-letter card — so it feels like a warm page floating inside a dark, glowing world.

The signature element (this is the one bold idea — build it well, keep everything else quiet)

Her nickname is "Lovebug," so the whole site's ambient motion is built around actual fireflies, not generic floating hearts. Small glowing gold dots drift upward slowly across the dark teal background on every section (pure CSS/JS, cheap to render, pauses under reduced-motion). Near the end of the page, one firefly is larger and brighter than the rest and gently pulses — clicking/tapping it triggers the hidden final reveal (see Section 6). This ties the interactive gimmick directly to her name instead of being decorative.

Section-by-section plan

1. Hero
Full viewport height. Deep teal gradient background with drifting firefly particles (CSS keyframes, randomized delay/position via JS). Centered: "Happy Birthday," in Cormorant Garamond, then "Lovebug" in large Parisienne script beneath it, gold. Small subtitle line below in Jost, lowercase, soft opacity: "scroll down, my love —" A minimal downward chevron with a slow bounce.

2. Opening line
Short full-bleed section. One or two lines of large serif text (placeholder copy, e.g. "Every year I get to love you is my favorite one yet.") next to photo-01.jpg styled like a vintage photo card: thin gold border, soft rotation (-3deg), warm shadow. Text fades/slides in on scroll (IntersectionObserver, translateY + opacity, ~600ms ease-out).

3. Gallery interlude
A horizontally-scrollable or responsive-grid gallery of photo-02.jpg through photo-06.jpg. Each photo: gold hairline frame, lifts slightly and gets a soft teal-gold glow shadow on hover, caption fades in on hover/tap (placeholder captions, one line each). On mobile, swipeable.

4. "Why I love you"
A short list of lines (placeholder — user will supply real ones), revealed one at a time as the section scrolls into view, each with a thin gold underline that draws in from left to right. Keep this typographically quiet — it's the emotional build-up before the letter.

5. The Letter
The centerpiece. A cream card (--cream background, soft shadow, subtle rounded corners) floats over the dark background, containing letter-photo.jpg (small, corner-placed or as a header image inside the card) and a placeholder long-form text block in Jost at a comfortable reading size/line-height. Leave the actual letter text as a clearly marked placeholder — the user is writing it themselves. The card fades and slides up gently as it enters view; do not typewriter-animate the whole letter, it hurts readability — a single fade-in on the card is enough.

6. The Secret (signature interaction)
A quieter section. Text: "there's one more thing, catch the lovebug." The single larger, pulsing firefly from the ambient background becomes clickable here. On click/tap: it blooms into a soft gold light that transitions to reveal secret-photo.jpg and a final short message (placeholder: "the truth is, you're my favorite place."). Handle both click and touch. This should feel like a small delightful surprise, not a puzzle — no more than one tap.

7. Closing
Return to the hero's night-sky, fireflies still drifting. Large centered "Happy Birthday" in Cormorant Garamond, her name in Parisienne script underneath, and a small signed line at the bottom in Jost italic (placeholder for his name/sign-off). Let the fireflies keep drifting quietly — a calm ending, not another animation burst.

Technical notes


Structure: single index.html, styles.css, script.js, /images/ folder
Fonts via Google Fonts <link>, with font-display: swap
Firefly system: 15–25 small absolutely-positioned divs with randomized CSS custom properties for delay/duration/x-position, animated via a single reusable @keyframes drift
All scroll reveals via IntersectionObserver, not scroll-event listeners
Wrap all animation in @media (prefers-reduced-motion: no-preference) — reduced-motion users get instant, static states
Mobile: stack the gallery, shrink the letter card to full-width with padding, keep firefly count lower (8–10) for performance
Leave clear <!-- REPLACE: love letter text --> style comments anywhere the user needs to drop in their own writing

No em dashes, high level amazing design and animations, if animations and design could be better with different stack say so
