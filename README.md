# ResumeAce AI — Phase 1

AI-powered resume checker for Indian students and freshers.

---

## Tech Stack

| Layer       | Choice                         |
|-------------|-------------------------------|
| Framework   | Next.js 14 (App Router)       |
| Language    | TypeScript                    |
| Styling     | Tailwind CSS                  |
| Animations  | Framer Motion                 |
| Icons       | lucide-react                  |
| Deploy      | Vercel                        |

---

## Setup (exact commands)

### 1 — Create the project (for a fresh start)

```bash
npx create-next-app@14 resumeace-ai \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*"
```

> If you are using this repo directly, skip the above.

### 2 — Install extra dependencies

```bash
npm install framer-motion lucide-react
```

### 3 — Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4 — Build for production

```bash
npm run build
npm run start
```

### 5 — Lint

```bash
npm run lint
```

---

## Project structure

```
resumeace-ai/
├── app/
│   ├── globals.css       ← Tailwind + custom CSS
│   ├── layout.tsx        ← Root layout + SEO metadata
│   └── page.tsx          ← Landing page (composes all sections)
│
├── components/
│   ├── Navbar.tsx        ← Sticky navbar + hamburger
│   ├── Hero.tsx          ← Headline + ATS mock card
│   ├── Features.tsx      ← 6-feature grid
│   ├── Pricing.tsx       ← Free + Premium cards
│   ├── FAQ.tsx           ← Accordion FAQ
│   ├── CTA.tsx           ← Call to action banner
│   └── Footer.tsx        ← Simple footer
│
├── lib/
│   └── constants.ts      ← App-wide constants
│
├── types/
│   └── index.ts          ← Shared TypeScript types
│
├── utils/
│   └── cn.ts             ← Class merging + helpers
│
├── public/               ← Static assets (add logo/favicon here)
│
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── package.json
```

---

## Vercel Deployment

This project is 100% Vercel-compatible:

1. Push to GitHub
2. Import repo at vercel.com/new
3. Vercel auto-detects Next.js — no config needed
4. Click Deploy

No environment variables required for Phase 1.

---

## Common Errors & Fixes

### 1 — Tailwind not loading / classes not working

**Why:** `tailwind.config.ts` content array does not include the right paths.

**Fix:** Ensure `content` includes:
```ts
content: [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
]
```
Also verify `globals.css` has the three `@tailwind` directives at the top.

---

### 2 — Hydration mismatch error

**Why:** Server and client render different HTML. Common with `new Date()` or window access during render.

**Fix:** Move any `window` or `Date` usage inside `useEffect`. Or add `"use client"` to the component. The `Footer.tsx` in this project uses `new Date().getFullYear()` — this is safe because it is a pure expression but if it causes issues, move it into a `useEffect`.

---

### 3 — lucide-react import fails

**Why:** Named export not found, often due to wrong package version or wrong import path.

**Fix:**
```bash
npm install lucide-react@latest
```
Always import like:
```ts
import { ArrowRight, Check } from "lucide-react";   // ✅ correct
import ArrowRight from "lucide-react/ArrowRight";   // ❌ wrong
```

---

### 4 — Framer Motion issues (AnimatePresence / whileInView)

**Why A:** Component using `AnimatePresence` or `motion.*` is in a Server Component.

**Fix:** Add `"use client"` at the top of any file using Framer Motion.

**Why B:** `whileInView` fires only once then stops.

**Fix:** Pass `viewport={{ once: true }}` — this is correct behavior (fires once when element enters viewport).

---

### 5 — next build errors (TypeScript)

**Why:** Strict TypeScript mode catches type issues not visible in dev.

**Fix:** Run `npm run lint` before building. Common fixes:
- Add proper return types to components: `export default function Navbar(): JSX.Element`
- Use `LucideIcon` type from lucide-react for icon props

---

### 6 — Mobile navbar issues (menu stays open / layout breaks)

**Why:** State does not reset on route change or resize.

**Fix:** The `Navbar.tsx` already handles this:
```ts
useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth >= 768) setIsOpen(false);
  };
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
```
Ensure you have this listener. Also make sure the hamburger button has `aria-expanded={isOpen}` for accessibility.

---

## Phase Roadmap

- [x] Phase 1 — Project foundation + landing page
- [ ] Phase 2 — Authentication (NextAuth / Clerk)
- [ ] Phase 3 — Resume upload + AI analysis (Claude API)
- [ ] Phase 4 — Payments (Razorpay)
- [ ] Phase 5 — Dashboard & history

---

> **Awaiting approval before proceeding to Phase 2.**
