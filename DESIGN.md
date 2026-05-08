---
name: Midnight Neon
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
  on-surface-variant: '#cfc2d6'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#988d9f'
  outline-variant: '#4d4354'
  surface-tint: '#ddb7ff'
  primary: '#ddb7ff'
  on-primary: '#490080'
  primary-container: '#b76dff'
  on-primary-container: '#400071'
  inverse-primary: '#842bd2'
  secondary: '#5de6ff'
  on-secondary: '#00363e'
  secondary-container: '#00cbe6'
  on-secondary-container: '#00515d'
  tertiary: '#91db2a'
  on-tertiary: '#1f3700'
  tertiary-container: '#65a100'
  on-tertiary-container: '#1a2f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f0dbff'
  primary-fixed-dim: '#ddb7ff'
  on-primary-fixed: '#2c0051'
  on-primary-fixed-variant: '#6900b3'
  secondary-fixed: '#a2eeff'
  secondary-fixed-dim: '#2fd9f4'
  on-secondary-fixed: '#001f25'
  on-secondary-fixed-variant: '#004e5a'
  tertiary-fixed: '#acf847'
  tertiary-fixed-dim: '#91db2a'
  on-tertiary-fixed: '#102000'
  on-tertiary-fixed-variant: '#304f00'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Fredoka
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Fredoka
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Fredoka
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Fredoka
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-sm:
    fontFamily: Fredoka
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Fredoka
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin-mobile: 20px
  container-margin-desktop: 64px
  gutter: 16px
  stack-gap-sm: 12px
  stack-gap-md: 24px
  stack-gap-lg: 48px
---

## Brand & Style

The design system is crafted to bridge the gap between playful discovery and sophisticated modern aesthetics. It targets a digitally-native younger audience that values high-energy visuals without the clichéd "primary color" palette of traditional children's media. 

The aesthetic is **Modern Glassmorphism** set against a cinematic dark backdrop. By combining deep, immersive backgrounds with neon accents, the UI evokes a sense of wonder—reminiscent of space exploration or a futuristic digital playground. The emotional response is one of excitement and focus; the dark environment reduces eye strain while the vibrant "glow" effects guide the user's attention to interactive elements. Layouts remain strictly uncluttered to ensure cognitive load is low for younger users.

## Colors

The color strategy for the design system utilizes a high-contrast ratio to ensure accessibility against a dark canvas. 

- **Foundation:** The primary background uses a deep midnight blue (#0F172A) to provide a rich, expansive feel.
- **Accents:** Electric Purple (#A855F7) serves as the primary action color. Cyan (#22D3EE) is used for secondary information and progress indicators. Lime (#84CC16) is reserved for success states and "positive" playful feedback.
- **Surface Strategy:** Layers are built using semi-transparent charcoals and navy tints, allowing background blurs to create depth without sacrificing readability. 
- **Luminance:** Interactive components utilize "glow" states—outer glows that match the component's accent color—to simulate light emitting from the screen.

## Typography

This design system exclusively employs **Fredoka** for its inherent warmth and rounded terminals. While typically seen as "cute," when paired with a dark theme and high-contrast neon, it appears professional, modern, and highly legible.

- **Headlines:** Use Medium or SemiBold weights to ensure the rounded shapes hold up against glowing backgrounds.
- **Body:** Sized slightly larger than standard (18px for primary reading) to accommodate developing readers and touch-friendly layouts.
- **Readability:** On dark backgrounds, tracking is slightly increased for body text (+0.01em) to prevent "ink bleed" visual effects.

## Layout & Spacing

The design system follows a **Fluid Grid** model with generous safe zones to prevent accidental taps, which is critical for children's interfaces.

- **Grid:** A 12-column grid is used for desktop, collapsing to 4 columns on mobile. 
- **Rhythm:** Spacing follows an 8px base unit. Component internal padding is typically 16px or 24px to match the corner radius of the containers.
- **White Space:** Intentional "dead zones" are utilized between interactive groups to help users focus on one task at a time.
- **Adaptivity:** On tablets, the system utilizes a "card-stack" layout where primary content lives in centered glass containers with 48px margins.

## Elevation & Depth

Visual hierarchy is established through **Glassmorphism** and light-based elevation rather than traditional shadows.

- **The Glass Effect:** Surface containers use a background blur (Backdrop Filter: blur(12px)) combined with a 70% opaque fill of the surface color.
- **Borders:** Every glass container must have a 1px "inner-glow" border. This is a linear gradient border (Top-Left: White 20% opacity, Bottom-Right: Transparent) to simulate a light source hitting the edge of the glass.
- **Glow Elevation:** Primary interactive elements (like the "Start" button) do not use shadows; they use an "Outer Glow" (Drop Shadow) using the button's own hue with a 15px-25px blur radius.
- **Layers:** 
    - Level 0: Midnight Background.
    - Level 1: Glass Cards (Backdrop blur).
    - Level 2: Interactive Accents (Glow/Neon).

## Shapes

The shape language is defined by "Squircle-adjacent" geometry. By using a **16px to 24px radius**, the system maintains a soft, safe feel while avoiding the overly-childish look of perfect circles.

- **Standard Containers:** 24px corner radius.
- **Interactive Elements (Buttons/Inputs):** 16px corner radius.
- **Selection States:** Use a pill-shape (100px radius) for small tags or chips to differentiate them from larger structural cards.

## Components

### Buttons
- **Primary:** Electric Purple fill, white text, 20px blur purple glow.
- **Secondary:** Transparent fill with a 2px Cyan border and matching Cyan text.
- **Haptic Feedback:** Buttons should visually "press" (scale to 0.96) when tapped to provide tactile reassurance.

### Cards
Cards are the primary content vessel. They feature the standard glass effect (blur + semi-transparent dark fill). Headers within cards should be separated by a subtle 1px divider with 10% opacity.

### Input Fields
Inputs use a darker charcoal fill (#1E293B) with a 1px border that glows Cyan when focused. Labels always sit above the field in "Label-Caps" style.

### Progress Bars
Track is dark (#334155), while the progress indicator is a vibrant Lime-to-Cyan gradient. The bar height should be at least 12px for high visibility.

### Chips & Tags
Small interactive filters use the pill-shape. Unselected states are dark with a subtle border; selected states use a solid Electric Purple fill without glow to keep them subordinate to primary buttons.
