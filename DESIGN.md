# Design

<!-- impeccable:design -->

## Visual world: "Shop Drawing"

The world of finish carpentry seen through its own documents: the architect's
shop drawing and the moulding-profile catalog. Precision, measurement, and
clean geometry stand in for craftsmanship, because that is what a finish
carpenter actually sells. Warmth comes from the project photography, never from
the interface chrome.

[Builder's call — chosen from the subject's cultural world without a decision
page. Deliberately avoids the category default of cream ground + serif display
+ terracotta accent, and the "construction/hard-hat" look. The user can
redirect.]

## Color strategy

Restrained. Paper-white ground, drafting ink as the structural color, one warm
accent reserved for action.

- `--paper`  #F7F5F0  — warm off-white "drafting paper" ground
- `--ink`    #14243A  — deep drafting blue-black, text and lines
- `--blue`   #2C4A6E  — drafting blue, rules/grid/secondary
- `--line`   #D7D2C6  — faint grid and hairline rules
- `--amber`  #C06B2B  — warm wood/CTA accent (used sparingly, for action)
- `--amber-ink` #8A4A1C — accent text/hover

## Type

- Display/headings: **Bricolage Grotesque** — a grotesque with structural
  character; carries headlines without the serif cliché.
- Body + labels/measurements: **IBM Plex Mono** for small drafting labels,
  dimension marks, and eyebrow text; **IBM Plex Sans** is the default avoided —
  body is a clean workhorse sans via system stack fallback with Plex Sans is
  not used; body uses **Inter** fallback only if a face fails to load.

(Body text uses a neutral humanist sans; drafting labels use mono. Finalized in
the stylesheet.)

## Signatures

- Hairline grid rules and corner "registration" ticks frame sections like a
  drawing sheet.
- Moulding-profile line art as a recurring motif and section divider.
- Dimension-line treatment (|—— 24" ——|) on select labels.
- Project photos sit inside ruled plate frames with a small caption block, like
  portfolio plates.

## Motion

Restrained and mechanical: short, eased reveals; a drawn-line effect on key
rules; no bounce, no parallax spectacle.
