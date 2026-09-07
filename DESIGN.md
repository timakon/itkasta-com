# ITkasta AI Camera Design System

## 1. Atmosphere & Identity

An industrial safety control surface: calm, technical and credible rather than futuristic. The signature is a deep navy field interrupted by clear electric-blue actions and real warehouse imagery with risk zones rendered directly over the scene. The reference is the approved English AI-camera landing captured at 375, 768 and 1280 pixels in `itkasta_landing/artifacts/itkasta-com-audit/`.

## 2. Color

| Role | Token | Value | Usage |
|---|---|---:|---|
| Surface / primary | `--surface-primary` | `#07111f` | Page and header |
| Surface / secondary | `--surface-secondary` | `#0a1626` | Feature band and CTA |
| Surface / elevated | `--surface-elevated` | `#0b192b` | Media and FAQ |
| Surface / light | `--surface-light` | `#f2f5f8` | Light image frames |
| Surface / header | `--surface-header` | `rgba(7,17,31,.94)` | Sticky translucent header |
| Surface / hover | `--surface-hover` | `rgba(255,255,255,.06)` | Subtle interactive hover |
| Text / primary | `--text-primary` | `#f3f7fc` | Headlines |
| Text / secondary | `--text-secondary` | `#b9c7da` | Leads and navigation |
| Text / muted | `--text-muted` | `#95a8c0` | Supporting copy |
| Border / default | `--border-default` | `rgba(255,255,255,.12)` | Dividers and frames |
| Border / strong | `--border-strong` | `rgba(255,255,255,.24)` | Hovered frame |
| Glow / hero | `--glow-hero` | `rgba(79,140,255,.15)` | Page atmosphere |
| Glow / panel | `--glow-panel` | `rgba(79,140,255,.18)` | Final panel atmosphere |
| Glow / surface | `--glow-surface` | `rgba(11,25,43,.15)` | Background depth |
| Accent / primary | `--accent-primary` | `#4f8cff` | Primary actions and focus |
| Accent / light | `--accent-light` | `#79a7ff` | Overlines and links |
| Accent / hover | `--accent-hover` | `#73a3ff` | Hover state |
| Focus / ring | `--focus-ring` | `#a8c7ff` | Keyboard focus |
| Status / success | `--status-success` | `#62d6a8` | Confirmed form submission |
| Status / error | `--status-error` | `#ff9a9a` | Form submission failure |

Accent is reserved for interactive elements, section overlines and the risk-detection story. New colors must be defined here before use.

## 3. Typography

Primary font: local Inter Tight, with system sans-serif fallback.

| Level | Token | Weight | Line-height token | Tracking | Usage |
|---|---|---:|---|---:|---|
| Display | `--font-size-display` | 600 | `--line-height-display` | `-.05em` | Hero |
| H2 | `--font-size-section` | 600 | `--line-height-section` | `-.04em` | Sections |
| H3 | `--font-size-heading-sm` | 600 | `--line-height-heading-sm` | `-.01em` | Feature title |
| Body / lead | `--font-size-lead` | 400 | `--line-height-body` | `0` | Hero lead |
| Body | `--font-size-body` | 400 | `--line-height-body` | `0` | Main copy |
| Body / small | `--font-size-small` | 400 | `--line-height-body-sm` | `0` | Supporting copy |
| Caption | `--font-size-caption` | 600 | `--line-height-overline` | `.14em` | Uppercase overline |

Headings use balanced wrapping where supported. Body text is never smaller than 15px.

## 4. Spacing & Layout

Base unit: 4px.

