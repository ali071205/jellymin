# DESIGN.md — Jellymin Visual System

## Color Tokens (Strict 2-Color Palette)
- `--bg`: `#F2C938` (Jellymin Logo Yellow — primary page canvas and surfaces)
- `--text`: `#111111` (Logo Black — primary text, borders, active pills, and navbar/footer ground)
- `--nav-bg`: `#111111` with `#F2C938` text, search pill, and bottom border
- `--selection`: `#111111` background with `#F2C938` text

## Typography
- **Display / Headings:** `"Playfair Display", Georgia, serif` (`600`, `700`, `800`), `-0.02em` tracking, `text-wrap: balance`
- **Body / UI:** `"DM Sans", sans-serif` (`400`, `500`, `600`, `700`, `800`), `tabular-nums` on prices and counts

## Layout & Signature Elements
1. **Black 3-Column Navbar with Floating Logo Overlay:** Left navigation (`ALL`, `BOYS`, `GIRLS`, `CATEGORIES`) with `#F2C938` active underline, centered floating Jellymin badge (`translateY(14px)` desktop, `8px`/`6px` mobile), and right pill search + Wishlist/Bag counters.
2. **Hero Carousel:** 3-slide full-width editorial banner with `<` / `>` controls, slide dots, and direct collection CTAs.
3. **Shop by Category + 4-Column Product Grid:** Category cards, filter pills, price sort, quick-add actions, and slide-over Bag/Wishlist drawers.

## Responsive Breakpoints
- `> 1050px`: 4-column product grid, 3-column navbar
- `<= 1050px`: 3-column product grid
- `<= 760px`: 2-column product & category grids, collapsible black nav drawer, compact hero
- `<= 480px`: 1-column footer, full-width drawers, compact search & logo overlay
