# Visual design system

Follow the [approved composition](MASTER_BRIEF.md#4-visual-system) with an editorial, dark presentation. Use a quiet masthead, thin rules, spacious left-aligned type and a restrained periwinkle accent. A neural diagram anchors the hero. Each of the four project illustrations uses its own linework and composition. The [desktop](wireframes/desktop.md) and [mobile](wireframes/mobile.md) layouts show reading order and controls.

## Starting palette

Ratios below use WCAG relative luminance and the solid token colors. Recheck the built site for text on images, opacity, transitions and actual interactive states.

| Role | Hex | Use |
| --- | --- | --- |
| Canvas | `#08090B` | Site background |
| Surface | `#13161B` | Artwork backing and sectional emphasis |
| Text | `#EDEEF2` | Titles and body |
| Secondary | `#969CA8` | Summary and secondary labels |
| Accent | `#8DA8FF` | Links, focus outline and limited graphic detail |
| Rule | `#272B33` | Decorative separators and grid lines |

Text on canvas has 17.18:1 contrast. Secondary on canvas has 7.23:1 and accent on canvas has 8.71:1. Text, secondary and accent on surface respectively have 15.64:1, 6.58:1 and 7.92:1. The rule on canvas has 1.40:1, so use visible accent or an accessible outline where a boundary communicates focus or state. Make links distinguishable without color alone, using underlining, position or dedicated controls with visible labels.

## Layout and reading order

- Build around a content width of up to 1440px with viewport-relative outer gutters. Set the large name against an illustration pane that extends past its column. Keep the visual field beside the introduction and Education while both sections follow ordinary document flow.
- Near tablet widths, use roughly 32px gutters and let the header and project rows wrap before titles or controls compress. At mobile widths use 20–24px gutters and 64–88px section spacing. Stack project summaries, controls and illustrations in reading order. Keep actual content usable at 320 CSS pixels and at a 200% zoom test.
- Use a locally hosted, licensed, verified Cyrillic-compatible sans when available or a system sans. Display type starts around 36–52px on mobile and can grow with the desktop viewport. Body copy uses 16–18px with comfortable line height. Limit long body lines to about 65 characters, permit long words to wrap, and let localized headings decide their line breaks.
- Keep introductory links clear, section titles consistent, and typical touch targets at least 44px. Verify the focus declaration on both canvas and surface. Place the language selector where it remains discoverable in the mobile masthead. Give every visible control an understandable label in the current language.
- Use the two education markers as the final alignment for the network. Give Subjects one coordinated opening. Compose the two featured projects around dominant opposite-side images and indexed copy columns, followed by a quieter secondary pair. The detail template brings the wide cover close to the title and preserves the illustration caption. Group technologies in a definition list or comparable semantic structure with no proficiency scale.
- Compact paired text sections cover participation and hobbies. The future section gives the supplied career direction its own space, followed by the three supplied contact links and the privacy route. Avoid extra badges, personal metadata and filler copy.

## Artwork and visual QA

Use the [concept and motion storyboard](../references/storyboard.md) for original illustrations. If an illustration could be interpreted as product UI, place a localized conceptual caption in view. Keep text and project names in HTML, and keep purely decorative vectors out of the accessibility tree.

Inspect full-page screenshots for EN, RU and KK. Compare home, project and privacy templates across representative widths, including 320, 390, 768, 1024, 1440 and 1920px. Verify the Kazakh letters Ә Ғ Қ Ң Ө Ұ Ү Һ І visually, including their lowercase forms. Look for orphaned single words where avoidable, overlapping content, clipping, lost contrast and changes to visual focus order. Capture narrow menu, keyboard focus, reduced motion and static fallback separately. These are design checks for the implementation phase.
