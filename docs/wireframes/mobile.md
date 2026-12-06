# Mobile low-fidelity wireframe

Reference canvas 390px. Check the same layout at 320px and with longer Kazakh and Russian labels. Elements flow vertically and project titles, links and technology lists can wrap.

```text
┌────────────────────────────────┐
│ [Name / home]           [Menu] │
│ [EN] [RU] [KK]                 │
├────────────────────────────────┤
│ Name                           │
│ Approved introduction         │
│ [Projects]  [Contact]           │
│                                │
│ [Decorative neural structure]  │
│                   [Pause/play] │
├────────────────────────────────┤
│ Education                      │
│ │ KBTU — degree / study year   │
│ │ Gymnasium — 2024              │
│                                │
│ Completed subjects             │
│ Six stacked descriptive rows   │
├────────────────────────────────┤
│ Selected projects              │
│ [Conceptual artwork]           │
│ Project name                   │
│ Description                    │
│ Project technologies           │
│ [View project]                 │
│ Repeat once for each project   │
├────────────────────────────────┤
│ Tech stack                     │
│ Six groups, 13 technologies    │
│ Beyond engineering             │
│ Competitions and interests     │
│ Future                         │
│ Approved career direction      │
├────────────────────────────────┤
│ Contact                        │
│ [GitHub] [LinkedIn] [Email]     │
│ [Privacy]                      │
└────────────────────────────────┘
```

When opened, the menu exposes localized section links in a panel directly below its trigger. Tab can reach links and continues in document order. Escape closes and restores focus to the trigger. Supply a native or visible navigation fallback for disabled JS. Keep compact buttons usable on touch.

On a project page, the order is masthead, back to projects, project heading, artwork and caption, approved description, project stack, next project and shared footer. Privacy uses the same shell and a readable single column. Keep the locale controls in reach from all three templates.
