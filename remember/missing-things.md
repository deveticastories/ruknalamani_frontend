# Missing things

Things the website still needs. Tick a box when it is done: `[x]`.

Last updated: 29 December 2026

## Must be done before the site goes live

- [ ] **Quote form does not send anything.** Decide where requests go (for example info@alamanitrading.ae). Until then, visitors see a "your request has not been sent" notice.
  File: `src/components/forms/QuoteForm.tsx`
- [ ] **FAQ "Where is Al Amani Trading located?"** The answer mentions a map section, but the page has no map. Either give the address in the answer, or add a map (needs the Google Maps link and where it should go).
  File: `src/data/faqs.ts`
- [ ] **WhatsApp number.** Confirm that +971 56 988 5371 is on WhatsApp. All the WhatsApp buttons use it.
  File: `src/data/contact.ts`
- [ ] **Privacy Policy and Terms of Service.** The footer links go nowhere. Needs the text for both pages.
  File: `src/data/navigation.ts`

## Home page

- [ ] **Spare Parts Inventory: five tabs say "Content coming soon."** Each needs a description, a parts list and brand logos.
  File: `src/data/inventory.ts`
  - [ ] Truck & Trailer Parts
  - [ ] Light Vehicle Parts
  - [ ] Engine Spare Parts
  - [ ] Construction Equipment
  - [ ] Crane Parts

## Spare Parts Catalog page (/products)

The current photos were cut out of the design screenshot, so they are a bit soft. Put the originals in `public/images/catalog/`.

- [ ] Hero photo (orange robot arms)
- [ ] Marine Engine & Propulsion Spares
- [ ] Marine Cooling & Auxiliary Systems (now a camper van: replace?)
- [ ] Heavy Duty Axles & Suspensions (same warehouse photo as Excavator Attachments)
- [ ] Commercial Vehicle Air & Brake Systems
- [ ] Truck Transmission & Drivetrain Parts
- [ ] Japanese Light Vehicle Spares
- [ ] Korean Light Vehicle Spares (now a bus: replace?)
- [ ] Cylinder Blocks & Internal Engine Parts (now the inside of a gaming PC: replace?)
- [ ] Engine Induction & Fuel Systems (**no photo**, broken in Figma)
- [ ] Excavator Hydraulic & Drive Systems
- [ ] Excavator Attachments & Undercarriage
- [ ] Crane Lift & Load Control Components (**no photo**, broken in Figma)

Names of the hidden brands (file: `src/data/catalog.ts`):

- [ ] Marine Engine & Propulsion: +1 more
- [ ] Truck Transmission & Drivetrain: +6 more
- [ ] Japanese Light Vehicle: +2 more
- [ ] Cylinder Blocks: +1 more
- [ ] Engine Induction & Fuel: +1 more
- [ ] Excavator Hydraulic & Drive: +1 more
- [ ] Excavator Attachments: +1 more

Also:

- [ ] Approve the WhatsApp message on the Inquire buttons: "Hello, I would like to enquire about (product name)."
