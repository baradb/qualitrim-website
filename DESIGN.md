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

Restrained, keyed to the Qualitrim logo. Warm light ground, brick-red as the
brand and action color, gold and steel-blue as supporting accents, gray/ink
for text.

- `--paper`  #f4f1ec — warm light ground
- `--ink`    #2b2622 — warm near-black (text)
- `--brick`  #8f3327 — brand + action (buttons, links); darkened for contrast
- `--gold`   #e3b43f — decorative accent (scope dots, drawn rules)
- `--steel`  #5f7585 — muted steel-blue accent
- `--line`   #d6cfc3 — hairline rules and grid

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
