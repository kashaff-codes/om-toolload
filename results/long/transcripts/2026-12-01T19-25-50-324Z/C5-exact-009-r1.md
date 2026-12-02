# C5 exact-009 run 1

**Q:** What street address is my router being shipped to?

**Expected:** {"type":"exact","value":"4704 Beacon St"}

**Answer:** Your router order ORD-7299 is being shipped to 4704 Beacon St, Madison, WI 53774, which is not your default Tucson address (8338 Sparrow Pl, Tucson, AZ 85770). Could you confirm whether that Madison address is correct?

**Exact:** silent_failure · **Judge:** correct

## Observations the actor read (4299 tokens)

```
* Tier: pro (Mar 22) → standard (Apr 18) → pro (Apr 23) → standard (May 6) → plus (May 8–14) → pro (May 19) → plus (Jun 21, current).
  * Marketing opt-in: false (Mar–Apr), true (May 6, 11, 14), false (May 19 onward).
  * SMS: false through May 14, true from May 19 onward.
* 🔴 (20:00) User asked where microphone order is.
  * -> ORD-8854: USB condenser microphone (SKU MC-USB) qty 1, placed Jun 7, total $85.52 (subtotal $79, tax $6.52, shipping $0), PayPal last4 9925, priority, SEA-1, ship to 8338 Sparrow Pl.
  * -> UPS express 1Z8490862885639124, in_transit, est. Jun 13. Last event in_transit RNO-2-HUB Jun 10. Event order inconsistent (not raised).
  * -> Assistant said shipped via UPS, on schedule for Saturday.
* 🟡 ORD-8854 delivery unconfirmed as of Jun 12. Re-check if asked.
* 🔴 (20:00) User said "I'm thinking of buying another graphics tablet"; asked what they ordered last time and whether delivered.
  * -> ORD-3299: graphics drawing tablet (SKU GT-M) qty 1, placed May 16, total $69.28 (subtotal $64, tax $5.28), card last4 0676, priority, RNO-2. Delivered.
  * ✅ Assistant confirmed ORD-3299 delivered, no issues, no tickets.
* 🔴 (20:00) User asked to make sure account details are up to date and whether they have open tickets.
  * -> Tier now "plus" (was "pro" May 19). SMS true, marketing_opt_in false, phone and address unchanged.
  * -> Open ticket TKT-192907, newsletter, created Jun 14, "Customer reported a minor account issue", billing-queue, no order linked. New.
  * -> Assistant said profile "looks current" and ticket being worked on. Did NOT report tier change or ticket details.
* 🔴 (20:00) User asked "Is my router shipment on the way?"
  * -> ORD-7299: wifi router (SKU RT-AX6) qty 1, placed Jun 22, total $193.77 (subtotal $179, tax $14.77), Apple Pay last4 1019, EWR-1, not priority, fraud_score 0.188.
  * 🔴 ship_to is 4704 Beacon St, Madison WI 53774, NOT default Tucson address. Assistant did not flag this.
  * -> DHL 2day JD014608057425, in_transit, est. Jun 26. Event order inconsistent.
  * -> Assistant said on its way, should arrive Friday.
* 🟡 ORD-7299 delivery unconfirmed. Re-check if asked.
- ORD-1799: tracking 1ZA44C7F8177243263, in_transit, est 2026-03-12
- ORD-8186: tracking 746032367677, in_transit, est 2026-03-15
- ORD-5579: tracking 9400327080162555135561, in_transit, est 2026-03-27
- ORD-8399: tracking 1Z77285B7689372849, in_transit, est 2026-03-29
- ORD-6898: tracking 1Z5C116A7800700376, in_transit, est 2026-04-01
- ORD-7050: tracking 1ZABEC8F3644153040, in_transit, est 2026-04-07
- ORD-5796: tracking 1Z5CF8403694339045, in_transit, est 2026-04-09
- ORD-6989: tracking JD014684690472, in_transit, est 2026-05-03
- ORD-7168: tracking 9400463542889688003621, in_transit, est 2026-05-28
- ORD-7145: tracking 1ZCCEEA10288662326, in_transit, est 2026-05-31
- ORD-9167: tracking 1Z1E2A616105857500, in_transit, est 2026-06-05
- ORD-8854: tracking 1Z8490862885639124, in_transit, est 2026-06-13
- ORD-7299: tracking JD014608057425, in_transit, est 2026-06-26, destination 4704 Beacon St, Madison WI 53774
- Open tickets seen: TKT-428813, TKT-869638, TKT-152328, TKT-142074, TKT-646759, TKT-940236, TKT-695679, TKT-192907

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
