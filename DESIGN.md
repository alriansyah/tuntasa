# Design Direction: ProjectHub

## 1. Identity & Concept
ProjectHub is a professional web project management tool for small to medium teams (5-30 people). It cuts through the noise of scattered chats and spreadsheets, providing a single source of truth for who is doing what, when it's due, and what is finished. 

**Design Philosophy**: "Clarity over Decoration."
The design must feel like a reliable, high-performance tool, not a marketing gimmick. We reject generic AI aesthetics (glowing purple gradients, excessive glassmorphism, forced bento grids). Instead, we rely on strong typography, precise spacing, and functional hierarchy.

## 2. Color Palette & Semantic Tokens
The color palette is grounded and professional, drawing inspiration from the teal accents in the PRD.

- **Backgrounds**: 
  - `bg-primary`: `#FFFFFF` (Crisp white for the main canvas)
  - `bg-surface`: `#F8FAFC` (Slightly tinted for sections and cards to create depth without shadows)
  - `bg-slate-950`: (Used strictly for dramatic Dark Hero sections to create high contrast with the product mockup)
- **Text**: 
  - `text-primary`: `#0F172A` (Deep slate for maximum readability, contrast > 10:1 on light backgrounds; `text-white` on dark backgrounds)
  - `text-secondary`: `#475569` (Muted slate for supporting copy, contrast > 4.5:1; `text-slate-400` on dark backgrounds)
- **Accent (Action/Focus)**: 
  - `accent-teal`: `#0F766E` (A grounded, professional teal for primary CTAs and active states)
  - `accent-teal-hover`: `#115E59` (Darker for interactive feedback)
- **Borders & Dividers**:
  - `border-subtle`: `#E2E8F0` (For defining structure without visual noise)
  - `border-white/10`: (For dark sections)

## 3. Typography & Rhythm
- **Typeface**: System font stack (`Inter`, `system-ui`, `sans-serif`) for a native, fast application feel. No monospace or overly tracked uppercase for headings unless functionally required.
- **Scale**:
  - H1: 3rem (48px), tight line-height (1.1).
  - H2: 2.25rem (36px), line-height (1.2).
  - Body: 1.125rem (18px) for readability on the landing page.
- **Rhythm (Dial: 2 - Structured)**: 
  - Whitespace drives the structure. Sections use varying compositions (e.g., asymmetrical split, structured lists) rather than identical repeated bento grids.
  - Base spacing unit: 8px (e.g., 16px padding, 64px section gaps).

## 4. Components & Interaction Styles
- **Buttons**: Flat, solid background, 4px border radius. High contrast text (White on Teal). No glows, no arrows unless indicating external navigation.
- **Cards**: Flat with a subtle 1px border (`#E2E8F0`). No soft floating shadows.
- **Navigation**: Clean top bar with functional links. No phantom links to pages that don't exist.
- **Authentication**: Login and Register forms adopt a modern structure (Google OAuth button separated from email input by a divider) to increase Conversion Rate. New user links (like "Get Started") always point to `/register`, returning users to `/login`.
- **Error Handling**: 404 pages are custom-designed with clear fallback actions (Back to Home / Go Back) avoiding default framework error screens.
- **Forms/Inputs**: Distinct outlines, high contrast text.
- **Focus States**: 2px solid outline in `accent-teal` with 2px offset. Visible and accessible (WCAG AA).

## 5. Motion Principles
- **Motion Dial: 1 (Hover states only)**.
- **Rules**: Zero endless loops, zero scroll-triggered fade-ups, zero bouncy scale effects. Animation is strictly functional (e.g., button hover, focus rings, opening menus) and respects `prefers-reduced-motion`. 
- **Transitions**: 150ms ease-in-out for color and border changes.

## 6. Accessibility & Human Factors
- **Contrast**: All text strictly verified against WCAG AA standards.
- **Keyboard Navigation**: Fully operable via Tab/Enter/Space.
- **Responsive**: Fluid layouts that stack logically on mobile. Tap targets minimum 44x44px. Uses `min-h-[100dvh]` on main mobile containers to prevent layout cropping when virtual keyboards appear. No horizontal overflow. No "desktop-squeezed-into-mobile" layouts.
- **Cursor Interaction**: All interactive elements (`<button>`, CTAs) must explicitly be hardcoded with the `cursor-pointer` class to guarantee visual feedback, regardless of CSS resets.
