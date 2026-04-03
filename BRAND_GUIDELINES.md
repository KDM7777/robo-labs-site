# ROBO LABS Brand Guidelines

Last updated: 2026-02-25

## 1. Brand Core
- Brand name: `ROBO LABS`
- Category: AI Solutions Agency
- Positioning statement: Intelligence that scales business outcomes
- Personality: Futuristic, minimal, technical, premium

## 2. Voice and Copy Style
- Tone: Direct, confident, concise
- UI copy style: Short uppercase labels and strong action verbs
- Preferred CTA pattern: `// ACTION` (example: `// LET'S TALK`)
- Message pillars:
  - Custom AI models
  - Automation pipelines
  - Intelligent systems for growth

## 3. Visual Identity
- Wordmark: `ROBO LABS` in uppercase
- Brand mark: Small accent dot before the wordmark
- Brand mark color: `var(--clr-orange)` currently teal
- Keep clear spacing around the wordmark equal to at least dot diameter
- Do not stretch, rotate, or recolor the wordmark randomly

## 4. Color System (Current Option 4)

### Core Tokens
- Background: `#0C111B` (`--clr-bg`)
- Surface/Card: `#141B28` (`--clr-bg-card`)
- Active accent surface: `#14B8A6` (`--clr-bg-card-active`)
- Border: `#263244` (`--clr-border`)
- Primary text/light: `#EEF2F7` (`--clr-white`, `--clr-text`)
- Accent: `#14B8A6` (`--clr-orange`)
- Accent glow: `rgba(20, 184, 166, 0.3)` (`--clr-orange-glow`)
- Success: `#34D399` (`--clr-green`)
- Dim text: `rgba(176, 189, 208, 0.82)` (`--clr-text-dim`)
- Muted text: `rgba(143, 160, 182, 0.72)` (`--clr-text-muted`)

### Usage Rules
- Keep dark navy as the base for all major sections.
- Use accent color for highlights, key words, hovers, and active cards only.
- Keep body text in primary or muted tokens for hierarchy.
- Avoid introducing additional bright accents outside this system.

## 5. Typography
- Primary font: `Inter`
- Fallback stack: `-apple-system, BlinkMacSystemFont, sans-serif`
- Weight guide:
  - `900`: Hero words and major headings
  - `700`: Brand, section headings, strong labels
  - `500-600`: Navigation, UI labels, form labels
  - `400`: Paragraph/support copy
- Typography style:
  - Uppercase for navigation/labels
  - Tight tracking for hero words
  - Compact technical microcopy

## 6. Layout Principles
- Navbar: fixed, glass effect, compact height
- Hero: full viewport (`100vh`) with layered 3D + oversized text
- Sections: generous vertical spacing with strong alignment
- Contact: two-column desktop, single-column mobile
- Responsive: center nav hidden on small screens, fluid typography with `clamp(...)`

## 7. Motion and Interaction
- Animation system: GSAP + ScrollTrigger
- Default easing: `power3.out`
- Entrance sequence:
  - Navbar
  - Hero robot
  - Hero text lines
  - Supporting info
- Micro-interactions:
  - Hover color transitions around `0.3s`
  - Arrow/icon translate on hover
  - Soft accent glow on CTA elements

## 8. Component Styling Rules
- Buttons:
  - Primary uses accent background with white text
  - Hover includes glow + slight upward movement
- Cards:
  - Inactive: dark surface + border
  - Active: accent fill + accent border + drop shadow
- Forms:
  - Inputs on subtle translucent dark surface
  - Focus state uses accent border and glow ring
- Social icons:
  - Neutral circular background by default
  - Accent fill on hover

## 9. Accessibility and Consistency
- Keep clear contrast for all interactive controls and body text.
- Use muted text only for secondary information.
- Preserve semantic labels on form fields and social links (`aria-label`).
- Keep spacing and animation rhythm consistent between sections.

## 10. Do and Don't
- Do keep the interface minimal and intentional.
- Do use one accent family consistently.
- Do maintain uppercase label language for UI consistency.
- Don't mix new random color palettes into the same page.
- Don't overload glow effects.
- Don't add long paragraphs where short outcome-focused copy works better.
