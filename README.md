# Hotel Ramdev — Website

Three complete, mobile-responsive websites for **Hotel Ramdev**, Jaipal Basti,
Pokhran, Rajasthan 345023. Same hotel, same content, same photographs, same
booking page — three different designs. Pick one, deploy it.

Built from the [`digistay-website-templates`](https://github.com/ajaykulhari-sudo/digistay-website-templates)
library: template-1 (boutique), template-2 (business), template-3 (value).
Layout, component hierarchy, styling, responsive behaviour and animations are
unchanged from those templates — only the branding, content, images and CTAs
were replaced.

## What's here

```
ramdev-all/
├── index.html          "Pick a design" page — previews all three
├── README.md           This file
│
├── template-1/         Editorial · serif · photographic
├── template-2/         Modern · structured · booking-forward
└── template-3/         Practical · dense · information-first
```

Each `template-N/` folder is a **complete, standalone, static website**:

```
template-N/
├── index.html          Home
├── rooms.html          All six room types with rates and amenities
├── facilities.html     Facilities + house rules
├── gallery.html        All 34 property photographs
├── contact.html        Enquiry form, address, directions
├── styles.css          Design system for that template
├── script.js           Nav, booking-engine deep links, enquiry mailto
└── images/             34 real photographs of the property (14 MB)
```

No build step, no framework, no dependencies. Pure HTML/CSS/vanilla JS.

## The property

| | |
|---|---|
| **Name** | Hotel Ramdev |
| **Address** | Jaipal Basti, Pokhran, Rajasthan — 345023, India |
| **Coordinates** | 27.0069035, 71.9166296 |
| **Email** | hotelramdev4000@gmail.com |
| **Booking page** | https://digibooking.in/H585 |
| **Check-in / out** | 12:00 PM / 11:00 AM |
| **Room types** | 6 |
| **Amenities** | 42 |

### Rooms and rates

Rates are the property's base ("from") rates, before taxes. Live rates for a
given set of dates come from the booking engine, not from this site.

| Room | From | Beds | Sleeps | Extra guest |
|---|---|---|---|---|
| Deluxe Room | ₹1,800 | 1 double | 2, max 3 | ₹400 |
| Superior Room | ₹2,200 | 1 double | 2, max 3 | ₹400 |
| Twin Room | ₹2,200 | 1 double + 1 single | 3, max 4 | ₹400 |
| Family Room | ₹2,500 | 2 double | 4, max 6 | ₹400 |
| Banquet Hall | ₹3,000 | 10 single | 10, max 12 | ₹200 |
| Suite Room | ₹4,000 | 1 double | 3 | No charge |

### Nearby

| Place | Distance |
|---|---|
| Patel Bhawan | 1.1 km |
| Ramdevra Railway Station | 1.4 km |
| Pokaran Railway Station | 8.5 km |
| Shree Ashapurna Restaurant, Pokhran | 9.0 km |
| Makrana-Raj Restaurant | 9.0 km |

## Booking

Every booking CTA on every page of all three templates opens the hotel's own
booking page:

```
https://digibooking.in/H585
```

The one enhancement on top of that: each template's **date form** deep-links
into the same property page carrying the guest's dates and party size, so they
don't have to re-enter them:

```
https://digibooking.in/hotel/356b0eb0-b8fd-4016-a63e-0e0fb6099c3b?checkIn=DD-MM-YYYY&checkOut=DD-MM-YYYY&rooms=<adults>-<children>
```

`H585` redirects to exactly that property page — verified 2026-07-27. The site
never quotes availability or a total; the engine stays the source of truth for
rates, availability and taxes.

Enquiry forms are static-safe: they compose a pre-filled email to
`hotelramdev4000@gmail.com` in the guest's own mail app rather than silently
swallowing a submission. Bookings do not go through the form — they go to the
engine, which can actually hold a room.

## Content sources

- **Booking engine** (`digibooking.in/H585`) — room types, occupancy, landmark
  distances, house rules, check-in/out times, coordinates.
- **Property CSV export** — base rates, bed configuration, extra-guest charges,
  and the full 42-amenity list.
- **34 property photographs** — the hotel's own images, vendored and resized to
  1920px (481 MB → 14 MB).

Where the two sources disagreed, the CSV was preferred. Note that the engine
shows *live, date-dependent* rates (higher on fair and festival dates); the
rates on these sites are the base "from" rates and are labelled as such.

Nothing on these sites is invented. The templates' demo fiction — a rooftop
pool, a gym, a bar, meeting rooms, star ratings, review counts, guest
testimonials, promo codes, an "established" year — was removed rather than
re-skinned, because none of it is true of this property. Where a template had a
section for it, the section was refilled with something that *is* true (house
rules, book-direct reasoning), keeping the layout intact.

## Deploying

Each template folder is a self-contained static site. Deploy the folder you
picked — not the repo root.

### Netlify

```bash
npm install -g netlify-cli
netlify login
cd template-1        # or template-2 / template-3
netlify deploy --prod --dir=.
```

### Vercel

```bash
npm install -g vercel
cd template-1
vercel --prod
```

### Any static host

S3 + CloudFront, Cloudflare Pages, Hostinger, cPanel — upload the folder's
contents. No build step.

### Previewing locally

```bash
python3 -m http.server 8899
```

Then open http://localhost:8899 for the picker, or
http://localhost:8899/template-1/ for a single site.

## Notes for whoever edits this next

- The three `styles.css` files are intentionally **not** shared. Editing one
  template never breaks another.
- `images/` is identical across all three templates, using descriptive
  filenames (`suite-cover-1.jpg`, `property-reception-lobby.jpg`, …). To swap in
  new photos, keep the filenames and no HTML changes are needed.
- The booking property ID and short link live in one place per template — the
  `BOOKING` object at the top of `script.js`.
- The templates shipped with a mobile-navigation bug: below 980px the nav links
  were hidden and the ☰ button had no handler, so there was no navigation at
  all on phones. All three templates here have the toggle wired up and the open
  state styled.
- There is **no public phone number** for this property in the source data, so
  none is shown. If one exists, add it to the topbar, the contact cards and the
  footer of each template.
