# Social Profiles — 21.dev-Inspired Exact Implementation Plan

> **Purpose:** Implement a real, responsive, interactive social-profile showcase that closely reproduces the supplied visual reference: pale neutral canvas, cyan ambient glow, one dominant rounded blue card in the center, and two oversized cropped side cards with saturated red/magenta and violet gradients.
>
> **Important:** This is an implementation specification, not permission to use a screenshot as the UI. Build the effect with HTML/CSS (and lightweight motion where useful) so the cards are responsive, accessible, and genuinely clickable.

---

## 1. Visual target and fidelity

Use the supplied 21.dev reference image as the visual authority for:

- Large, calm light-gray/off-white background.
- Soft cyan glow near the top and bottom edges.
- Three-card composition centered vertically.
- Middle card is the visual focal point: dark navy at the top, saturated electric blue below, cyan glow toward lower-right, subtle edge lighting.
- Left card is a cropped red / burgundy / magenta panel with warm orange light streaks.
- Right card is a cropped purple / violet panel with cyan-pink light streaks.
- Side panels are partially outside the viewport; their outer edges are clipped by the viewport, not hidden behind arbitrary overlays.
- Rounded card corners, clean typography, very restrained interface chrome.
- The cards should feel like luminous, dimensional surfaces—not flat colored rectangles.

### Adaptation for social profiles

The reference is a motion-budget control carousel. Preserve its composition and visual language, but replace its control copy with profile identity and destination content:

- **Center (featured):** one primary profile, e.g. “Portfolio” / “Explore my work” or “Connect with me”.
- **Left (secondary):** GitHub profile.
- **Right (secondary):** LinkedIn profile.
- Additional platforms (Instagram, X, YouTube, email, etc.) should be available through the same card data model and carousel navigation, not crammed into the initial three-card frame.

Do not reproduce the reference's “25% / Calm / Lively / Tuned per screen” copy literally unless the section is actually a motion-control widget. For a social section, use real profile labels and destinations.

---

## 2. Layout and geometry

### Desktop (reference composition)

- Section occupies a broad viewport-width band; target visual height approximately `min(78vh, 900px)` with a practical minimum around `620px`.
- Background canvas: `#F0F0F0` to `#F4F4F4` (sample visually; avoid pure white).
- Place the carousel stage in the center of the section.
- Center card:
  - Width: approximately `min(36vw, 490px)`; minimum around `340px`.
  - Height: approximately `min(49vw, 610px)`; maintain a portrait ratio near `0.79–0.84`.
  - Center horizontally and vertically.
  - Rounded corners: `22–28px`.
  - Highest z-index.
- Side cards:
  - Similar portrait aspect ratio.
  - Width around `min(31vw, 430px)`.
  - Height around `min(41vw, 510px)`.
  - Position left/right of center with enough overlap/cropping to reveal roughly 65–80% of each card depending on viewport width.
  - Slightly lower z-index and subtle perspective/rotation; keep text readable and never mirror the rendered DOM text.
- Maintain a balanced center focal point. The side panels should appear to continue beyond the viewport edges as in the reference.
- The entire composition must remain centered; do not align it to the top of the page.

### Background glow

Build with pseudo-elements or dedicated decorative spans:

- Top glow: broad, low-opacity cyan radial gradient centered near the top edge.
- Bottom glow: broad cyan radial gradient centered near the bottom edge.
- Add subtle cyan/blue ambient light behind the central card.
- Use `filter: blur(35–75px)` on glow layers, low opacity, and `pointer-events: none`.
- Keep the background predominantly neutral. Glow must not wash over card text or dominate the scene.

Example conceptual CSS:

```css
.social-showcase {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #f1f1f1;
}

.social-showcase::before,
.social-showcase::after {
  content: "";
  position: absolute;
  left: 50%;
  width: min(72vw, 900px);
  height: 100px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse, rgba(0, 220, 255, .48), transparent 68%);
  filter: blur(42px);
  pointer-events: none;
  z-index: -1;
}

.social-showcase::before { top: -48px; }
.social-showcase::after  { bottom: -48px; }
```

