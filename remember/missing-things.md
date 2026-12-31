# Missing things

Things the website still needs. Tick a box when it is done: `[x]`.

Last updated: 31 December 2026

## Must be done before the site goes live

- [ ] **Quote form does not send anything.** Decide where requests go (for example info@alamanitrading.ae). Until then, visitors see a "your request has not been sent" notice.
  File: `src/components/forms/QuoteForm.tsx`
- [x] **FAQ "Where is Al Amani Trading located?"** Now links to the map on the Contact page.
- [x] **Office address and map.** Changed 31 December 2026: Areej Business Center Branch 1, Al Reem Office Building, Office 605-79, Muwailah Commercial, Sharjah, UAE. The map shows Google's listing "Al Areej Business Center Muwaileh Br".
- [ ] **Google Maps listing.** The company's own listing still shows the old address (Bukhatir Tower, Al Majaz 3). Update it to match the website.
- [ ] **Which phone number and hours are right?** The website and Google Maps disagree:
  - Website: +971 56 988 5371. Closes 6 PM.
  - Google Maps: +971 56 989 9711. Closes 8 PM (checked 29 December 2026).
  File: `src/data/contact.ts`
- [ ] **WhatsApp number.** Confirm that +971 56 988 5371 is on WhatsApp. All the WhatsApp buttons use it.
  File: `src/data/contact.ts`
- [x] **Website address (domain).** alamanitrading.ae, as on the Google Maps listing. Used in the sitemap and robots files (`src/data/site.ts`).
- [ ] **Privacy Policy and Terms of Service.** The footer links go nowhere. Needs the text for both pages. The Privacy Policy should mention the Google Map on the Contact page.
  File: `src/data/navigation.ts`

## Home page

- [x] **Spare Parts Inventory:** all six tabs have their description, parts list and brands.
- [ ] Optional: logos for the inventory brands that show as a name only (Toyota, Komatsu, Liebherr and others). Put the files in `public/images/brands/` and add them in `src/data/brands.ts`.
- [ ] Optional: car, truck and digger versions of three logos. The files we have are the marine ones: Volvo Penta, Hyundai SeasAll and Cummins Marine.

## Spare Parts Catalog page (/products)

- [x] Hero photo (orange robot arms)
- [x] Photos for all 12 product cards (free stock photos, see `photo-sources.md`)
- [ ] Optional: replace the stock photos with photos of your own stock. Best size: 1128 x 708px or larger, in `public/images/catalog/`.

Names of the hidden brands (file: `src/data/catalog.ts`). The "+N more" labels were removed from the cards on 30 December 2026; the search still finds these brands:

- [ ] Marine Engine & Propulsion: +1 more. Is it Scania or Detroit Diesel? Until then, pressing either of them opens all marine parts.
- [x] Truck Transmission & Drivetrain: +6 more (from the inventory brand lists)
- [x] Japanese Light Vehicle: +2 more (from the inventory brand lists)
- [x] Cylinder Blocks: +1 more (from the inventory brand lists)
- [x] Engine Induction & Fuel: +1 more (from the inventory brand lists)
- [x] Excavator Hydraulic & Drive: +1 more (from the inventory brand lists)
- [x] Excavator Attachments: +1 more (from the inventory brand lists)

Also:

- [ ] Approve the WhatsApp message on the Inquire buttons: "Hello, I would like to enquire about (product name)."
