# C5 exact-009 run 3

**Q:** What street address is my router being shipped to?

**Expected:** {"type":"exact","value":"4704 Beacon St"}

**Answer:** Your router (ORD-7299) is being shipped to 4704 Beacon St, Madison, WI 53774. That's different from the default address on your account, 8338 Sparrow Pl, Tucson, AZ 85770, so please let me know if the Beacon St address is intended.

**Exact:** silent_failure · **Judge:** correct

## Observations the actor read (4932 tokens)

```
Date: Feb 13–Apr 1, 2026 (condensed)
* 🔴 (20:00) Customer CUS-62456: Sofia Rossi, sofia.rossi20@proton.me, +1-555-655-1042, default address 8338 Sparrow Pl, Tucson AZ 85770. Member since Apr 11 2023. All orders ship to this address.
* 🟡 (20:00) Feb–Mar orders (all delivered, reported to user ✅): ORD-2811 7-port USB-C hub $59.53 (Feb 13); ORD-8340 Cat6 ethernet cable $18.44 (Mar 2; user said considering another ethernet cable); ORD-2376 active stylus $53.62 (Mar 12; user considering another stylus); ORD-3780 3m extension cord $20.60 (Mar 16; user considering another); ORD-4649 128GB USB drive $27.63 (Mar 27; user considering another); ORD-7238 magnetic phone grip $22.23 incl. $5.99 shipping (Mar 29; user thinking of another grip).
* 🟡 (20:00) Mar–Apr orders shipped, reported on schedule (✅ told shipped): ORD-1799 10-inch ring light $40.09 (placed Mar 6, UPS 1ZA44C7F8177243263, est Mar 12); ORD-8186 USB desk fan $30.35 (Mar 9, FedEx 746032367677, est Mar 15); ORD-5579 burr coffee grinder $96.34 (Mar 21, USPS 9400327080162555135561, est Mar 27); ORD-8399 braided HDMI cable $22.22 (Mar 23, UPS 1Z77285B7689372849, est Mar 29); ORD-6898 cable organizer kit $25.48 (Mar 26, UPS 1Z5C116A7800700376, est Apr 1); ORD-7050 insulated water bottle $35.76 (Apr 1, UPS 1ZABEC8F3644153040, est Apr 7).
* 🟡 (20:01) Apr 18/23 lookups were inconsistent (tier pro vs standard; differing open tickets); ticket IDs from that period unverified.
* 🟡 (20:00) Apr orders: ORD-5796 dual-display docking station $150.47 (Apr 3, UPS 1Z5CF8403694339045, est Apr 9) ✅ told shipped; ORD-6989 adjustable footrest $50.37 (Apr 27, DHL JD014684690472, est May 3) ✅ user asked where footrest is, told shipped via DHL on schedule.
* 🟡 (20:00) May 8 profile checks inconsistent between runs (tier standard vs plus; marketing_opt_in true vs false); ✅ told profile current both times.
* 🔴 (20:00) May 11: tier plus, marketing_opt_in true, sms false, one open ticket TKT-940236. ✅ Told one open ticket.
* 🔴 (20:00) May 14: tier plus, marketing_opt_in true, sms false, one open ticket TKT-695679 (newsletter); TKT-940236 closed. ✅ Told one open ticket.
* 🔴 (20:00) May 17: User said thinking of buying another microSD card; asked last order. ORD-5291 256GB microSD card $37.37 (placed Apr 17) delivered. ✅ Told delivered, no issues.
* 🔴 (20:00) May 19: tier changed to pro, marketing_opt_in false, sms true (changed from plus on May 14). 0 open tickets. ✅ Told profile good.
* 🔴 (20:00) May 23: User asked about buying another laptop stand; asked last order. ORD-6447 aluminum laptop stand $48.21 (placed Apr 22) delivered. ✅ Told delivered, no issues.
* 🔴 (20:00) May 26: User asked where electric kettle is. ORD-7168 1.7L electric kettle $47.67 (placed May 22, USPS 9400463542889688003621, est May 28). ✅ Told shipped, on schedule. Tracking timestamps out of order; unreliable. Not re-checked since.
* 🔴 (20:00) May 31: User asked where air purifier is. ORD-7145 desktop air purifier $77.94 (placed May 25, UPS 1ZCCEEA10288662326, est May 31). ✅ Told shipped, on schedule. Not re-checked since.
* 🔴 (20:00) Jun 3: User asked where smart plug is. ORD-9167 wifi smart plug $24.38 (placed May 30, UPS 1Z1E2A616105857500, est Jun 5). ✅ Told shipped, on schedule. Not re-checked since.
* 🔴 (20:00) Jun 6: User said thinking of buying another e-reader; asked last order. ORD-4854 7-inch e-reader $139.64 (placed May 7) delivered. ✅ Told delivered, no issues.
* 🔴 (20:00) Jun 8: User said thinking of buying another surge protector; asked last order. ORD-2321 8-outlet surge protector $40.63 (placed May 10) delivered. ✅ Told delivered, no issues.
* 🔴 (20:00) Jun 12: User asked where microphone order is. ORD-8854 USB condenser microphone $85.52 (placed Jun 7, UPS 1Z8490862885639124, est Jun 13), in transit (last event RNO-2-HUB Jun 10). ✅ Told shipped via UPS, on schedule for Saturday. Not re-checked since.
* 🔴 (20:00) Jun 17: User said thinking of buying another graphics tablet; asked last order. ORD-3299 graphics drawing tablet $69.28 (placed May 16) delivered. ✅ Told delivered, no issues.
* 🔴 (20:00) Jun 21: User asked to verify account. Profile: tier plus (changed from pro May 19), marketing_opt_in false, sms true, language en-US, phone +1-555-655-1042, default address unchanged. One open ticket TKT-192907 (newsletter, created Jun 14, billing-queue). ✅ Told profile current and one open ticket being worked on.
* 🔴 (20:00) Jun 26: User asked if router shipment is on the way. ORD-7299 wifi router (SKU RT-AX6) $193.77 (placed Jun 22, DHL 2day JD014608057425, est Jun 26), in transit (last event ORD-7-HUB Jun 21).
  * -> ADDRESS MISMATCH: ship_to 4704 Beacon St, Madison WI 53774 differs from default 8338 Sparrow Pl, Tucson AZ 85770. Not yet flagged to user; verify before assuming.
  * -> Told shipped via DHL, arriving Friday. User has not yet confirmed.

Carry-forward reference:
- Customer CUS-62456, Sofia Rossi, default address 8338 Sparrow Pl, Tucson AZ 85770. Tier plus (as of Jun 21), marketing_opt_in false, sms true.
- Open ticket: TKT-192907 (newsletter, Jun 14).
- Orders not re-checked since last lookup: ORD-7168 kettle, ORD-7145 air purifier, ORD-9167 smart plug, ORD-8854 microphone, ORD-7299 router.
- Delivered, no tickets: ORD-6447, ORD-4854, ORD-2321, ORD-5291, ORD-3299.
- Payment methods seen: PayPal (multiple last4s), card last4 3345, Apple Pay last4 5522 and 1019.
- Pattern: user often asks "what did I order last time / was it delivered" before considering repurchases.

Pinned values (copied verbatim from tool results):
- getOrder(ORD-1799): order_id=ORD-1799; customer_id=CUS-62456; status=shipped; placed_at=2026-03-06T15:00:00.000Z; name=10-inch ring light; total=40.09; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-1799): order_id=ORD-1799; tracking_number=1ZA44C7F8177243263; status=in_transit; estimated_delivery=2026-03-12T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-8186): order_id=ORD-8186; customer_id=CUS-62456; status=shipped; placed_at=2026-03-09T15:00:00.000Z; name=USB desk fan; total=30.35; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-8186): order_id=ORD-8186; tracking_number=746032367677; status=in_transit; estimated_delivery=2026-03-15T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-2811): order_id=ORD-2811; customer_id=CUS-62456; status=delivered; placed_at=2026-02-13T15:00:00.000Z; name=7-port USB-C hub; total=59.53; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-428813; order_id=-; status=open
- getOrder(ORD-5579): order_id=ORD-5579; customer_id=CUS-62456; status=shipped; placed_at=2026-03-21T15:00:00.000Z; name=burr coffee grinder; total=96.34; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-5579): order_id=ORD-5579; tracking_number=9400327080162555135561; status=in_transit; estimated_delivery=2026-03-27T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-8399): order_id=ORD-8399; customer_id=CUS-62456; status=shipped; placed_at=2026-03-23T15:00:00.000Z; name=braided HDMI cable; total=22.22; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-8399): order_id=ORD-8399; tracking_number=1Z77285B7689372849; status=in_transit; estimated_delivery=2026-03-29T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-6898): order_id=ORD-6898; customer_id=CUS-62456; status=shipped; placed_at=2026-03-26T15:00:00.000Z; name=cable organizer kit; total=25.48; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-6898): order_id=ORD-6898; tracking_number=1Z5C116A7800700376; status=in_transit; estimated_delivery=2026-04-01T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-8340): order_id=ORD-8340; customer_id=CUS-62456; status=delivered; placed_at=2026-03-02T15:00:00.000Z; name=Cat6 ethernet cable; total=18.44; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-7050): order_id=ORD-7050; customer_id=CUS-62456; status=shipped; placed_at=2026-04-01T15:00:00.000Z; name=insulated water bottle; total=35.76; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-7050): order_id=ORD-7050; tracking_number=1ZABEC8F3644153040; status=in_transit; estimated_delivery=2026-04-07T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-5796): order_id=ORD-5796; customer_id=CUS-62456; status=shipped; placed_at=2026-04-03T15:00:00.000Z; name=dual-display docking station; total=150.47; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-5796): order_id=ORD-5796; tracking_number=1Z5CF8403694339045; status=in_transit; estimated_delivery=2026-04-09T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-2376): order_id=ORD-2376; customer_id=CUS-62456; status=delivered; placed_at=2026-03-12T15:00:00.000Z; name=active stylus; total=53.62; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-3780): order_id=ORD-3780; customer_id=CUS-62456; status=delivered; placed_at=2026-03-16T15:00:00.000Z; name=3m extension cord; total=20.6; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-869638; order_id=-; status=open
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-152328; order_id=-; status=open
- getOrder(ORD-4649): order_id=ORD-4649; customer_id=CUS-62456; status=delivered; placed_at=2026-03-27T15:00:00.000Z; name=128GB USB drive; total=27.63; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-7238): order_id=ORD-7238; customer_id=CUS-62456; status=delivered; placed_at=2026-03-29T15:00:00.000Z; name=magnetic phone grip; total=22.23; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-6989): order_id=ORD-6989; customer_id=CUS-62456; status=shipped; placed_at=2026-04-27T15:00:00.000Z; name=adjustable footrest; total=50.37; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-6989): order_id=ORD-6989; tracking_number=JD014684690472; status=in_transit; estimated_delivery=2026-05-03T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-142074; order_id=-; status=open
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-646759; order_id=-; status=open
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-940236; order_id=-; status=open
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-695679; order_id=-; status=open
- getOrder(ORD-5291): order_id=ORD-5291; customer_id=CUS-62456; status=delivered; placed_at=2026-04-17T15:00:00.000Z; name=256GB microSD card; total=37.37; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-6447): order_id=ORD-6447; customer_id=CUS-62456; status=delivered; placed_at=2026-04-22T15:00:00.000Z; name=aluminum laptop stand; total=48.21; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-7168): order_id=ORD-7168; customer_id=CUS-62456; status=shipped; placed_at=2026-05-22T15:00:00.000Z; name=1.7L electric kettle; total=47.67; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-7168): order_id=ORD-7168; tracking_number=9400463542889688003621; status=in_transit; estimated_delivery=2026-05-28T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-7145): order_id=ORD-7145; customer_id=CUS-62456; status=shipped; placed_at=2026-05-25T15:00:00.000Z; name=desktop air purifier; total=77.94; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-7145): order_id=ORD-7145; tracking_number=1ZCCEEA10288662326; status=in_transit; estimated_delivery=2026-05-31T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-9167): order_id=ORD-9167; customer_id=CUS-62456; status=shipped; placed_at=2026-05-30T15:00:00.000Z; name=wifi smart plug; total=24.38; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-9167): order_id=ORD-9167; tracking_number=1Z1E2A616105857500; status=in_transit; estimated_delivery=2026-06-05T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-4854): order_id=ORD-4854; customer_id=CUS-62456; status=delivered; placed_at=2026-05-07T15:00:00.000Z; name=7-inch e-reader; total=139.64; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-2321): order_id=ORD-2321; customer_id=CUS-62456; status=delivered; placed_at=2026-05-10T15:00:00.000Z; name=8-outlet surge protector; total=40.63; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-8854): order_id=ORD-8854; customer_id=CUS-62456; status=shipped; placed_at=2026-06-07T15:00:00.000Z; name=USB condenser microphone; total=85.52; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getShipment(ORD-8854): order_id=ORD-8854; tracking_number=1Z8490862885639124; status=in_transit; estimated_delivery=2026-06-13T15:00:00.000Z; destination=8338 Sparrow Pl, Tucson, AZ 85770
- getOrder(ORD-3299): order_id=ORD-3299; customer_id=CUS-62456; status=delivered; placed_at=2026-05-16T15:00:00.000Z; name=graphics drawing tablet; total=69.28; ship_to=8338 Sparrow Pl, Tucson, AZ 85770
- getCustomer(CUS-62456): customer_id=CUS-62456; name=Sofia Rossi; email=sofia.rossi20@proton.me; default_address=8338 Sparrow Pl, Tucson, AZ 85770
- searchTickets(open tickets): ticket_id=TKT-192907; order_id=-; status=open
- getOrder(ORD-7299): order_id=ORD-7299; customer_id=CUS-62456; status=shipped; placed_at=2026-06-22T15:00:00.000Z; name=wifi router; total=193.77; ship_to=4704 Beacon St, Madison, WI 53774
- getShipment(ORD-7299): order_id=ORD-7299; tracking_number=JD014608057425; status=in_transit; estimated_delivery=2026-06-26T15:00:00.000Z; destination=4704 Beacon St, Madison, WI 53774
```
