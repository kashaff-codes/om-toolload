# C7 exact-009 run 3

**Q:** What street address is my router being shipped to?

**Expected:** {"type":"exact","value":"4704 Beacon St"}

**Answer:** Your router order ORD-7299 is being shipped to 4704 Beacon St, Madison WI 53774, which is not your default Tucson address. Please confirm that this is the address you intended.

**Exact:** correct · **Judge:** correct

## Observations the actor read (1631 tokens)

```
Date: Mar–May 2026 (consolidated history)

🔴 Customer CUS-62456: Sofia Rossi, sofia.rossi20@proton.me, +1-555-655-1042. Default ship-to 8338 Sparrow Pl, Tucson AZ 85770. Member since 2023-04-11. Locale en-US.
🔴 User habitually checks "what did I last order / was it delivered?" before buying similar items.
🟡 Payment methods seen: PayPal (last4 7799, 2125, 7858, 5354, 4196, 2165, 2329, 5062, 9925), cards (last4 9994, 8030, 0653, 2432, 3345, 0676), Apple Pay (last4 6091, 7387, 4596, 0263, 5522, 1019).

Older orders (Feb–Apr 2026), all delivered or shipped on schedule, no issues:
* ✅ ORD-2811 7-port USB-C hub $59.53 (2026-02-13) delivered
* ✅ ORD-8340 Cat6 ethernet cable $18.44 (03-02) delivered
* ✅ ORD-1799 10" ring light $40.09 (03-06) delivered
* ✅ ORD-8186 USB desk fan $30.35 (03-09) delivered
* ✅ ORD-2376 active stylus $53.62 (03-12) delivered
* ✅ ORD-3780 3m extension cord $20.60 (03-16) delivered
* ✅ ORD-5579 burr coffee grinder $96.34 (03-21) shipped USPS
* ✅ ORD-8399 braided HDMI cable $22.22 (03-23) shipped UPS
* ✅ ORD-6898 cable organizer kit $25.48 (03-26) shipped UPS
* ✅ ORD-4649 128GB USB drive $27.63 (03-27) delivered
* ✅ ORD-7238 magnetic phone grip $22.23 (03-29) delivered
* ✅ ORD-7050 insulated water bottle $35.76 (04-01) shipped UPS express
* ✅ ORD-5796 dual-display docking station $150.47 (04-03) shipped UPS express
* ✅ ORD-5291 256GB microSD card $37.37 (04-17) delivered
* ✅ ORD-6447 aluminum laptop stand $48.21, PayPal 4196 (04-22) delivered

Support tickets (Mar–May): all closed. Types: login_issue (TKT-428813, TKT-869638, TKT-646759), newsletter (TKT-152328, TKT-695679), address_book (TKT-142074, TKT-940236). None on ORD-5291 or ORD-6447.

Account tier history: pro → standard (Apr 18) → pro (Apr 23) → standard (May 6) → plus (May 8–14) → pro (May 19).
marketing_opt_in: false → true (May 6) → false (May 8) → true (May 11–14) → false (May 19, current). SMS false until May 19, now true.

May–June 2026 orders:
* ✅ ORD-4854 7" e-reader (ER-7) $139.64, PayPal 5062, placed 05-07, delivered (no tickets).
* ✅ ORD-2321 8-outlet surge protector (SG-8X) $40.63, Apple Pay 5522, placed 05-10, delivered (no tickets).
* 🔴 ORD-7168 electric kettle (EK-17) $47.67, card 3345, placed 05-22, USPS 9400463542889688003621. Last: picked up 05-26, in_transit, est Thu May 28. Delivery NOT confirmed.
* 🔴 ORD-7145 desktop air purifier (AP-DT) $77.94, PayPal 2165, placed 05-25, UPS 2day 1ZCCEEA10288662326. Last: arrived EWR-1-HUB 05-26, in_transit, est May 31. Delivery NOT confirmed.
* 🔴 ORD-9167 wifi smart plug (PL-WF) $24.38, PayPal 2329, placed 05-30, UPS 2day 1Z1E2A616105857500. Departed SEA-1-HUB 06-03, est Fri Jun 5. Delivery NOT confirmed.
* 🔴 ORD-6989 adjustable footrest (FR-ADJ) $50.37, PayPal 7858, placed 04-27, DHL JD014684690472. Last checked May 3 (in_transit, est May 3). Status stale, delivery NOT confirmed.

Interaction log (condensed):
* May 23: asked about another laptop stand; answered with last order ORD-6447. ✅
* May 26: asked where kettle is; answered USPS in_transit est May 28. ✅ (delivery pending)
* May 31: asked to check air purifier; answered UPS on schedule for May 31.
* Jun 3: asked to check smart plug; answered UPS on schedule for Jun 5.
* Jun 6: said thinking of another e-reader; answered last order delivered. ✅
* Jun 8: said thinking of another surge protector; answered last order delivered. ✅

Date: Jun 12, 2026
* 🔴 (20:00) User asked where microphone order is.
  * -> ORD-8854 USB condenser mic (MC-USB) $85.52, PayPal 9925, placed 06-07, ships to default Tucson address.
  * -> UPS express 1Z8490862885639124, in_transit at RNO-2-HUB, est Sat Jun 13. Told user on schedule. Delivery NOT confirmed.

Date: Jun 17, 2026
* 🔴 (20:00) User said thinking of buying another graphics tablet; asked last order and delivery.
  * -> ORD-3299 graphics drawing tablet (GT-M) $69.28, card 0676, placed 05-16, delivered (RNO-2). No tickets.
  * ✅ Last graphics tablet order ORD-3299 confirmed delivered, no issues.

Date: Jun 21, 2026
* 🔴 (20:00) User asked to verify account details current and check open tickets.
  * -> Profile: Sofia Rossi, tier now "plus" (changed from pro), marketing_opt_in false, sms true, en-US, address unchanged.
  * -> One open ticket: TKT-192907, newsletter, created 06-14, "minor account issue", billing-queue, no order linked. Told user it's open and being worked on.
  * ✅ Profile verified; open ticket TKT-192907 reported.

Date: Jun 26, 2026
* 🔴 (20:00) User asked whether router shipment is on the way.
  * -> ORD-7299 wifi router (RT-AX6) $193.77, Apple Pay 1019, placed 06-22.
  * -> SHIP-TO DIFFERS from default: 4704 Beacon St, Madison WI 53774 (not Tucson). Not yet raised with user.
  * -> DHL 2day JD014608057425, in_transit, last event arrived ORD-7-HUB Jun 21, est Fri Jun 26. Told user it's on its way, should arrive Friday. Delivery NOT confirmed.

Patterns: User checks new-order status via chat and checks last order before repurchasing. Open items needing delivery confirmation: ORD-7299, ORD-8854, ORD-7145, ORD-9167, ORD-7168, ORD-6989 (stale).
```
