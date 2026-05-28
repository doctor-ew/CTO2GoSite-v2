# CTO2Go v2 — Migration Guide

This folder contains drop-in React/TypeScript components that port the v2 design (giant CTO2Go logo, dotted-orbit "loop", live AI-loop diagram, cream/lime palette) into your existing Vite + React + Tailwind + Framer Motion repo.

## What's here

```
cto2go-v2/client/src/
├── index.css                            ← REPLACE existing client/src/index.css
├── pages/home.tsx                       ← REPLACE existing client/src/pages/home.tsx
├── components/
│   ├── brand/Logo.tsx                   ← NEW: the new wordmark + orbit
│   ├── hero/LoopHero.tsx                ← NEW: live "Human in the AI Loop" diagram
│   ├── ui/CustomCursor.tsx              ← NEW: replaces AnimatedCursor.tsx
│   ├── layout/Navigation.tsx            ← REPLACE existing
│   ├── layout/Footer.tsx                ← REPLACE existing
│   └── sections/
│       ├── Hero.tsx                     ← REPLACE existing
│       ├── BrandMarquee.tsx             ← NEW
│       ├── HowItWorks.tsx               ← NEW
│       ├── Engagements.tsx              ← NEW (replaces Services.tsx role)
│       ├── About.tsx                    ← REPLACE existing
│       └── Contact.tsx                  ← REPLACE existing
```

## Step-by-step

1. **Copy files** into matching paths under `client/src/`.
2. **Replace `client/src/index.css`** entirely (palette + fonts swap).
3. **Update `client/src/App.tsx`** — swap the cursor import:
   ```diff
   - import CustomAnimatedCursor from "@/components/ui/AnimatedCursor";
   + import CustomCursor from "@/components/ui/CustomCursor";
   ...
   - <CustomAnimatedCursor />
   + <CustomCursor />
   ```
4. **(Optional) Remove now-unused files**:
   - `client/src/components/sections/Skills.tsx`
   - `client/src/components/sections/Testimonials.tsx`
   - `client/src/components/sections/Services.tsx` (replaced by `Engagements.tsx`)
   - `client/src/components/ui/AnimatedCursor.tsx` (replaced by `CustomCursor.tsx`)
   - `client/src/components/animations/CTOTitleAnimation.tsx` (logo handles this now)
   - The legacy logo image asset at `client/src/assets/cto2go-logo*.png`
5. **Update `client/index.html`** — title/meta:
   ```html
   <title>CTO2Go — The human in your AI loop</title>
   <meta name="description" content="Fractional CTO services. Drew Schillinger. Disney · Adult Swim · NBA · HBO. Agents propose. Humans dispose." />
   ```

## What's preserved

- ✅ Your AWS/CDK deploy pipeline (`bun run deploy`)
- ✅ Tailwind + shadcn/ui setup
- ✅ Framer Motion (now used everywhere instead of GSAP)
- ✅ ThemeProvider + ThemeToggle (light/dark both styled)
- ✅ ParticleField — still available; not used by default in v2 hero but kept in repo
- ✅ Path aliases (`@/`)

## What changed

- 🎨 **Palette**: indigo/purple → cream `#F2EFE6` + lime `#C6F24E` + ink `#0B0B0A`
- 🅰️ **Type**: Inter + Plus Jakarta Sans → **Inter (UI) + Instrument Serif (display) + JetBrains Mono (technical voice)**
- 🌀 **Logo**: image asset → typographic wordmark with rotating dotted orbit + lime "human" node
- 🤖 **Hero**: static scroll-text → **live AI-loop diagram with "remove the human" demo toggle**
- ↗ **Cursor**: `react-animated-cursor` → custom velocity-stretching dot with hover labels (`data-cursor-label="..."`)
- 📜 **Sections**: Skills/Testimonials cut; replaced with **HowItWorks** (the loop) + **BrandMarquee** (Disney/HBO/NBA/Adult Swim) + **Engagements** (3 packages: Audit / Embedded / Portfolio)

## Customization knobs

- **Logo variants** — `<Logo variant="loop" | "monogram" | "wordmark" />`
- **Loop demo** — `<LoopHero humanInLoop={false} />` to show the decay state in screenshots
- **Cursor labels** — add `data-cursor-label="book →"` to any clickable element to show a contextual mono label

## Dependencies

No new deps required. Uses what you already have:
- `framer-motion` ✓
- `lucide-react` ✓
- `@/components/ui/button` ✓
- `@/components/ui/ThemeToggle` ✓

You can safely remove `react-animated-cursor` from `package.json` after switching cursors.

## Push to repo

```bash
# from your local CTO2GoSite clone, with this folder available:
cp -r cto2go-v2/client/src/* client/src/
git checkout -b redesign/v2
git add .
git commit -m "v2: cream/lime palette, orbit logo, live AI-loop hero, custom cursor"
git push -u origin redesign/v2
```

Then open a PR in GitHub and review the visual diff before merging to `main`.
