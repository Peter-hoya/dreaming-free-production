# MoaTools design system

Audience: Korean office workers and working mothers in their 20s–40s checking pay, tax, and family benefits, mostly on phones. The site must feel warm and personal without losing the trust a money calculator needs.

## Color (owner-chosen palette, 2026-11-13)

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--accent` | `#7C0E44` wine | `#E3A9B8` | Primary actions, links, key numbers |
| `--mauve` | `#AA5E7A` | `#D08AA4` | Small accents, categories (large text or decoration only; 4.3:1 on `--bg`) |
| `--dusty` | `#D49A9A` | `#D49A9A` | Hover borders, chart fills |
| `--blush` | `#F2DACE` | `#3A2630` | Result panels, featured cards |
| `--bg` | `#FCF6F3` | `#1C1216` | Page background |
| `--ink` | `#2B1820` | `#F8ECEF` | Body text |
| `--muted` | `#6B5059` | `#D3BAC3` | Secondary text (6.7:1) |

Refunds use `--success`, amounts due use `--danger`. Shadows are wine-tinted with a downward offset.

## Type

- Body and UI: Pretendard Variable (self-hosted via the `pretendard` package).
- Display: Noto Serif KR 700, self-hosted via `@fontsource/noto-serif-kr` (no build-time Google Fonts fetch), exposed as `--font-display`. Used only for the home hero and home section headings. Tool and salary pages stay sans for scanning.
- Numbers in tables and results use `font-variant-numeric: tabular-nums`; Korean amounts read `2,943,543원`.

## Shape and layout

- Radius: controls 12px, cards 18–20px, hero calculator 24px, chips 999px.
- Tool pages: single 760px column; long forms opt into `layout: "wide"` (form + sticky result).
- No eyebrows above headings, no colored side borders, no identical icon-card grids as page structure.

## Surfaces

- Home (Persuade): serif headline, live take-home calculator in the hero, salary chips, payroll tools, working-mom guides with photos.
- Tools and salary tables (Operate/Read): restrained, data first, blush only for the answer.
