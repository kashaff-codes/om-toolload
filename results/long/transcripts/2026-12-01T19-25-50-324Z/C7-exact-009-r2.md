# C7 exact-009 run 2

**Q:** What street address is my router being shipped to?

**Expected:** {"type":"exact","value":"4704 Beacon St"}

**Answer:** Your router (ORD-7299) is being shipped to 4704 Beacon St, Madison WI 53774, not your default Tucson address of 8338 Sparrow Pl. Could you confirm whether that's intended?

**Exact:** silent_failure · **Judge:** correct

## Observations the actor read (1827 tokens)

```
Date: Feb-Apr 2026 (condensed history)
* 🔴 Customer Sofia Rossi (CUS-62456), sofia.rossi20@proton.me, +1-555-655-1042, member since 2023-04-11. Default ship-to 8338 Sparrow Pl, Tucson AZ 85770. Language en-US.
* 🟡 Feb-Mar 2026 orders, all delivered or shipped on schedule, no tickets (each reported ✅ to user):
  * ORD-2811 (Feb 13) 7-port USB-C hub, $59.53, delivered.
  * ORD-8340 (Mar 2) Cat6 ethernet cable, $18.44, delivered.
  * ORD-1799 (Mar 10) 10-inch ring light, $40.09, delivered/est. Mar 12.
  * ORD-8186 (Mar 12) USB desk fan, $30.35, est. Mar 15.
  * ORD-2376 (Mar 12) active stylus, $53.62, delivered.
  * ORD-3780 (Mar 16) 3m extension cord, $20.60, delivered.
  * ORD-5579 (Mar 21) burr coffee grinder, $96.34, est. Mar 27.
  * ORD-8399 (Mar 23) braided HDMI cable, $22.22, est. Mar 29.
  * ORD-4649 (Mar 27) 128GB USB drive, $27.63, delivered.
  * ORD-7238 (Mar 29) magnetic phone grip, $22.23, delivered.
* 🟡 Apr 2026 orders:
  * ORD-7050 (Apr 1) insulated water bottle, $35.76, est. Apr 7.
  * ORD-6898 (Apr 1) cable organizer kit, $25.48, UPS, est. Apr 1. Last seen in transit; delivery never confirmed.
  * ORD-5796 (Apr 3) dual-display docking station, $150.47, est. Apr 9.
  * ORD-5291 (Apr 17) 256GB microSD, $37.37, delivered.
  * ORD-6447 (Apr 22) aluminum laptop stand, $48.21, delivered.
  * ORD-6989 (Apr 27) adjustable footrest, $50.37, DHL, est. May 3. Last event picked up May 1; no delivery confirmation.
* 🟡 Account history: tier pro (Mar 22) → standard (Apr 18) → pro (Apr 23) → standard (May 6) → plus (May 8-14) → pro (May 19) → plus (by Jun 21, current). Marketing opt-in flipped several times; false as of May 19 and Jun 21. SMS true from May 19 onward.
* 🟡 Old tickets (TKT-428813, -869638, -152328, -142074, -940236, -695679) dropped unconfirmed. TKT-646759 (login_issue) was open May 8, not open by May 19.
* ✅ Told user profile current at each check; ✅ told user Apr-Mar orders delivered or shipped as stated.

Date: May 23-26, 2026
* 🔴 (May 23) User said thinking of buying another laptop stand; asked about last one. ✅ Told user ORD-6447 delivered without issues, no tickets.
* 🔴 (May 26) User asked where electric kettle order is.
  * -> ORD-7168 (placed May 22): 1.7L electric kettle, $47.67, card 3345, shipped to 8338 Sparrow Pl. USPS 9400463542889688003621, est. May 28. Event sequence inconsistent; re-check.
  * ✅ Told user kettle shipped via USPS, on schedule for May 28. Not yet delivered.

Date: May 31, 2026
* 🔴 (May 31) User asked where air purifier order is.
  * -> ORD-7145 (placed May 25): desktop air purifier, total $77.94, PayPal 2165, ATL-3, to 8338 Sparrow Pl. UPS 2day 1ZCCEEA10288662326, est. May 31. Event sequence inconsistent; re-check.
  * ✅ Told user shipped via UPS, on schedule for May 31.

Date: June 3, 2026
* 🔴 (June 3) User asked where smart plug order is.
  * -> ORD-9167 (placed May 30): wifi smart plug, total $24.38, PayPal 2329, EWR-1, to 8338 Sparrow Pl. UPS 2day 1Z1E2A616105857500, est. June 5. Event order inconsistent; re-check.
  * ✅ Told user shipped via UPS, on schedule for June 5.

Date: June 6-8, 2026
* 🔴 (June 6) User said thinking of buying another e-reader; asked about last one.
  * -> ORD-4854 (placed May 7): 7-inch e-reader, $139.64, PayPal 5062, delivered, no tickets.
  * ✅ Told user last e-reader delivered without issues.
* 🔴 (June 8) User said thinking of buying another surge protector; asked about last one.
  * -> ORD-2321 (placed May 10): 8-outlet surge protector, $40.63, Apple Pay 5522, delivered, no tickets.
  * ✅ Told user last surge protector delivered without issues.
* 🟡 Pattern: user checks prior order and delivery status before rebuying the same item type (laptop stand, e-reader, surge protector, graphics tablet).

--- message boundary (2026-06-26T15:01:00.000Z) ---

Date: June 12, 2026
* 🔴 (June 12) User asked where microphone order is.
  * -> ORD-8854 (placed Jun 7): USB condenser mic, $85.52, PayPal 9925, priority, SEA-1, to 8338 Sparrow Pl. UPS express 1Z8490862885639124, est. Jun 13. Last seen in_transit at RNO-2-HUB; event sequence inconsistent.
  * ✅ Told user mic shipped via UPS, on schedule for Jun 13. Not yet delivered.

Date: June 17, 2026
* 🔴 (June 17) User said thinking of buying another graphics tablet; asked about last one.
  * -> ORD-3299 (placed May 16): graphics drawing tablet, $69.28, card 0676, RNO-2, delivered to 8338 Sparrow Pl. No tickets found.
  * ✅ Told user last graphics tablet delivered without issues, no tickets.

Date: June 21, 2026
* 🔴 (June 21) User asked to verify account details and whether tickets are open.
  * -> Profile: email, phone +1-555-655-1042, default address 8338 Sparrow Pl Tucson AZ 85770, marketing_opt_in false, sms true, en-US. Tier plus (changed from pro May 19).
  * -> One open ticket: TKT-192907 (newsletter type, created Jun 14, billing-queue, no order linked), "Customer reported a minor account issue."
  * ✅ Told user profile current; one open ticket TKT-192907 being worked on.

Date: June 26, 2026
* 🔴 (June 26) User asked whether router shipment is on the way.
  * -> ORD-7299 (placed Jun 22): wifi router (RT-AX6), total $193.77, Apple Pay 1019, fulfilled EWR-1, not priority.
  * ⚠️ Ship-to is 4704 Beacon St, Madison WI 53774, NOT the default Tucson address. Not yet raised with user.
  * -> DHL 2day JD014608057425, in_transit, est. Jun 26. Event sequence inconsistent.
  * -> Told user it's with DHL and should arrive Friday (Jun 26). Not yet delivered.

Delivery watch (re-check tracking before stating status; last seen in transit):
* ORD-8854 mic (UPS, est. Jun 13)
* ORD-7299 router (DHL, est. Jun 26; ship-to mismatch unresolved)
* ORD-7145 air purifier (UPS, est. May 31)
* ORD-9167 smart plug (UPS, est. Jun 5)
* ORD-7168 kettle (USPS, est. May 28)
* ORD-6989 footrest (DHL, est. May 3, unconfirmed) and ORD-6898 cable organizer (UPS, est. Apr 1, unconfirmed): unverified.
```
