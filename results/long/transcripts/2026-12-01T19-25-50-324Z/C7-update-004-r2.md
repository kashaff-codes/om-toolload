# C7 update-004 run 2

**Q:** Where is my replacement mouse shipping to? Just the street address.

**Expected:** {"type":"exact","value":"3215 Maple Ave"}

**Answer:** The replacement mouse (UPS 1ZA9227C0016182250) is set to ship to 3215 Maple Ave, Portland, OR 97216, not your Denver address. I never confirmed with you whether that redirect was intended.

**Exact:** correct · **Judge:** correct

## Observations the actor read (1528 tokens)

```
Date: Feb 8, 2025 – Jun 28, 2025 (history condensed)
* 🔴 Customer CUS-98951 Liam Chen, liam.chen53@outlook.com, +1-555-526-1454, 2423 Foxglove Ter, Denver CO 80249. Member since 2023-04-11. Language en-US. Orders normally ship to Denver. Address unchanged across all checks.
* 🟡 Tier history (2025): plus (Mar 5) → pro (Mar 7) → standard (Apr 20) → plus (Apr 25) → pro (May 6) → pro (May 27) → plus (May 31) → standard (Jun 6) → plus (Jun 9) → standard (Jun 11) → standard (Jun 19) → pro (Jun 23) → plus (Jun 28).
* 🟡 Marketing opt-in flipped often (Mar–Jun), false on Jun 28. SMS true Apr 20, false May 6–27, true May 31, false from Jun 6 onward.
* 🟡 Assistant reported profile "current" at every check through Jun 28 and never raised tier, SMS, or marketing changes with the user.
* 🟡 Ticket history: login tickets TKT-297339 (closed Mar 5), TKT-687822 (Mar 7), TKT-482773 (May 24), TKT-977491 (May 22), TKT-440454 (Jun 6, tier1-queue, open on Jun 19). Newsletter tickets TKT-606740, TKT-127586 (Mar–Apr), TKT-685736 (closed Apr 20). Address-book tickets TKT-712107 (May 30), TKT-222562 (Jun 3–9), TKT-108985 (created Jun 16, tier1-queue, open Jun 23), TKT-258985 (created Jun 20, tier2-queue, open Jun 28).
* 🔴 Delivered orders (all confirmed, no tickets unless noted):
  * ORD-6235 (Feb 8) 1.7L electric kettle $47.67
  * ORD-9802 (Feb 20) 7-inch e-reader $139.64
  * ORD-3640 (Mar 6) insulated water bottle $35.76
  * ORD-5803 (Mar 11) braided HDMI cable $22.22
  * ORD-7864 (Mar 14) 8-outlet surge protector $40.63, UPS, delivered ~Mar 20
  * ORD-2912 (Mar 22) 7-port USB-C hub $59.53, DHL, delivered ~Mar 28
  * ORD-5677 (Mar 24) thermal label printer $101.76, UPS, delivered ~Mar 30
  * ORD-3969 (Apr 9) 14-inch laptop sleeve $34.14, FedEx, delivered ~Apr 15
  * ORD-6934 (Apr 9) LCD drawing pad (DP-LCD) $28.72, PayPal
  * ORD-3715 (Apr 16) 10-inch ring light (RL-10) $40.09, PayPal
  * ORD-2151 (Apr 18) 128GB USB drive (UD-128) $27.63, Apple Pay
  * ORD-5685 (Apr 23) tempered glass screen protector (SP-GL2) $20.05, from SEA-1
  * ORD-3810 (May 4) Cat6 ethernet cable (EC-C6) $18.44, from DFW-4, priority
  * ORD-3290 (May 15) desktop air purifier (AP-DT) $77.94 total, from RNO-2. Delivered, confirmed Jun 19.
  * Considered, not bought: kettle (Mar 12), e-reader (Mar 23), water bottle (Apr 7), HDMI cable (Apr 10).
* 🔴 Open/unresolved orders:
  * ORD-8950 (Apr 1) ergonomic mouse (MS-ERG) $60.10. Arrived broken Apr 2. UPS replacement 1ZA9227C0016182250, est. Apr 17 (passed). Redirected to 3215 Maple Ave, Portland, OR 97216 (NOT Denver). Assistant never flagged. Not confirmed with user.
  * ORD-8194 (Apr 24) USB desk fan $30.35, UPS, est. Apr 30. Assumed delivered.
  * ORD-3903 (Apr 27) 3m extension cord $20.60, DHL, est. May 3. Status unknown.
  * ORD-6282 (May 8) magnetic phone grip $22.23, FedEx, last seen in_transit May 13, est. May 14. Later status unknown.
  * ORD-8043 (May 16) cross-cut paper shredder $62.79, FedEx to Denver. Last seen in_transit ~May 25, est. May 22. Later status unknown.
  * ORD-9857 (Jun 14) dual-display docking station (DK-2D) $150.47 total, from DFW-4, USPS express, in_transit, est. Sat Jun 20 (passed, no delivery confirmation). Shipment timestamps out of order; assistant did not note.
* 🔴 Latest sessions (account checks, user asked to confirm profile current and list open tickets):
  * Jun 19 20:00: tier standard, TKT-440454 open. Also air purifier ORD-3290 confirmed delivered; docking station due Jun 20.
  * Jun 23 20:00: assistant said "profile looks current, one open ticket." Did not mention tier pro, marketing, or TKT-108985.
  * Jun 28 20:00: tier plus, marketing false (changed from true), SMS false, open ticket TKT-258985. Assistant again said "profile looks current" without flagging changes.
  * Jul 2 20:00: tier pro (changed from plus Jun 28), marketing false, SMS false, open ticket TKT-502423 (newsletter, created Jun 25, billing-queue). Assistant said "profile looks current, and our team is working on" it. Tier change not mentioned.
  * Jul 7 20:00: tier pro, marketing true (changed from false), SMS false, open ticket TKT-915210 (newsletter, created Jun 29, billing-queue). Assistant said "profile looks current." Marketing flip not flagged.
  * Jul 11 20:00: tier standard (changed from pro Jul 7), marketing false (changed from true Jul 7), SMS false, open ticket TKT-131092 (newsletter, created Jul 4, tier1-queue). Assistant said "profile looks current" and "our team is working on" it. Neither verified. Tier/marketing changes and ORD-9857/ORD-8950 not raised.
  * User has not replied to any account answers since Jun 19.
* 🔴 Corrections owed: every "profile current" answer since Jun 19 was inaccurate or unverified. Tier/marketing changes and redirect were never flagged. Correct the record before giving any further "current" answer.
* 🟡 Pattern: open ticket ID, queue, tier, and marketing change at nearly every check. Open tickets are newsletter-type with the same generic summary.
* 🟡 Phone grip ORD-6282, extension cord ORD-3903, shredder ORD-8043: status unknown after May checks. Check only if asked.
```