Tune opacity and blur against the actual page background; this snippet is a starting point, not a finished style.

---

## 3. Card visual system

### Center card — featured destination

- Deep navy top-left/top region: `#031329` / `#061A3A`.
- Electric blue lower-left/lower-middle: `#075BEA` / `#0878FF`.
- Cyan/turquoise lower-right bloom: `#42E8F5`.
- Gradient should be multi-layered and organic, not a simple two-color diagonal.
- Add an inset 1px edge highlight with low opacity.
- Add a subtle cyan outer shadow, concentrated near lower-right and bottom.
- Use `overflow: hidden` and `border-radius: 24px`.
- Text is white or slightly cool white; accent title may use cyan.
- Include one clear primary action affordance, such as “Visit profile” with a small external-link arrow.
- Card is an actual anchor if it leads to one destination. If it contains multiple actions, use a semantic article with separate anchor controls—never nest anchors.

Suggested gradient foundation:

```css
.featured-card {
  background:
    radial-gradient(ellipse at 88% 88%, rgba(70, 235, 250, .88), transparent 36%),
    radial-gradient(ellipse at 70% 68%, rgba(0, 105, 255, .85), transparent 45%),
    linear-gradient(155deg, #031329 4%, #041b48 44%, #075be8 78%, #0b83e8 100%);
  border: 1px solid rgba(118, 239, 255, .38);
  box-shadow:
    0 0 24px rgba(0, 205, 255, .18),
    0 24px 70px rgba(0, 87, 210, .20),
    inset 0 1px 0 rgba(255,255,255,.16);
}
```

Add a decorative curved light ribbon in the lower portion using a pseudo-element, SVG path, or layered gradient. It should be abstract and smooth, similar to the reference's luminous cyan sweep. It must not obscure text or the clickable target.

### Left card — GitHub

- Gradient family: black/burgundy → crimson → magenta.
- Warm orange/red light streaks toward the middle-left.
- Subtle pink/cyan rim glow along selected edges.
- Label and GitHub mark should be clear and legible.
- Card is clickable and opens the configured GitHub profile.
- Avoid copying GitHub brand assets from untrusted sources; use a recognized icon package already in the project or a simple text wordmark if no icon package exists.

### Right card — LinkedIn

- Gradient family: deep violet → purple → saturated orchid.
- Purple/cyan/pink fluid highlights.
- LinkedIn “in” mark and label should remain legible.
- Card is clickable and opens the configured LinkedIn profile.

### Card surface details

- Rounded corners: `20–26px`.
- No thick borders.
- Use pseudo-elements for glare, glow, and soft streaks.
- Use `mix-blend-mode: screen` only when it remains stable and readable across browsers; normal opacity gradients are the fallback.
- All purely decorative elements must use `pointer-events: none`.
- Do not use a full-card invisible overlay to fake clickability.

---

## 4. Real functionality and click behavior

### Required

- GitHub, LinkedIn, and featured destination cards must navigate to actual configured URLs.
- Whole-card click target for single-destination cards.
- External destinations open in a new tab with:
  `target="_blank"` and `rel="noopener noreferrer"`.
- Keyboard users can Tab to each card and activate it with Enter.
- Visible `:focus-visible` outline with sufficient contrast.
- Provide accessible names such as `Visit Afnan's GitHub profile (opens in a new tab)`.
- Show a small external-link indicator on hover/focus, but do not make it the only indication of interaction.
- Do not invent usernames, URLs, follower counts, or verification badges. Use project configuration or explicit placeholders until real links are supplied.

### Carousel behavior

If more than three social destinations exist, implement a lightweight carousel:

