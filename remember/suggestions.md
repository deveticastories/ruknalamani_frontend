# Suggestions

Ideas that are not in the Figma design. Ticked ones are done.

Last updated: 30 December 2026

## Most useful

- [ ] **Fill the five empty inventory tabs from the catalog page.** The catalog already has descriptions, parts and brand names for those categories. Only the brand logos would still be needed.
- [ ] **Fill in the quote form from the catalog.** Pressing RFQ on a product could put its name in the form, so the visitor does not type it again.
- [ ] **Protect the quote form from spam** when it starts sending.
- [x] **Save the project in git.** Done on 29 December 2026, on the `website` branch.

## Easier to read and use

- [x] **Larger text in the quote form on desktop.** Done on 30 December 2026: 44px fields with 14px text.
- [ ] **Larger, darker small text on the catalog cards on desktop.** Figma uses 9-10px in pale grey for the labels, parts and brands.
- [ ] **An "All" button in the catalog filters.** Now you press the selected category again to show everything.

## Google and sharing

- [x] **Company icon in the browser tab.** Done: `favicon.ico`, `icon.svg` and `apple-icon.png` in `src/app/`.
- [ ] **Preview picture** for when the link is shared on WhatsApp or LinkedIn.
- [x] **Sitemap and robots files**, so Google finds every page. Add new pages to `src/app/sitemap.ts`.
- [ ] **Company details for Google** (address, phone, opening hours) in the format it reads.

## Tidying up

- [ ] **Delete unused images:** the `public/images/band coverage/` folder (a copy of `brands/`), `Background+Border.png`, `Engine Spare Parts Catalog.png`, and the starter icons in `public/` (`file`, `globe`, `next`, `vercel`, `window`).
- [ ] **Sharper brand logos** for the moving row: at least 220px wide.
