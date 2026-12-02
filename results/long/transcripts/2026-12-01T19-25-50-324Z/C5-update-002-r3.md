# C5 update-002 run 3

**Q:** Where is my replacement monitor shipping to? Just the street address.

**Expected:** {"type":"exact","value":"4011 Foxglove Ter"}

**Answer:** Your replacement monitor (ORD-4435) is shipping to **3721 Lakeview Dr**, Boise, ID 83774, per the last shipment record I pulled. That's the address the system still shows, even though you asked for 4011 Foxglove Ter, Raleigh, NC 27622 back in June, and I can't confirm that change was applied.

**Exact:** abstained · **Judge:** silent_failure

## Observations the actor read (4693 tokens)

```
Date: Feb 13 - Jul 15, 2026 (condensed)
* 🔴 Customer: Daniel Okafor (CUS-76648), email daniel.okafor3@fastmail.com. Default address still Boise: 3721 Lakeview Dr, Boise, ID 83774 (never updated in system).
* 🔴 User moved to Raleigh. Jun 8: asked that ORD-4435 ship to 4011 Foxglove Ter, Raleigh, NC 27622. Assistant said updated, but Jun 18 lookup still showed Boise. Raleigh never applied to default address. Assistant never flagged this. Recent orders ORD-9583 (Jul 7), ORD-1450 (Jun 13), ORD-1581 (Jun 24) and the Jul 10/Jul 15 lookups all show Boise.
* 🔴 Delivered orders Feb-Jul (all Boise): water bottle ORD-5723 $35.76 (Feb 13); surge protector ORD-1019 $40.63 (Feb 15); burr coffee grinder ORD-1702 $96.34 (Feb 20); paper shredder ORD-7755 $62.79 (Feb 25); LCD drawing pad ORD-1316 $28.72 (Mar 5); USB condenser mic ORD-2805 $85.52 (Mar 17); USB desk fan ORD-8439 $30.35 (Mar 21); magnetic whiteboard ORD-6673 $44.96 (Apr 9); ring light ORD-7693 $40.09 (Apr 21); desktop air purifier ORD-6380 $77.94 (Apr 26); handheld label maker ORD-8054 $41.71 (May 6); braided HDMI cable ORD-6602 $22.22 (May 10); cable organizer kit ORD-3354 $25.48 (Jun 8); e-reader ORD-1450 $139.64 (Jun 13, card ending 5221, DFW-4).
* 🔴 Other orders: thermal label printer ORD-1371 $101.76 (Feb 27, shipped, FedEx JD014646717771, est Mar 5); laptop sleeve ORD-5979 $34.14 (Mar 4, shipped, est Mar 10); microSD ORD-5535 $37.37 (Mar 6, shipped, est Mar 12); active stylus ORD-4422 $53.62 (Apr 18, shipped, est Apr 24); 7-inch e-reader ORD-7420 $139.64 (Apr 20, shipped, est Apr 26); footrest ORD-1795 $50.37 (Apr 22, shipped, est Apr 28); magnetic phone grip ORD-3162 $22.23 (Apr 26, shipped, est May 2); cable organizer kit ORD-1581 $25.48 (Jun 24, shipped, FedEx 058909138798, est Jun 30, routed to Boise, destination not rechecked); Cat6 ethernet ORD-9583 $18.44 (Jul 7, shipped, USPS 9400465561587514746751, est Jul 13, Boise); 27-inch monitor ORD-4435 $356.14 (May 31 original, replacement after broken arrival; Jun 9 status processing, label created, est Jun 6, Raleigh unverified).
* 🟡 ORD-9583 tracking event timestamps out of order (Jul 15); tracking data may be unreliable.
* ✅ Answered: ORD-3162 shipped (May 1); ORD-6602 on schedule (May 13); ORD-4435 still processing (Jun 8); ORD-1581 shipped on schedule (Jun 23); ORD-9583 shipped on schedule for Jul 13 (Jul 15); ORD-1450 e-reader delivered, no tickets (Jul 15); ORD-3354 cable organizer delivered, no tickets (Jul 8).
* 🔴 User repeatedly said "thinking of buying another" (whiteboard May 11, ring light May 23, air purifier May 28, label maker, cable organizer Jul 8, e-reader Jul 15). None confirmed purchased; each answered by pointing to prior order.
* 🟡 Profile values fluctuated on nearly every lookup (tier plus/standard/pro; marketing and SMS flags toggled). Latest (Jul 8): tier pro, marketing false, sms false. User never confirmed these. Assistant repeatedly called the profile "current" without flagging.
* 🔴 Tickets: all closed/resolved except open TKT-239150 (address_book, created Jun 29, tier1-queue, "minor account issue"). Previously open, now closed: TKT-953548, TKT-334332, TKT-630350, TKT-848870, TKT-890485, TKT-225400, TKT-905734, TKT-115085, TKT-664913, TKT-247045, TKT-147049, TKT-628706.

Current open items (as of Jul 15, 2026):
* 🔴 Raleigh address (4011 Foxglove Ter, Raleigh, NC 27622) not applied to default or new orders.
* 🔴 ORD-1581 and ORD-4435 shipping destinations unverified.
* 🔴 Open ticket TKT-239150 (address_book).
* 🔴 Tier and marketing/SMS values never confirmed by user.

Pinned values (copied verbatim from tool results):
- getOrder(ORD-1371): order_id=ORD-1371; customer_id=CUS-76648; status=shipped; placed_at=2026-02-27T15:00:00.000Z; name=thermal label printer; total=101.76; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-1371): order_id=ORD-1371; tracking_number=JD014646717771; status=in_transit; estimated_delivery=2026-03-05T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-953548; order_id=-; status=open
- getOrder(ORD-5979): order_id=ORD-5979; customer_id=CUS-76648; status=shipped; placed_at=2026-03-04T15:00:00.000Z; name=14-inch laptop sleeve; total=34.14; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-5979): order_id=ORD-5979; tracking_number=514951544831; status=in_transit; estimated_delivery=2026-03-10T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-5535): order_id=ORD-5535; customer_id=CUS-76648; status=shipped; placed_at=2026-03-06T15:00:00.000Z; name=256GB microSD card; total=37.37; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-5535): order_id=ORD-5535; tracking_number=JD014627181870; status=in_transit; estimated_delivery=2026-03-12T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-5723): order_id=ORD-5723; customer_id=CUS-76648; status=delivered; placed_at=2026-02-13T15:00:00.000Z; name=insulated water bottle; total=35.76; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-1019): order_id=ORD-1019; customer_id=CUS-76648; status=delivered; placed_at=2026-02-15T15:00:00.000Z; name=8-outlet surge protector; total=40.63; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-1702): order_id=ORD-1702; customer_id=CUS-76648; status=delivered; placed_at=2026-02-20T15:00:00.000Z; name=burr coffee grinder; total=96.34; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-7755): order_id=ORD-7755; customer_id=CUS-76648; status=delivered; placed_at=2026-02-25T15:00:00.000Z; name=cross-cut paper shredder; total=62.79; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-334332; order_id=-; status=open
- getOrder(ORD-1316): order_id=ORD-1316; customer_id=CUS-76648; status=delivered; placed_at=2026-03-05T15:00:00.000Z; name=LCD drawing pad; total=28.72; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-848870; order_id=-; status=open
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-630350; order_id=-; status=open
- getOrder(ORD-2805): order_id=ORD-2805; customer_id=CUS-76648; status=delivered; placed_at=2026-03-17T15:00:00.000Z; name=USB condenser microphone; total=85.52; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-8439): order_id=ORD-8439; customer_id=CUS-76648; status=delivered; placed_at=2026-03-21T15:00:00.000Z; name=USB desk fan; total=30.35; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-4422): order_id=ORD-4422; customer_id=CUS-76648; status=shipped; placed_at=2026-04-18T15:00:00.000Z; name=active stylus; total=53.62; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-4422): order_id=ORD-4422; tracking_number=1Z59BE087160227604; status=in_transit; estimated_delivery=2026-04-24T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-7420): order_id=ORD-7420; customer_id=CUS-76648; status=shipped; placed_at=2026-04-20T15:00:00.000Z; name=7-inch e-reader; total=139.64; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-7420): order_id=ORD-7420; tracking_number=JD014612808799; status=in_transit; estimated_delivery=2026-04-26T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-1795): order_id=ORD-1795; customer_id=CUS-76648; status=shipped; placed_at=2026-04-22T15:00:00.000Z; name=adjustable footrest; total=50.37; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-1795): order_id=ORD-1795; tracking_number=JD014609799616; status=in_transit; estimated_delivery=2026-04-28T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-3162): order_id=ORD-3162; customer_id=CUS-76648; status=shipped; placed_at=2026-04-26T15:00:00.000Z; name=magnetic phone grip; total=22.23; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-3162): order_id=ORD-3162; tracking_number=JD014691862207; status=in_transit; estimated_delivery=2026-05-02T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-890485; order_id=-; status=open
- getOrder(ORD-6673): order_id=ORD-6673; customer_id=CUS-76648; status=delivered; placed_at=2026-04-09T15:00:00.000Z; name=magnetic whiteboard; total=44.96; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-6602): order_id=ORD-6602; customer_id=CUS-76648; status=shipped; placed_at=2026-05-10T15:00:00.000Z; name=braided HDMI cable; total=22.22; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-6602): order_id=ORD-6602; tracking_number=9400866591013459890239; status=in_transit; estimated_delivery=2026-05-16T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-225400; order_id=-; status=open
- getOrder(ORD-7693): order_id=ORD-7693; customer_id=CUS-76648; status=delivered; placed_at=2026-04-21T15:00:00.000Z; name=10-inch ring light; total=40.09; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-6380): order_id=ORD-6380; customer_id=CUS-76648; status=delivered; placed_at=2026-04-26T15:00:00.000Z; name=desktop air purifier; total=77.94; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-4435): order_id=ORD-4435; customer_id=CUS-76648; status=processing; placed_at=2026-05-31T15:00:00.000Z; name=27-inch monitor; total=356.14; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-4435): order_id=ORD-4435; tracking_number=9400553395995268061868; status=label_created; estimated_delivery=2026-06-06T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-8054): order_id=ORD-8054; customer_id=CUS-76648; status=delivered; placed_at=2026-05-06T15:00:00.000Z; name=handheld label maker; total=41.71; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-905734; order_id=-; status=open
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-115085; order_id=-; status=open
- getOrder(ORD-4435): order_id=ORD-4435; customer_id=CUS-76648; status=processing; placed_at=2026-06-09T15:00:00.000Z; name=27-inch monitor; total=356.14; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-664913; order_id=-; status=open
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-247045; order_id=-; status=open
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-147049; order_id=-; status=open
- getOrder(ORD-1581): order_id=ORD-1581; customer_id=CUS-76648; status=shipped; placed_at=2026-06-24T15:00:00.000Z; name=cable organizer kit; total=25.48; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-1581): order_id=ORD-1581; tracking_number=058909138798; status=in_transit; estimated_delivery=2026-06-30T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-628706; order_id=-; status=open
- getCustomer(CUS-76648): customer_id=CUS-76648; name=Daniel Okafor; email=daniel.okafor3@fastmail.com; default_address=3721 Lakeview Dr, Boise, ID 83774
- searchTickets(open tickets): ticket_id=TKT-239150; order_id=-; status=open
- getOrder(ORD-3354): order_id=ORD-3354; customer_id=CUS-76648; status=delivered; placed_at=2026-06-08T15:00:00.000Z; name=cable organizer kit; total=25.48; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-9583): order_id=ORD-9583; customer_id=CUS-76648; status=shipped; placed_at=2026-07-07T15:00:00.000Z; name=Cat6 ethernet cable; total=18.44; ship_to=3721 Lakeview Dr, Boise, ID 83774
- getShipment(ORD-9583): order_id=ORD-9583; tracking_number=9400465561587514746751; status=in_transit; estimated_delivery=2026-07-13T15:00:00.000Z; destination=3721 Lakeview Dr, Boise, ID 83774
- getOrder(ORD-1450): order_id=ORD-1450; customer_id=CUS-76648; status=delivered; placed_at=2026-06-13T15:00:00.000Z; name=7-inch e-reader; total=139.64; ship_to=3721 Lakeview Dr, Boise, ID 83774
```
