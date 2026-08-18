# LILAC Plastic Surgery — Design System

## Brand direction

**의료의 정밀함을 잃지 않으면서, 20–40대 여성이 자기다운 아름다움을 경쾌하게 발견하도록 돕는 핑크 에디토리얼 클리닉.**

Visual idea: **Playful Precision**. Use 70% powder white, 20% pale pink, 8% brand pink, 2% vivid emphasis. No green, muddy beige, gold-luxury cliché, generic glass cards, or cosmetic-commerce sale graphics.

## OKLCH color tokens

| Token | OKLCH | Role |
|---|---|---|
| pink-50 | `oklch(97% .018 350)` | soft page tint |
| pink-100 | `oklch(94% .036 350)` | soft section |
| pink-200 | `oklch(89% .075 350)` | illustration field |
| pink-300 | `oklch(82% .12 350)` | highlight |
| pink-400 | `oklch(74% .17 350)` | decorative display |
| pink-500 | `oklch(66% .215 350)` | brand display only |
| pink-600 | `oklch(57% .205 350)` | brand field / large text |
| pink-700 | `oklch(48% .175 350)` | accessible CTA |
| pink-800 | `oklch(39% .14 350)` | hover / strong label |
| pink-900 | `oklch(31% .105 350)` | dark brand surface |
| pink-950 | `oklch(23% .07 350)` | premium dark surface |

Neutral ink `oklch(22% .025 350)`, paper `oklch(99% .004 350)`, muted `oklch(52% .025 350)`, line `oklch(90% .018 350)`.

## WCAG contrast policy

| Usage | Pair | Result |
|---|---|---|
| Body | ink / paper | approx. 15:1 — AAA |
| Muted body | neutral 600 / paper | approx. 5.3:1 — AA |
| Primary CTA | white / pink-700 | approx. 5.5:1 — AA |
| Dark CTA | white / ink | approx. 15:1 — AAA |
| Large display only | white / pink-600 | approx. 4.0:1 — large text AA only |

Do not place normal-size white text on pink-500/600. Use pink-700 or darker. UI boundaries and focus indicators target 3:1 against adjacent surfaces.

## Korean typography

- Stack: Pretendard Variable, Pretendard, Apple SD Gothic Neo, Noto Sans KR, Arial, sans-serif.
- Display: 58–124px desktop / 44–64px mobile, weight 850–900, line-height .88–1.08, tracking -.08em to -.045em.
- H2: 38–72px, weight 800–850, line-height 1.08. H3: 20–28px, weight 700–800, line-height 1.3.
- Body: 16–18px, weight 400–500, line-height 1.65–1.8. Never below 14px for meaningful reading.
- Labels: 9–12px, weight 700–800, uppercase English, tracking .12–.18em.
- Large sans typography is the signature; avoid the predictable cosmetic-clinic serif.

## Spacing and grid

- 4px base; core scale: 4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 88, 120.
- Mobile gutter 20px; tablet 7vw; desktop content maximum 1320px.
- Section rhythm: 88px mobile, 120px tablet/desktop.
- 4 columns mobile, 8 tablet, 12 desktop. Hero ratio 53/47, location 52/48.
- Use full-bleed fields and editorial dividers, not a page full of floating cards.

## Component rules

- Buttons: at least 44px, square editorial corners, pink-700/white primary, text plus arrow, press scale .97. Transition only transform/background/color.
- Cards: no generic shadows. Use 1px dividers, tonal fields and image/copy splits. Oversized typography may act as art.
- Inputs: persistent labels, 16px input text, bottom border, pink focus border plus global focus ring; inline error and success live regions.
- Navigation: sticky translucent paper header; centered desktop links, full-screen pink mobile panel; keyboard reachable with `aria-expanded`.

## Image style

Use editorial beauty photography: direct gaze or sculptural profile, clean pink studio light, natural skin texture, calm expression and negative space. Alternate facial details and clinical context. Avoid stock handshakes and exaggerated before/after claims. Until licensed photography exists, use clearly abstract art-directed portraits rather than presenting generated faces as real doctors.

## Responsive rules

- 375px: one column, 20px gutter, stacked form, full-screen menu.
- 768px: hero 53/47, three treatment columns, two doctor columns, two-column location.
- 1024px: desktop navigation, four-column doctor and promise grids.
- 1440px: content capped at 1320px; scale media/type while constraining line length.
- No horizontal scroll; essential content is never hidden; touch targets are at least 44×44px.

## Motion intensity: 4/10

Functional transitions use 160–240ms and `cubic-bezier(.22,1,.36,1)`. Button press scale is .97. Card art can scale to 1.04 only on fine-pointer hover. Animate transform and opacity, never layout. No autoplay or perpetual decorative motion. `prefers-reduced-motion` disables smooth scrolling and collapses transitions.

## Signature element

The intentional aesthetic risk is the hero: an abstract pink portrait overprinted with an oversized `Li` monogram, followed by a dark-pink location ribbon. This creates recall without copying the references or weakening medical credibility.
