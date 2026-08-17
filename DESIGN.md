---
name: Deep Indigo Portfolio
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#ffb783'
  on-tertiary: '#4f2500'
  tertiary-container: '#d97721'
  on-tertiary-container: '#452000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  section: 96px
  max-width: 1200px
---

## Brand & Style

This design system is built for the high-end developer persona, emphasizing technical precision, clarity, and a "code-first" aesthetic. The personality is authoritative yet understated, favoring functional beauty over decorative flourish.

The design style is **Minimalist / Engineering-Focused**, characterized by:
- **High-Density Information:** Utilizing structured grids to showcase technical skills and project metrics.
- **Micro-Gradients:** Using subtle linear gradients on primary actions to suggest depth without breaking the flat, modern aesthetic.
- **Precise Geometry:** A focus on alignment and consistent internal padding to reflect the orderly nature of high-quality code.
- **Glassmorphism Lite:** Restricted use of background blurs for navigation overlays to maintain a sense of layered environment.

## Colors

The palette is rooted in a "Professional Dark" spectrum, moving from a deep navy base to lighter slate surfaces.

- **Primary (#6366f1):** A vibrant Indigo used for key actions, focus states, and meaningful highlights.
- **Secondary (#38bdf8):** A light Sky Blue used for data visualization accents, tags, and "success" indicators in a developer context.
- **Background (#0f172a):** The foundational layer. Deep, rich, and designed to minimize eye strain during long reading sessions.
- **Surface (#1e293b):** Used for cards, modals, and navigation bars to provide a clear visual lift from the background.
- **Borders (#334155):** Low-contrast lines that define structure without adding visual noise.

## Typography

This design system uses a dual-font approach to emphasize its developer-centric nature.

- **Geist** is the primary typeface for all UI elements and prose. Its neutral, technical character provides exceptional legibility at all sizes. 
- **JetBrains Mono** is used for labels, tags, and small technical metadata. This introduces a subtle "code" feel to the portfolio without sacrificing professional polish.
- **Scale:** Large display headings use tight tracking and heavy weights to create impact, while body text maintains a generous line height for long-form case studies.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop to ensure project screenshots and code blocks align perfectly within a professional frame.

- **Desktop (1200px+):** A 12-column grid with a 24px gutter and 48px outer margins.
- **Tablet (768px - 1199px):** An 8-column grid with 16px gutters and 32px margins.
- **Mobile (< 767px):** A 4-column grid with 16px gutters and 16px margins.
- **Rhythm:** All vertical spacing should be multiples of the 4px base unit. Section-to-section spacing is generous (96px+) to create a "gallery" feel for the portfolio items.

## Elevation & Depth

This design system avoids heavy shadows in favor of **Tonal Layering** and **Crisp Outlines**.

- **Level 0 (Background):** Deepest navy (#0f172a).
- **Level 1 (Card/Surface):** Slate (#1e293b). Elevated visually by a 1px solid border (#334155).
- **Level 2 (Hover/Modal):** Use a very subtle, large-radius ambient shadow (0px 20px 40px rgba(0,0,0,0.4)) combined with a slightly brighter border (#475569) to indicate interactivity.
- **Depth Cues:** Interactive elements use a subtle inner-glow (top-down white at 5% opacity) to simulate a slightly beveled edge typical of premium hardware interfaces.

## Shapes

The shape language is **Soft (0.25rem)**, moving away from the playfulness of fully rounded corners toward a more industrial, architectural feel.

- **Standard Elements:** Buttons, inputs, and small chips use a 4px (0.25rem) radius.
- **Large Containers:** Project cards and featured sections use a 8px (0.5rem) radius.
- **Exceptions:** Code blocks and avatars should maintain the same consistency; do not use circles for avatars; instead, use the 8px rounded square for a more distinctive, modern look.

## Components

### Buttons
- **Primary:** Background Gradient (#6366f1 to #4f46e5), 1px top-border highlight, white text.
- **Secondary:** Transparent background, 1px solid border (#334155), light slate text. On hover, background shifts to #1e293b.
- **Ghost:** No border or background. Only text/icon. Primary color used only for the text.

### Cards
- **Project Card:** Surface color background, 1px border. The image should be at the top with a subtle 1px bottom border separating it from the content. Use `label-sm` for technology tags.

### Inputs
- **Text Field:** Darker background (#0f172a), 1px border (#334155). On focus, the border color changes to Primary (#6366f1) with a 2px outer glow.

### Tech Chips
- Small, `label-sm` text. Background is a desaturated version of the primary or secondary color at 10% opacity. No border.

### Code Blocks
- Use a distinct background (#020617) to create a "recessed" look. Include a header with the file name in `label-sm` and a "copy" button in the top right.