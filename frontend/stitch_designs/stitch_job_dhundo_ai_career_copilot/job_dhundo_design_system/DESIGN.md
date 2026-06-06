---
name: Job Dhundo Design System
colors:
  surface: '#faf8ff'
  surface-dim: '#d9d9e5'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fe'
  surface-container: '#ededf9'
  surface-container-high: '#e7e7f3'
  surface-container-highest: '#e1e2ed'
  on-surface: '#191b23'
  on-surface-variant: '#434655'
  inverse-surface: '#2e3039'
  inverse-on-surface: '#f0f0fb'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#005b7c'
  on-tertiary: '#ffffff'
  tertiary-container: '#00759f'
  on-tertiary-container: '#e1f2ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#c4e7ff'
  tertiary-fixed-dim: '#7bd0ff'
  on-tertiary-fixed: '#001e2c'
  on-tertiary-fixed-variant: '#004c69'
  background: '#faf8ff'
  on-background: '#191b23'
  surface-variant: '#e1e2ed'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The design system is engineered for a high-end productivity environment, balancing the innovative edge of AI with the steadfast reliability required for career management. The brand personality is **Professional, Intelligent, and Efficient**. 

The visual style is **Corporate Modern with Minimalist influences**. It prioritizes clarity over decoration, utilizing generous whitespace to reduce cognitive load during intensive job searches. The emotional response should be one of "effortless capability"—the user should feel that the AI is working quietly in the background, surfacing only what is relevant. 

Key stylistic pillars include:
- **Precision:** Perfect alignment and systematic spacing.
- **Clarity:** High-contrast typography and intentional information density.
- **Trust:** A stable, blue-chip color palette that communicates institutional-grade reliability.

## Colors

The palette is anchored in professional blues to establish immediate trust. 

- **Primary (#2563EB):** Used for main actions, active states, and primary branding elements. It represents the "Action" phase of the job hunt.
- **Secondary (#0F172A):** Used for navigation backgrounds, high-level headings, and deep structural elements. It provides the "Stability" and grounding for the UI.
- **Accent (#38BDF8):** Reserved for AI-driven features, insights, and data highlights. This "Tech-forward" blue distinguishes automated intelligence from manual tasks.
- **Neutrals:** A scale of cool grays (Slate) is used for backgrounds and borders to maintain a clean, SaaS-native aesthetic. 
- **Data Visualization:** Utilize a range of Blues and Teals. Avoid vibrant "neon" colors to maintain a recruiter-friendly atmosphere.

## Typography

The typography system relies on **Inter** for its exceptional readability and neutral, professional tone. It scales from aggressive display weights for marketing pages to highly legible body copy for job descriptions.

**JetBrains Mono** is introduced sparingly for metadata, AI confidence scores, and system-level status labels to provide a subtle "technical" feel, reinforcing the AI-powered nature of the product.

- **Headlines:** Use SemiBold (600) or Bold (700) with slight negative letter-spacing to create a tight, authoritative look.
- **Body:** Regular (400) is the default. Use a 1.5x line-height ratio for long-form reading like resumes or job briefs.
- **Labels:** Small caps or all-caps with increased tracking are used for section headers to provide clear hierarchy without excessive weight.

## Layout & Spacing

The layout follows a **Fluid Grid** model based on a 12-column system. It uses an 8pt grid system for all spatial relationships to ensure mathematical harmony.

- **Desktop (1280px+):** 12 columns, 24px gutters, 40px+ page margins.
- **Tablet (768px - 1279px):** 8 columns, 20px gutters, 24px page margins.
- **Mobile (< 767px):** 4 columns, 16px gutters, 16px page margins.

Whitespace should be used "generously but purposefully." Use `xl` (40px) or `2xl` (64px) spacing between major sections (e.g., between the job search bar and the results list) to provide visual breathing room.

## Elevation & Depth

This design system uses **Ambient Shadows** and **Tonal Layering** to define hierarchy. We avoid heavy borders in favor of soft shadows that mimic light falling on physical paper.

- **Level 0 (Base):** Background color (`#F8FAFC`). Flat.
- **Level 1 (Cards/Surface):** White background with a subtle shadow: `0px 1px 3px rgba(15, 23, 42, 0.08)`. Used for most content containers.
- **Level 2 (Hover/Active):** Slightly deeper shadow: `0px 10px 15px -3px rgba(15, 23, 42, 0.1)`. Used when a user interacts with a job card.
- **Level 3 (Modals/Overlays):** High-diffusion shadow: `0px 20px 25px -5px rgba(15, 23, 42, 0.15)`.

For AI-powered insights, a subtle **Accent Tint** (2% opacity of #38BDF8) can be applied to the container background to visually separate AI content from standard data.

## Shapes

The shape language is **Rounded**, reflecting a modern and approachable tool while maintaining professional boundaries. 

- **Base Radius (8px):** Applied to standard buttons, input fields, and small cards.
- **Large Radius (16px):** Applied to main content containers and modals.
- **Pill Radius (Full):** Used exclusively for status tags (e.g., "Full-time", "Remote") and AI-generated "Suggested Search" chips.

The use of 8px (0.5rem) as the base provides a "soft-square" aesthetic that feels modern and calibrated.

## Components

### Buttons
- **Primary:** Solid `#2563EB` with white text. 8px radius. High emphasis.
- **Secondary:** Outlined with `Slate-300` border and `#0F172A` text.
- **AI Action:** Gradient background from `#2563EB` to `#38BDF8`. Use for "Ask AI" or "Generate Cover Letter."

### Cards
Cards are the primary vehicle for job listings. They feature a white background, Level 1 elevation, and an 8px border-radius. On hover, they transition to Level 2 elevation and show a 2px primary-colored left border.

### Inputs
- **Text Fields:** White background with a 1px `Slate-200` border. On focus, the border changes to `Primary-500` with a 2px outer glow.
- **Search Bar:** Larger (56px height) with an 8px radius and the secondary color for the "Search" button.

### Chips & Tags
- **Job Type:** Subtle gray backgrounds with `Slate-700` text.
- **AI Insight:** Light blue (`Accent-50`) background with `Accent-700` text and a small "Sparkle" icon.

### Status Indicators
- Use a small dot + text combination for "Application Sent" (Blue), "Interview" (Green), and "Rejected" (Gray).