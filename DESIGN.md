# Design Brief – Pari Dental Hospital

| Aspect | Details |
|--------|---------|
| **Purpose** | Premium modern dental clinic website attracting new patients and enabling appointment booking |
| **Tone** | Refined healthcare luxury matching international dental clinic standards |
| **Color Palette** | Dental blue (#007BA7 / OKLCH 0.52 0.15 257) primary, light blue accents (0.7 0.08 255), crisp white background, subtle grey surfaces |
| **Typography** | Space Grotesk headings (geometric, modern, premium), DM Sans body (trusted, accessible, refined) |
| **Shape Language** | Generous rounded corners (0.625rem) on cards for softness, minimal radius on buttons for precision, subtle shadows for elevation |

## Structural Zones

| Zone | Treatment | Notes |
|------|-----------|-------|
| Header | White card with `border-b` in dental blue, sticky nav with logo + menu | Premium elevation, persistent throughout scroll |
| Hero | Full viewport with headline, subtext, two CTA buttons (solid primary + outline secondary) | White background, smooth fade-in on load |
| Sections | Alternating `bg-card` (white) and `bg-muted` (subtle grey 0.96) backgrounds with top/bottom borders | Creates visual rhythm and section separation |
| Service Cards | `bg-card` with `border` and `shadow-md`, hover: `scale-105` + `shadow-elevated` + color accent lift | 6-card grid, mobile-first responsive |
| Testimonials | Card-based layout with 5-star icons, patient name, quote, photo thumbnail | Subtle background, clean typography |
| Doctor Profile | Centered layout with headshot, credentials, experience summary | Elevated card treatment with badge |
| Gallery | Grid gallery of before/after treatment results, clinic photos | Responsive image cards with overlay caption on hover |
| Contact Section | Address, phone, email, hours, Google Maps embed, CTA buttons | Two-column layout: info left, map right; stacks on mobile |
| Footer | Logo, quick links, social icons, copyright | Light grey background with `border-t` |

## Component Patterns

- **Buttons**: Solid primary (dental blue, white text), outline secondary (light blue border, primary text), hover lift with scale 1.05
- **Cards**: White background, 1px border in light grey, shadow-sm default, shadow-md on hover, radius 0.625rem
- **Typography**: Headings use Space Grotesk 700, body uses DM Sans 400–600 weight, semantic sizing (h1–h4)
- **Forms**: Input fields with subtle border, focus state with dental blue ring, placeholder text in muted foreground
- **Sticky Nav**: White background, dental blue accent on active menu item, shadow-sm border-b on scroll

## Motion & Animation

- **Page Load**: Staggered slide-up + fade-in for hero, sections, cards (0.4–0.5s cubic-bezier(0.4, 0, 0.2, 1))
- **Hover States**: Card scale 1.05, button text color shift, shadow elevation
- **Scroll Behavior**: Smooth scroll transitions, sticky nav persists, floating WhatsApp button floats 3s ease-in-out
- **Interactions**: CTA button hover: lift + shadow-elevated, form inputs: focus ring in primary color

## Responsive Breakpoints

- **Mobile** (320px–640px): Single-column layout, touch-friendly spacing
- **Tablet** (641px–1024px): 2-column grids, balanced spacing
- **Desktop** (1025px–1440px): 3-column grids, maximum content width
- **4K** (1441px+): Container max-width 1400px, proportional scaling

## Signature Detail

**Floating WhatsApp Button**: Fixed bottom-right (floating animation 3s), dental blue background, white icon, hover: shadow-elevated + scale 1.1. Acts as persistent contact affordance above footer. Accessible via keyboard tab.

## Constraints

- No generic AI blue (#3B82F6) — dental blue (#007BA7) throughout
- No rainbow palettes — 3-color system: primary, secondary, neutrals
- No full-page gradients — layered surfaces create depth
- Minimal decoration — purpose-driven design, trust through clarity
- Accessible color contrast (AA+ in light and dark modes)
- No skeuomorphism — clean, modern flat design with subtle shadows