- Center card is active/featured.
- Adjacent cards are partially visible.
- Previous/next buttons are available and keyboard-accessible.
- Optional drag/swipe is supported on touch screens.
- Clicking a side card selects it and animates it into the center.
- Selecting a card updates active index and card content; it must not merely animate a static screenshot.
- Respect reduced-motion preferences.
- No autoplay by default.
- Keep carousel controls outside the anchor elements to avoid nested interactive controls.

If the user only has three profiles, a carousel is optional; preserve the visual side-crop composition without adding unnecessary controls.

---

## 5. Motion and interaction

Motion should be subtle, fluid, and premium—not a flashy template.

- Initial reveal: opacity + small translateY (8–14px), 450–700ms, ease-out.
- Card selection: 450–650ms transform/opacity transition.
- Hover: card lifts by 3–6px, glow increases slightly, light streak shifts by a few percent.
- Side cards may have a gentle perspective angle; avoid exaggerated 3D rotation.
- Decorative light ribbons may drift slowly (8–14 seconds) only if performance remains good.
- Avoid perpetual high-frequency animation, large parallax, or motion that distracts from the links.
- Do not animate layout dimensions; use transform and opacity.
- Use `prefers-reduced-motion: reduce` to disable or shorten nonessential motion.

Example:

```css
.social-card {
  transition:
    transform 520ms cubic-bezier(.2,.75,.25,1),
    box-shadow 420ms ease,
    filter 420ms ease;
}

.social-card:hover {
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

If a carousel library is already installed, inspect it and use it only if it supports actual DOM card content and accessible interactions. Do not add a heavyweight dependency merely for a three-card effect.

---

## 6. Responsive behavior

### Desktop ≥ 1100px

- Three-card composition.
- Center card dominant.
- Side cards cropped by viewport.
- Top and bottom ambient glow visible.

### Tablet 768–1099px

- Reduce card widths and stage height.
- Keep central card dominant.
- Show a meaningful portion of both side cards without making them too narrow.
- Avoid overlap with header/footer or nearby content.

### Mobile < 768px

- Do not blindly preserve desktop cropping if it makes side cards impossible to read or tap.
- Center card becomes the primary visible card, width `min(86vw, 420px)`.
- Adjacent cards may peek 8–14vw from the sides, or switch to a one-card-at-a-time swipe carousel.
- Card height should be around `min(72vh, 600px)` and not exceed the usable viewport.
- Keep labels, profile name, and CTA readable.
- Add visible previous/next controls if side-card click selection is not obvious.
- Ensure touch targets are at least 44×44px.
- Prevent horizontal page scrolling; stage may clip its own visual overflow.

---

## 7. Accessibility and semantics

- Use a `<section aria-labelledby="social-profiles-title">`.
- Provide a real heading even if visually subtle.
- Single destination: use `<a>` as the card root.
- Multi-action card: use `<article>` and separate semantic links.
- Decorative gradients, streaks, and glows are hidden from assistive technology.
- Do not use platform icon alone as the accessible name; include visible platform text.
- Maintain contrast for all text, especially over saturated gradient areas.
- Focus outline must not be clipped by `overflow: hidden`; use an outer wrapper or outline offset.
- Support keyboard navigation and reduced motion.
- No clickable `<div>` without role, tabindex, and keyboard handling; prefer anchors.

---

## 8. Suggested component architecture

Adapt naming and folder placement to the existing codebase instead of restructuring the application unnecessarily.

```text
SocialProfilesSection
├── AmbientGlow
├── SocialCarouselStage
│   ├── SocialProfileCard (previous / side)
│   ├── SocialProfileCard (active / center)
│   └── SocialProfileCard (next / side)
└── CarouselControls (only if multiple destinations)
```

Suggested profile data:

```ts
type SocialProfile = {
  id: string;
  platform: "github" | "linkedin" | "portfolio" | "instagram" | "x" | "youtube" | "email";
  label: string;
  eyebrow?: string;
  description?: string;
  href: string;
  accent: "blue" | "magenta" | "violet" | "neutral";
  featured?: boolean;
};
```

- Keep social destinations in one typed data array.
- Validate that `href` is a valid URL or approved `mailto:` link.
- Do not hardcode duplicate profile markup for each platform.
- Keep platform-specific gradient/icon mapping in a small configuration object.
- Preserve current routing and styling architecture.

---

## 9. Technical implementation constraints

1. Inspect the existing repository, framework, styling approach, installed icon library, and current section before editing.
2. Implement in the existing stack (React/TypeScript if already used); do not introduce a new framework.
3. Use CSS gradients and pseudo-elements for most effects. Avoid large image assets for the cards.
4. Use SVG only for decorative light ribbons if CSS becomes unwieldy.
5. Keep card content as real DOM text and links—not canvas-rendered text.
6. Do not use the 21.dev Warp Carousel canvas implementation as the primary card UI if it prevents independent semantic anchors, keyboard focus, or real click targets. A canvas-only card can look interactive but is not an acceptable implementation of clickable profiles.
7. Do not add fake profile metrics, fake usernames, or invented URLs.
8. Do not modify unrelated routes or sections.
9. Avoid global CSS changes that unintentionally restyle the rest of the site.
10. Keep the implementation performant: no continuous React state updates for decorative animation; use CSS transforms and opacity.

---

## 10. Implementation sequence

1. **Audit:** inspect app structure, current social section, CSS conventions, package scripts, dependencies, and existing icon library.
2. **Data:** create the typed profile list with real supplied URLs; use clearly marked placeholders if URLs are missing.
3. **Structure:** build semantic section, carousel stage, profile card, and controls.
4. **Static styling:** reproduce background, glow, geometry, gradients, edge lighting, typography, and card crop.
5. **Responsive styling:** desktop, tablet, and mobile layouts.
6. **Interaction:** active-card selection, click navigation, keyboard navigation, touch gestures if applicable.
7. **Motion:** hover/selection/reveal effects and reduced-motion fallback.
8. **Accessibility:** focus states, labels, contrast, semantics, keyboard verification.
9. **Validation:** run lint, typecheck, and production build; fix errors.
10. **Visual QA:** compare localhost screenshot at 1512×1254 (reference dimensions), then at 1440×900, 1024×768, 768×1024, and 390×844. Tune spacing and card proportions against the supplied image.
11. **Report:** summarize files changed, implemented behavior, commands run, test/build results, and any profile URLs still required.

---

## 11. Acceptance checklist

### Visual

- [ ] Neutral light-gray background—not pure white.
- [ ] Soft cyan glow near top and bottom edges.
- [ ] Large navy/electric-blue/cyan central card.
- [ ] Cropped burgundy/red/magenta left card.
- [ ] Cropped violet/purple right card.
- [ ] Soft luminous streaks and rim glow, not flat gradients alone.
- [ ] Center card clearly dominates.
- [ ] Similar overall proportions and negative space to reference.
- [ ] Typography is crisp and readable; no mirrored text.

### Functional

- [ ] Every profile card navigates to its real URL.
- [ ] Whole card is clickable where appropriate.
- [ ] External links safely open in a new tab.
- [ ] Carousel selection changes the active profile when applicable.
- [ ] Previous/next controls work and are accessible.
- [ ] Keyboard focus and Enter activation work.
- [ ] Touch interaction works on mobile.
- [ ] No dead buttons or fake interactions.

### Quality

- [ ] Mobile has no page-level horizontal overflow.
- [ ] Reduced-motion mode is respected.
- [ ] No console errors.
- [ ] Lint/typecheck/build pass.
- [ ] No unrelated app sections regress.
- [ ] No fabricated social URLs or profile details.

---

## 12. Definition of done

The task is complete only when the running website—not a static mockup—closely matches the reference composition, renders responsively, and contains real, accessible, independently clickable social destinations. If profile URLs are not yet known, implement the complete card behavior and leave the URLs as clearly named configuration placeholders; do not silently link to guessed accounts.
