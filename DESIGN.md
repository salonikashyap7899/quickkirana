# Design Brief

## Direction

QuickKirana — Blinkit-inspired light-mode Indian quick-commerce with bright yellow (#F9C22E) primary, vibrant green (#0C831F) accent, clean white cards, and mobile-first fast-scanning UX.

## Tone

Energetic, trustworthy, approachable. Bright yellow and green evoke instant delivery confidence; clean white cards and simple shadows convey clarity and speed. Zero friction, maximum usability.

## Differentiation

Category bubbles with emoji icons, delivery promise banner, bottom navigation bar on mobile, clean card-based product layout with discount badges, instant search dropdown, brand grid carousel — Blinkit's distinctive quick-commerce visual system executed with precision.

## Color Palette

| Token          | OKLCH             | Role                                      |
| -------------- | ----------------- | ----------------------------------------- |
| background     | 0.995 0.002 260   | Bright white (light mode primary)         |
| foreground     | 0.2 0.01 260      | Dark gray text for readability             |
| card           | 1.0 0.0 0         | Pure white card backgrounds                |
| primary        | 0.79 0.29 87      | Bright yellow — CTAs, active states, badges |
| accent         | 0.42 0.27 138     | Vibrant green — success, active indicators |
| destructive    | 0.55 0.22 25      | Red — errors, refunds, warnings            |
| border         | 0.9 0.01 260      | Light gray dividers                        |
| muted          | 0.92 0.01 260     | Disabled, placeholder text, backgrounds    |

## Typography

- Display: Figtree — geometric, modern, energetic sans-serif for headlines and category labels
- Body: Plus Jakarta Sans — clean, highly readable sans for product names, prices, descriptions
- Mono: JetBrains Mono — order refs, pricing detail, technical text
- Scale: Hero `text-3xl font-bold`, h2 `text-xl font-bold`, label `text-sm font-semibold`, body `text-base`

## Elevation & Depth

Clean cards (white background with 1px light gray border, 2–4px subtle shadow) on bright white background. Shadow hierarchy: `shadow-sm` for standard cards, `shadow-md` for hover/interactive, `shadow-elevated` for modals. No blur, no glassmorphism — simplicity wins.

## Structural Zones

| Zone              | Background         | Border         | Notes                                           |
| ----------------- | ------------------ | -------------- | ----------------------------------------------- |
| Header            | `bg-card`          | `border-b`     | Address selector, search bar, sticky top        |
| Delivery Banner   | `bg-primary/10`    | none           | "🚀 10 mins delivery" promise, center aligned   |
| Category Carousel | `bg-background`    | none           | Horizontal scroll, category bubbles emoji       |
| Content Grid      | `bg-background`    | none           | White product cards in 2-column mobile, 3+ desk |
| Product Card      | `bg-card`          | `border`       | Hover → `shadow-md`, price in green             |
| Bottom Nav        | `bg-card`          | `border-t`     | Mobile only, 4 icons (home, search, orders, me) |
| Footer            | `bg-muted/30`      | `border-t`     | Contact, legal, light background               |

## Spacing & Rhythm

Mobile-first: 16px base unit, 24px section gaps, 12px component micro-spacing. Category bubbles: 12px horizontal scroll gap. Product cards: 16px grid gap, 16px card padding. Form fields: 12px vertical gap, 16px padding. Rhythm emphasizes speed — no wasted vertical space.

## Component Patterns

- **Buttons**: Primary (bright yellow bg, dark text, rounded-lg), Secondary (white border, transparent), Danger (red). All 48px touch target. Hover adds `scale-105` + shadow.
- **Cards**: Rounded-lg, white bg, light gray border, clean shadow. Hover adds shadow depth + slight lift animation.
- **Badges**: Yellow (primary) or green (accent) background, dark text, rounded-full, `text-xs font-semibold`.
- **Category Bubbles**: Rounded-full, inactive gray, active yellow with shadow, emoji icon + label.
- **Pills/Filter**: Rounded-full, white border default, yellow bg when active. Tap/click to toggle.
- **Inputs**: White bg, light border, focus `ring-2 ring-primary`, placeholder muted text. No blur.

## Motion

- **Load**: Cards fade-in + slide-up 0.2s ease-out, staggered 40ms. Skeleton shimmer-load animation.
- **Hover**: Product cards lift 4px + shadow-md. Buttons scale-105. All transitions 0.2s smooth.
- **Tap**: Button press scale-95 feedback, 80ms. Success state triggers confetti-burst (0.6s).
- **Scroll**: Category carousel smooth-scroll, momentum on mobile. No parallax.

## Constraints

- Always use CSS variables — no raw hex, no opacity variance for colors, only opacity on backgrounds
- Light mode only (white backgrounds, no dark support)
- Yellow for all primary CTAs and active states (category filters, price highlights, delivery badges)
- Green for success, completed steps, and accent interactions
- All interactive elements 48px touch target minimum (mobile)
- Card shadows: 2–8px max, never harsh black
- No animations on reduced-motion queries

## Signature Detail

Bright yellow and green on clean white — Blinkit's distinctive visual system. Category bubbles with emoji icons + horizontal carousel create scrollable navigation flow. Delivery promise banner builds trust. Bottom nav on mobile prioritizes thumb accessibility.

