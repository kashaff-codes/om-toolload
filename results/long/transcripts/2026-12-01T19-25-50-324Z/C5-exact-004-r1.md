# C5 exact-004 run 1

**Q:** What street address is my monitor being shipped to?

**Expected:** {"type":"exact","value":"9441 Foxglove Ter"}

**Answer:** Your 27-inch monitor (ORD-7921) is being shipped to **9441 Foxglove Ter, Portland, OR 97254**, which is different from your default Boise address.

**Exact:** correct · **Judge:** correct

## Observations the actor read (5178 tokens)

```
* 🔴 Customer CUS-89758 Maya Patel; maya.patel76@gmail.com; default address 8372 Copper Mill Rd, Boise, ID 83792 (all orders ship here unless noted); member since 2023-04-11; en-US; phone +1-555-151-2191
* 🔴 Account tier/opt-in history: Mar 24 tier "standard", marketing true, sms false. Apr 26 tier "pro", marketing false, sms false. May 20 tier "plus", marketing false, sms false. May 26 tier "standard" (was plus), marketing true (was false), sms true (was false)
* ✅ Closed tickets: TKT-494587 (newsletter), TKT-316764, TKT-114770 (newsletter), TKT-769732 (address_book), TKT-913796 (newsletter)
* 🔴 Only open ticket: TKT-215571 (login_issue, tier1-queue, opened May 30, 2026, "Customer reported a minor account issue", no order)
* 🔴 Latest account state (Jun 2026 check): tier "standard", marketing false, sms false (supersedes May 26). Told profile current; tier/opt-in changes not mentioned on May 26.
* 🔴 User asked for profile and open-ticket check; told only open ticket is TKT-215571
* 🔴 User considering another docking station, HDMI cable, ring light; asked last orders; told each delivered, no issues (ORD-3351, ORD-5166, ORD-9185)
* 🔴 User thinking of buying another microSD card; asked last order. Told ORD-3246 delivered, no issues, no tickets.
* ORD-5240 magnetic whiteboard $44.96 (placed Feb 6)
* ORD-8582 desktop air purifier $77.94 (Feb 16)
* ORD-8600 14-inch laptop sleeve $34.14 (Mar 7)
* ORD-5573 USB desk fan $30.35 (Mar 11)
* ORD-7315 handheld label maker $41.71 (Mar 26)
* ORD-6676 256GB microSD $37.37 (Mar 30)
* ORD-8360 burr coffee grinder $96.34 (Apr 4)
* ORD-9520 insulated water bottle $35.76 (Apr 8)
* ORD-8803 magnetic phone grip $22.23 (Apr 10)
* ORD-1217 LCD drawing pad $28.72 (Apr 15)
* ORD-3351 dual-display docking station (SKU DK-2D) $150.47 (May 10, PayPal 2839, subtotal $139, tax $11.47, shipping $0, fulfillment SEA-1)
* ORD-5166 braided HDMI cable (SKU HC-2M) $22.22 (May 13, card 1215, priority)
* ORD-9185 10-inch ring light (SKU RL-10) $40.09 (May 15, PayPal 1447)
* ORD-3246 256GB microSD (SKU MC-256) $37.37 (Jun 1, PayPal 9593, fulfillment EWR-1)
* ORD-6638 cable organizer kit $25.48 — FedEx 975883995534, est. Mar 12
* ORD-9249 active stylus $53.62 — UPS 1ZF7D8B53484895726, est. Mar 14
* ORD-4507 aluminum laptop stand $48.21 — UPS 1ZFDE5314938877613, est. Mar 16
* ORD-8245 thermal label printer $101.76 — USPS 9400875218677664265776, est. Mar 31
* ORD-9924 tempered glass screen protector $20.05 — DHL JD014687991364, est. Apr 5
* ORD-9113 adjustable footrest $50.37 — DHL JD014613698904, est. Apr 17 (told on schedule)
* ORD-8567 cross-cut shredder $62.79 — DHL JD014640229731, est. Apr 19 (on schedule)
* ORD-8332 3m extension cord $20.60 — FedEx 2day 358433386199, est. Apr 22 (on schedule)
* ORD-6016 7-inch e-reader $139.64 (placed May 19) — UPS 1Z5075C59759776016, est. May 25
* ORD-7921 27-inch monitor $356.14 — DHL JD014653469064, est. May 31; ships to 9441 Foxglove Ter, Portland, OR 97254 (NOT default Boise)
* ORD-1804 128GB USB drive $27.63 — UPS 1ZE8C59B5745625974, est. Jun 2 (priority)
* 🔴 (Jun 13-16) ORD-7633 wifi smart plug (SKU PL-WF, placed Jun 13, PayPal 3383, total $24.38, fulfillment EWR-1) — UPS 2day 1Z1115698335818712, in_transit, est. Fri Jun 19, 2026. Unverified since Jun 16.
* 🔴 (Jun 15-20) ORD-5841 felt desk mat (SKU DM-90, placed Jun 15, PayPal 2616, total $37.38, weight 4.1 kg) — UPS ground 1Z860AF84337111324, in_transit, est. Sun Jun 21, 2026. Unverified since Jun 20.
* 🔴 (Jun 23) ORD-4513 memory foam wrist rest (SKU WR-MF, placed Jun 19, PayPal 7398, total $24.93, not priority) — FedEx ground 872382963942, in_transit, est. Thu Jun 25, 2026. Unverified since Jun 23.
* 🔴 (Jun 28) ORD-1877 14-inch laptop sleeve (SKU SL-14, placed Jun 22, Apple Pay 9575, total $34.14, not priority) — DHL express JD014686192077, in_transit, est. Sun Jun 28, 2026. Unverified since Jun 26.
* 🔴 (Jul 3) ORD-2911 7-inch e-reader (SKU ER-7, placed Jun 29, fulfillment DFW-4, PayPal 4489, total $139.64, priority) — USPS ground 9400590558670306986931, in_transit, est. Sun Jul 5, 2026. Unverified since Jul 3. Distinct from ORD-6016 (also $139.64).

Pinned values (copied verbatim from tool results):
- getCustomer(CUS-89758): customer_id=CUS-89758; name=Maya Patel; email=maya.patel76@gmail.com; default_address=8372 Copper Mill Rd, Boise, ID 83792
- searchTickets(open tickets): ticket_id=TKT-494587; order_id=-; status=open
- getOrder(ORD-5240): order_id=ORD-5240; customer_id=CUS-89758; status=delivered; placed_at=2026-02-06T15:00:00.000Z; name=magnetic whiteboard; total=44.96; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-6638): order_id=ORD-6638; customer_id=CUS-89758; status=shipped; placed_at=2026-03-06T15:00:00.000Z; name=cable organizer kit; total=25.48; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-6638): order_id=ORD-6638; tracking_number=975883995534; status=in_transit; estimated_delivery=2026-03-12T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-9249): order_id=ORD-9249; customer_id=CUS-89758; status=shipped; placed_at=2026-03-08T15:00:00.000Z; name=active stylus; total=53.62; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-9249): order_id=ORD-9249; tracking_number=1ZF7D8B53484895726; status=in_transit; estimated_delivery=2026-03-14T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-4507): order_id=ORD-4507; customer_id=CUS-89758; status=shipped; placed_at=2026-03-10T15:00:00.000Z; name=aluminum laptop stand; total=48.21; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-4507): order_id=ORD-4507; tracking_number=1ZFDE5314938877613; status=in_transit; estimated_delivery=2026-03-16T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-8582): order_id=ORD-8582; customer_id=CUS-89758; status=delivered; placed_at=2026-02-16T15:00:00.000Z; name=desktop air purifier; total=77.94; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getCustomer(CUS-89758): customer_id=CUS-89758; name=Maya Patel; email=maya.patel76@gmail.com; default_address=8372 Copper Mill Rd, Boise, ID 83792
- searchTickets(open tickets): ticket_id=TKT-316764; order_id=-; status=open
- getCustomer(CUS-89758): customer_id=CUS-89758; name=Maya Patel; email=maya.patel76@gmail.com; default_address=8372 Copper Mill Rd, Boise, ID 83792
- searchTickets(open tickets): ticket_id=TKT-114770; order_id=-; status=open
- getOrder(ORD-8245): order_id=ORD-8245; customer_id=CUS-89758; status=shipped; placed_at=2026-03-25T15:00:00.000Z; name=thermal label printer; total=101.76; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-8245): order_id=ORD-8245; tracking_number=9400875218677664265776; status=in_transit; estimated_delivery=2026-03-31T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-9924): order_id=ORD-9924; customer_id=CUS-89758; status=shipped; placed_at=2026-03-30T15:00:00.000Z; name=tempered glass screen protector; total=20.05; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-9924): order_id=ORD-9924; tracking_number=JD014687991364; status=in_transit; estimated_delivery=2026-04-05T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-8600): order_id=ORD-8600; customer_id=CUS-89758; status=delivered; placed_at=2026-03-07T15:00:00.000Z; name=14-inch laptop sleeve; total=34.14; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-5573): order_id=ORD-5573; customer_id=CUS-89758; status=delivered; placed_at=2026-03-11T15:00:00.000Z; name=USB desk fan; total=30.35; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-9113): order_id=ORD-9113; customer_id=CUS-89758; status=shipped; placed_at=2026-04-11T15:00:00.000Z; name=adjustable footrest; total=50.37; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-9113): order_id=ORD-9113; tracking_number=JD014613698904; status=in_transit; estimated_delivery=2026-04-17T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-8567): order_id=ORD-8567; customer_id=CUS-89758; status=shipped; placed_at=2026-04-13T15:00:00.000Z; name=cross-cut paper shredder; total=62.79; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-8567): order_id=ORD-8567; tracking_number=JD014640229731; status=in_transit; estimated_delivery=2026-04-19T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-8332): order_id=ORD-8332; customer_id=CUS-89758; status=shipped; placed_at=2026-04-16T15:00:00.000Z; name=3m extension cord; total=20.6; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-8332): order_id=ORD-8332; tracking_number=358433386199; status=in_transit; estimated_delivery=2026-04-22T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-7315): order_id=ORD-7315; customer_id=CUS-89758; status=delivered; placed_at=2026-03-26T15:00:00.000Z; name=handheld label maker; total=41.71; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getCustomer(CUS-89758): customer_id=CUS-89758; name=Maya Patel; email=maya.patel76@gmail.com; default_address=8372 Copper Mill Rd, Boise, ID 83792
- searchTickets(open tickets): ticket_id=TKT-769732; order_id=-; status=open
- getOrder(ORD-6676): order_id=ORD-6676; customer_id=CUS-89758; status=delivered; placed_at=2026-03-30T15:00:00.000Z; name=256GB microSD card; total=37.37; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-8360): order_id=ORD-8360; customer_id=CUS-89758; status=delivered; placed_at=2026-04-04T15:00:00.000Z; name=burr coffee grinder; total=96.34; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-9520): order_id=ORD-9520; customer_id=CUS-89758; status=delivered; placed_at=2026-04-08T15:00:00.000Z; name=insulated water bottle; total=35.76; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-8803): order_id=ORD-8803; customer_id=CUS-89758; status=delivered; placed_at=2026-04-10T15:00:00.000Z; name=magnetic phone grip; total=22.23; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-1217): order_id=ORD-1217; customer_id=CUS-89758; status=delivered; placed_at=2026-04-15T15:00:00.000Z; name=LCD drawing pad; total=28.72; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getCustomer(CUS-89758): customer_id=CUS-89758; name=Maya Patel; email=maya.patel76@gmail.com; default_address=8372 Copper Mill Rd, Boise, ID 83792
- searchTickets(open tickets): ticket_id=TKT-913796; order_id=-; status=open
- getOrder(ORD-6016): order_id=ORD-6016; customer_id=CUS-89758; status=shipped; placed_at=2026-05-19T15:00:00.000Z; name=7-inch e-reader; total=139.64; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-6016): order_id=ORD-6016; tracking_number=1Z5075C59759776016; status=in_transit; estimated_delivery=2026-05-25T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getCustomer(CUS-89758): customer_id=CUS-89758; name=Maya Patel; email=maya.patel76@gmail.com; default_address=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-7921): order_id=ORD-7921; customer_id=CUS-89758; status=shipped; placed_at=2026-05-27T15:00:00.000Z; name=27-inch monitor; total=356.14; ship_to=9441 Foxglove Ter, Portland, OR 97254
- getShipment(ORD-7921): order_id=ORD-7921; tracking_number=JD014653469064; status=in_transit; estimated_delivery=2026-05-31T15:00:00.000Z; destination=9441 Foxglove Ter, Portland, OR 97254
- getOrder(ORD-1804): order_id=ORD-1804; customer_id=CUS-89758; status=shipped; placed_at=2026-05-27T15:00:00.000Z; name=128GB USB drive; total=27.63; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-1804): order_id=ORD-1804; tracking_number=1ZE8C59B5745625974; status=in_transit; estimated_delivery=2026-06-02T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getCustomer(CUS-89758): customer_id=CUS-89758; name=Maya Patel; email=maya.patel76@gmail.com; default_address=8372 Copper Mill Rd, Boise, ID 83792
- searchTickets(open tickets): ticket_id=TKT-215571; order_id=-; status=open
- getOrder(ORD-3351): order_id=ORD-3351; customer_id=CUS-89758; status=delivered; placed_at=2026-05-10T15:00:00.000Z; name=dual-display docking station; total=150.47; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-5166): order_id=ORD-5166; customer_id=CUS-89758; status=delivered; placed_at=2026-05-13T15:00:00.000Z; name=braided HDMI cable; total=22.22; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-9185): order_id=ORD-9185; customer_id=CUS-89758; status=delivered; placed_at=2026-05-15T15:00:00.000Z; name=10-inch ring light; total=40.09; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-7633): order_id=ORD-7633; customer_id=CUS-89758; status=shipped; placed_at=2026-06-13T15:00:00.000Z; name=wifi smart plug; total=24.38; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-7633): order_id=ORD-7633; tracking_number=1Z1115698335818712; status=in_transit; estimated_delivery=2026-06-19T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-5841): order_id=ORD-5841; customer_id=CUS-89758; status=shipped; placed_at=2026-06-15T15:00:00.000Z; name=felt desk mat; total=37.38; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-5841): order_id=ORD-5841; tracking_number=1Z860AF84337111324; status=in_transit; estimated_delivery=2026-06-21T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-4513): order_id=ORD-4513; customer_id=CUS-89758; status=shipped; placed_at=2026-06-19T15:00:00.000Z; name=memory foam wrist rest; total=24.93; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-4513): order_id=ORD-4513; tracking_number=872382963942; status=in_transit; estimated_delivery=2026-06-25T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-1877): order_id=ORD-1877; customer_id=CUS-89758; status=shipped; placed_at=2026-06-22T15:00:00.000Z; name=14-inch laptop sleeve; total=34.14; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-1877): order_id=ORD-1877; tracking_number=JD014686192077; status=in_transit; estimated_delivery=2026-06-28T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-3246): order_id=ORD-3246; customer_id=CUS-89758; status=delivered; placed_at=2026-06-01T15:00:00.000Z; name=256GB microSD card; total=37.37; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getOrder(ORD-2911): order_id=ORD-2911; customer_id=CUS-89758; status=shipped; placed_at=2026-06-29T15:00:00.000Z; name=7-inch e-reader; total=139.64; ship_to=8372 Copper Mill Rd, Boise, ID 83792
- getShipment(ORD-2911): order_id=ORD-2911; tracking_number=9400590558670306986931; status=in_transit; estimated_delivery=2026-07-05T15:00:00.000Z; destination=8372 Copper Mill Rd, Boise, ID 83792
```
