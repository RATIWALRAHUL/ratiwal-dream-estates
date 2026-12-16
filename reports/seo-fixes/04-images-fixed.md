# 04. Images: investigation and fixes

Date: 2026-12-09.

## What Semrush reported

| Finding | URLs |
|---|---|
| Broken internal images (3) | `/properties/bhumija-green-block-a`, `/properties/happy-business-park`, `/properties/riyasat-heritage-extension` |
| Broken external image (1) | `/properties/happy-business-park` |
| External resource with HTTP 403 (2) | `/properties/bhumija-green-block-a`, `/properties/riyasat-heritage-extension` |

## What was found (every image URL on the three pages was requested)

Each page has 9 image URLs. **Eight of nine return 200 on all three pages. The failing one is the "masterplan and layout" image**, which comes from a different database field than the gallery.

| Page | Failing image | Response | Cause (confirmed) |
|---|---|---|---|
| Bhumija Green Block A | `https://cdn.prod.website-files.com/67b6bb51.../6a116960ab1112b07709b114_layout.jpg` | **403** direct, **502** through `/_next/image` | Hosted on the developer's Webflow CDN, which blocks other sites. **Not a crawler limitation: it fails for every visitor.** Stored in `masterplan.imageUrl` and `masterplan.fileUrl` in MongoDB. |
| Riyasat Heritage Extension | `https://cdn.prod.website-files.com/67b6bb51.../6a116a8dab1112b0770a09e0_layout.jpg` | **403** / **502** | Same |
| Happy Business Park | `https://ik.imagekit.io/ratiwaldreamestate/.../happy-business-park-layout.webp` | **400**, header `ik-error: ELIMIT - Exceeds image resolution limit of 25.0 MP` | The file is 7680 x 4320 pixels (33 MP); ImageKit refuses files over 25 MP. This is also the "broken external image". |

The 403s are therefore **real site problems**, not an anti-bot artefact. I did not try to bypass the Webflow restriction.

The gallery already uses local files for the same layouts (`/images/properties/bhumija-green-block-a-layout.webp` and `riyasat-heritage-extension-layout.jpg`), so the sanctioned layouts exist on the site; only the `masterplan` block points at the blocked copies.

## Two data problems found while checking (need the owner)

1. **Happy Business Park has no usable layout file.** `public/images/properties/happy-business-park-layout.webp` (7680 x 4320) is **not a layout map**: it is a 3D render of a stone-pillared entrance gate, identical to `happy-business-park-hero.webp`. The gallery entry with alt text "Approved ADA Commercial Master Layout Plan" shows that gate image, so its alt text is wrong. Per the brief I did **not** use another image as a stand-in. The owner must supply the real layout (under 25 MP).
2. **Bhumija Green layout vs page facts.** The layout map file is headed "BHUMIJA GREEN, Village Nindar, Teh. Rampura Dabri, RERA RAJ/P/2025/4536", while the property page says Sikar Road and `RAJ/P/2025/4362`. Third-party portals show a "Bhumija Greens" project in Nindar under 4536 and "Bhumija Green Block A" under 4362. Confirm with the owner which registration belongs to Block A before this layout is shown as its layout.

## Fixes applied (code)

| File | Change |
|---|---|
| `src/components/property/detail/PropertyMasterplan.tsx` | A blocked or missing layout image no longer renders as a broken image: the component checks for a failed load both through `onError` and on mount (the image is in the server HTML, so the error can happen before React attaches the handler) and shows "The layout image is not available online right now. Ask us for the sanctioned layout plan." If the file link points to the same blocked URL it is hidden. The button label follows the real file type ("View full layout" for an image; it said "Download PDF" for image files before). `download` is set only for same-origin files; other links use `target="_blank" rel="noopener noreferrer"`. The fullscreen modal image has `sizes`. |
| `scripts/fix-masterplan-urls.ts` (new, dry run by default) | Points the two Webflow masterplans to the existing local layout files. Happy Business Park is deliberately excluded (see above). **Dry run only: no database write was made.** |

## Not done, and why

- **Database not changed.** The fix for Bhumija and Riyasat Heritage is `npx tsx --env-file=.env.local --conditions=react-server scripts/fix-masterplan-urls.ts --apply` (command in report 13). It edits two records in the live database named in `.env.local`, which would change the live site immediately, so it needs your authorisation. For Bhumija, first confirm the RERA question above.
- **No image was deleted, uploaded or substituted.**
- **Happy Business Park** stays an external blocker until a real layout file is supplied.

## Other image checks (Observed, local production build, 12 pages x 5 widths)

- No broken images other than the three layout URLs above (after the fix the component hides them).
- No horizontal overflow at 360, 390, 768, 1024 or 1440 px.
- Images have sizes and dimensions through `next/image`; layout shift measured 0 earlier.
- Sitemap image entries: three project pages still list local `/images/properties/...` paths instead of ImageKit (project rule); moving them needs the original assets.

## Homepage hero slide 1 (owner request)

Slide 1 now shows the Happy Business Park entrance gate image. Source `public/images/properties/happy-business-park-hero.webp` (7680 x 4320, 33 MP) was resized to 2560 x 1440 WebP, quality 82: **361 KB**, against 813 KB for the previous slide-1 JPEG. New file: `public/images/hero/hero-happy-business-park-gate.webp`. In `src/components/home/HeroSlider.tsx` slide 1 got the new image, an accurate alt text ("Architectural render of the stone-pillared entrance gate at Happy Business Park, Gagwana, Ajmer"), the tab title "Business Park Entrance" and the location "Happy Business Park, Gagwana, Ajmer". The old file stays (the dashboard map still uses it). It is a 3D render; CLAUDE.md allows approved site engineering renders, and this one is the project's own hero image. Verified in a browser: the active first slide loads the new file.
