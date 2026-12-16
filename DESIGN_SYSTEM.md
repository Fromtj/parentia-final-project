# Design system: Warm Editorial

Tokens: `src/shared/styles/globals.css` (`@theme`). Use token classes, never raw hex.

## Colour

| Token | Hex | Use |
|---|---|---|
| ivory | #F7F4EE | page background |
| surface | #FFFFFF | cards |
| ink | #35352F | text (11.2:1 on ivory) |
| muted | #66645D | secondary text (5.4:1) |
| terracotta-deep | #96552D | primary buttons (white 5.8:1), focus ring |
| terracotta | #C47D50 | decorative accent only |
| beige, sage, taupe, olive, olive-deep | | soft fills and accents |
| line / control | #E5DCD1 / #8F8576 | dividers / form borders (3.6:1) |
| danger / success | #A33B32 / #4D6340 | feedback |

Changes from the spec's suggestions, for WCAG AA: white on #C47D50 is only 3.3:1 and #77756D on ivory
4.2:1, so buttons and secondary text use darker shades.

## Type, shape, spacing

- Headings: Playfair Display (`font-serif`); UI and body: Inter (`font-sans`). Both self-hosted, Latin and Cyrillic.
- `rounded-control` 10px, `rounded-card` 16px, `rounded-pill`. Shadows: `shadow-soft`, `shadow-raised`.
- Spacing and breakpoints: Tailwind defaults (4px step; sm 640, md 768, lg 1024). Page width: `Container`.
- Sidebar and desktop navigation appear at `lg`.

## UI Kit (`@/shared/ui`, live at /ui-kit)

Button / buttonClasses · Input, Textarea, Select, Checkbox, Radio, Switch · FormField · Modal, Drawer,
ConfirmDialog (required for deletes) · Dropdown · Card, Container, Avatar, Badge, Skeleton, FadeIn ·
Tabs, Pagination, SearchBar · Spinner, LoadingState, EmptyState, ErrorState, Alert · PlaceholderPage (temporary)

Need a variant? Ask owner 1. Do not create a second version of a primitive.

## Imagery

No photographs are included. The owner should supply licensed photos (`public/`). Never use a child's
identifiable photo as demo content.
