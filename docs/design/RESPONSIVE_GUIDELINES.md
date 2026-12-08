# Responsive Guidelines

- Design mobile-first, then enhance for tablet and desktop.
- Avoid horizontal overflow at 320px viewport width.
- Keep body copy comfortably readable (nothing under 12 px).
- Use flexible grids and fluid spacing.
- Ensure navigation works with keyboard and touch.
- Make primary contact actions easy to reach on small screens (touch targets of at least 44 px).
- Provide visible focus states.
- Respect `prefers-reduced-motion`.
- Test at narrow mobile, large mobile, tablet, laptop and wide desktop widths: 320, 375, 640, 768, 900, 1024, 1180 and 1440 px, plus the edge of every breakpoint below.

## Breakpoints in use (7 Dec 2026)
| Width | What changes |
|---|---|
| 1200 px | Hero: three zones above, copy and model with the panel as a row below |
| 1100 px | Header WhatsApp button becomes icon-only below; gallery 4 columns above, 3 below; statistics 4 in a row above, 2 × 2 below; footer 4 columns above |
| 1024 px | Benefits 4 columns above, 2 below |
| 960 px | Contact: form and card side by side above, stacked below |
| 900 px | Hero stacks below; services 3 columns above, 2 below |
| 860 px | Header menu replaces the links below; About text and collage side by side above |
| 700 px | Gallery 3 columns above, 2 below (first tile and note tile full width) |
| 680 px | Phone dock replaces the floating WhatsApp button below; footer one column |
| 640 px | Services: 2 columns above, compact rows below |
| 600 px | Benefits: 2 columns above, 1 below |
| 480 px | Statistics: 2 × 2 above, one per row below |

The images keep their ratio at every width: service pictures are fitted in a 4:3 frame (`contain`), the hero model keeps 3:4, and the logo is sized by height only.