| Token | Value |
|---|---:|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-7` | `28px` |
| `--space-8` | `32px` |
| `--space-10` | `40px` |
| `--space-12` | `48px` |
| `--space-16` | `64px` |
| `--space-20` | `80px` |
| `--space-24` | `96px` |

- Maximum content width: 1320px.
- Gutters: 20px mobile, 32px tablet and desktop.
- Breakpoints: 768px and 1024px for content; the full desktop header appears from 1100px to keep translated navigation from overflowing.
- Major sections use generous vertical rhythm and alternate open split layouts rather than nested cards.
- Shared controls use `--control-menu`, `--control-button`, `--control-disclosure` and `--control-textarea`; desktop section rhythm uses `--section-space-desktop`.

## 5. Components

### Site header

- **Structure**: sticky header, wordmark, primary navigation, page-section action.
- **States**: visible hover, active press and focus ring; mobile menu uses native `details`.
- **Accessibility**: labelled navigation, 44px touch targets, keyboard-operable menu.
- **Layout**: horizontal cluster; mobile disclosure below 768px.

### Action link

- **Variants**: primary filled, secondary outline, text link.
- **States**: default, hover, active and `focus-visible`.
- **Motion**: 140ms color and transform only; disabled is not used.

### Media frame

- **Structure**: fixed-aspect `picture`, `img` or `video` inside one bordered surface.
- **Variants**: cinematic 16:10, evidence 4:3, product 4:3 and natural-height diagram.
- **Accessibility**: descriptive alt text; video has controls and a poster.
- **Layout**: never crops product hardware; photographic scenes may use `cover`.

### Feature row

- **Structure**: heading and one concise supporting paragraph.
- **Variants**: three-column proof band, two-column deployment list.
- **States**: static; no decorative hover.

### Language switch

- **Structure**: a compact native disclosure in the desktop header plus semantic lists of EN, DE, FR, ES, IT, PL, NL and PT links in the mobile menu and footer.
- **States**: the current locale uses `aria-current="page"` and the accent color; all links retain visible focus.
- **Layout**: the desktop panel uses a two-column list of language autonyms; mobile uses a four-column code grid so eight choices remain scannable without widening the navigation.

### Comparison table

- **Structure**: three-column comparison with row headers and an accented ITkasta column.
- **Responsive behavior**: minimum table width is preserved inside a labelled, keyboard-focusable horizontal scroll region.
- **Accessibility**: column and row headers use native table semantics; the mobile scroll hint is supplementary.

### Workflow step

- **Structure**: numbered label, title and short explanation separated by an accent rule.
- **Accessibility**: ordered list retains semantic sequence.

### FAQ item

- **Structure**: native `details` and `summary`, visible plus icon, answer.
- **States**: closed, open, hover and focus-visible.
- **Motion**: no scripted animation; native disclosure preserves reliability.

### Final information panel

- **Structure**: overline, concise heading, explanatory text and internal page action.
- **Accessibility**: every contact action targets the lead form; no unavailable contact channel is presented.

### Lead form

- **Structure**: name, company, work email and project context fields; explicit privacy consent; locale/source metadata; Formspree `_gotcha` honeypot.
- **States**: idle, submitting, success and error. The submit label changes in place, the button is disabled while busy, and an `aria-live` status explains the outcome.
- **Fallback**: native `POST` action remains usable without JavaScript; JavaScript only adds inline progress and response handling.
- **Accessibility**: visible labels, native required/email validation, autocomplete hints, keyboard focus, persistent consent copy and a privacy link. DE/FR identify the current English-only privacy notice.
- **Responsive layout**: one column on mobile; paired fields and a split copy/form panel from tablet/desktop where space permits.

### Footer

- **Structure**: brand statement, visible email link, locale switch and links to page sections plus privacy.
- **States**: hover and focus-visible on links.

### Insights index

- **Structure**: an editorial introduction followed by a real article preview with image, title, summary, publication date and reading time.
- **Layout**: the preview uses an image-and-copy split on desktop and a single reading column on mobile.
- **Accessibility**: the article title is the link target; supporting metadata is plain text and never the only way to identify the article.

### Editorial article

- **Structure**: breadcrumb, answer-first header, publication metadata, lead image, optional table of contents, long-form body, sources and a contextual enquiry panel.
- **Typography**: body measure is capped at 72 characters; headings use the existing display scale and supporting copy uses the existing muted hierarchy.
- **Media**: diagrams and product renders remain inside the existing media-frame treatment with functional captions below the image.
- **Responsive layout**: the table of contents is sticky beside the article at desktop widths and becomes an inline navigation block below 1024px.
- **Accessibility**: headings form a sequential outline, the table of contents links to every major section, external sources have descriptive labels, and no meaning depends on colour or imagery.

## 6. Motion & Interaction

| Type | Duration | Easing | Usage |
|---|---:|---|---|
| Micro | 140ms | ease-out | Button hover and press |
| Standard | 240ms | ease-in-out | Header color changes |
| Async state | 140ms | ease-out | Submit label and status color changes |

Only `transform`, `opacity`, color and background-color may transition. `prefers-reduced-motion` disables smooth scrolling and transitions.

## 7. Depth & Surface

Strategy: mixed tonal shift with a single subtle border. No card shadows. Depth comes from navy tonal layers, the hero radial light and photographic media.

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | `12px` | Controls |
| `--radius-md` | `16px` | FAQ and panels |
| `--radius-lg` | `24px` | Hero and media |

## 8. Accessibility Constraints & Accepted Debt

### Constraints

- WCAG 2.2 AA target, with at least 4.5:1 contrast for body text.
- Every interactive element has a visible `focus-visible` ring.
- Full page is usable with keyboard and without JavaScript.
- Media has intrinsic dimensions or a fixed aspect ratio.
- Reduced-motion preferences are respected.
- No primary content requires hover, animation or pointer precision.

### Accepted Debt

| Item | Location | Why accepted | Owner / Exit |
|---|---|---|---|
No accepted design or accessibility debt is currently recorded.
