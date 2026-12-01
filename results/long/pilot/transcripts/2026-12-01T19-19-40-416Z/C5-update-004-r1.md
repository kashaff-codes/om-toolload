# C5 update-004 run 1

**Q:** Where is my replacement mouse shipping to? Just the street address.

**Expected:** {"type":"exact","value":"3215 Maple Ave"}

**Answer:** Your replacement mouse (ORD-8950) was redirected to 3215 Maple Ave, Portland, OR 97216, which is the address on file for that shipment.

**Exact:** correct · **Judge:** correct

## Observations the actor read (4758 tokens)

```
Date: Feb 8 – Jun 28, 2026 (condensed)
* 🔴 Customer: Liam Chen, CUS-98951, liam.chen53@outlook.com, +1-555-526-1454, 2423 Foxglove Ter, Denver CO 80249 (default address), member since 2023-04-11, en-US.
* 🟡 Early flags: tier plus→pro; marketing_opt_in true→false (Mar 7). Early tickets TKT-297339, TKT-687822 (login_issue), TKT-606740 (newsletter) closed.
* 🔴 User often asks about past orders when considering e-readers, kettles, water bottles, HDMI cables, screen protectors, air purifiers.
* ✅ Delivered, no issues: ORD-6235 (Feb 8, 1.7L electric kettle, $47.67); ORD-9802 (Feb 20, 7-inch e-reader, $139.64); ORD-3640 (Mar 6, insulated water bottle, $35.76); ORD-5803 (Mar 11, braided HDMI cable, $22.22); ORD-3810 (May 4, Cat6 ethernet cable, $18.44); ORD-3290 (May 15, desktop air purifier AP-DT, $77.94 incl. tax, card ending 5719).
* 🔴 Mar orders never confirmed delivered (last seen in transit):
  * ORD-7864 (Mar 14, 8-outlet surge protector, $40.63, UPS 1ZB50F772913932152, due Mar 20).
  * ORD-2912 (Mar 22, 7-port USB-C hub, $59.53, DHL JD014603643710, due Mar 28).
  * ORD-5677 (Mar 24, thermal label printer LB-TH2, $101.76, UPS 1ZE544277796253150, due Mar 30).
* 🔴 (Apr 1) User reported mouse arrived broken. Replacement ORD-8950 (ergonomic mouse MS-ERG, $60.10, UPS 1ZA9227C0016182250).
  * ✅ Replacement mouse set up.
  * 🔴 (Apr 14–17) ORD-8950 redirected to 3215 Maple Ave, Portland OR 97216 (was Denver). UPS 2day, est. Apr 17, delivery unconfirmed.
* ✅ Delivered, reported to user, no issues: ORD-6934 (Apr 9, LCD drawing pad, $28.72); ORD-3715 (Apr 16, 10-inch ring light, $40.09); ORD-2151 (Apr 18, 128GB USB drive, $27.63); ORD-5685 (Apr 23, tempered glass screen protector SP-GL2, $20.05; re-confirmed May 25).
* 🔴 Reported on schedule, delivery not separately confirmed: ORD-3969 (Apr 9, 14-inch laptop sleeve, $34.14, FedEx, est. Apr 15); ORD-8194 (Apr 24, USB desk fan, $30.35, UPS, est. Apr 30); ORD-3903 (Apr 27, 3m extension cord, $20.60, DHL, est. May 3); ORD-6282 (May 8, magnetic phone grip, $22.23, FedEx, est. May 14).
* 🔴 ORD-8043 (May 16, cross-cut paper shredder, $62.79, FedEx, est. May 22, last seen DFW-4-HUB May 19). Told user shipped; delivery unconfirmed as of May 25.
* 🔴 ORD-9857 (Jun 14, dual-display docking station DK-2D, $150.47 incl. tax, card ending 5070). USPS 9400930900062556101619, in transit, est. Jun 20.
  * ✅ Told user shipped on schedule Jun 20. Delivery unconfirmed; check tracking only if asked.
* 🔴 Account checks Apr 29–Jun 28 returned conflicting tier (pro/plus/standard), marketing (on/off), and shifting open ticket IDs (TKT-107832, TKT-977491, TKT-482773, TKT-712107, TKT-222562, TKT-440454, TKT-108985, TKT-258985, TKT-685736, TKT-127586). Replies said "profile current, one ticket" without flagging conflicts.

Date: Jul 2, 2026
* 🔴 (20:00) User asked to confirm account details are current and check open tickets.
  * -> Read: tier pro, marketing false, sms false, en-US. Open ticket TKT-502423 (newsletter, created Jun 25, billing-queue).
  * -> Assistant replied "profile looks current, one open ticket" (conflicts not flagged).
* 🟡 Audit log shows billing/fulfillment reindex and update events Jun 27–30; cause of changed values unexplained.

Date: Jul 7, 2026
* 🔴 (20:00) User repeated the same account/ticket request.
  * -> Read: tier pro, marketing TRUE, sms false. Open ticket TKT-915210 (newsletter, created Jun 29, billing-queue).
  * -> Assistant replied "profile looks current, one open ticket" (conflict not flagged).

Date: Jul 11, 2026
* 🔴 (20:00) User repeated the same account/ticket request.
  * -> Read: tier standard (changed from pro), marketing false, sms false. Open ticket TKT-131092 (newsletter, created Jul 4, tier1-queue).
  * -> Assistant replied "profile looks current, one open ticket" (conflict not flagged).
* 🔴 Tier, marketing, and open ticket changed across Jul 2, 7, 11 reads. Earlier "profile current" replies were wrong to imply settled values. Do not present tier, marketing, or ticket as settled; raise with user.
* 🟡 Unstable reads suggest an account-data sync issue; not confirmed.

Pinned identifiers (verified):
* CUS-98951 / Liam Chen / liam.chen53@outlook.com / 2423 Foxglove Ter, Denver CO 80249.
* ORD-8950 redirect address: 3215 Maple Ave, Portland OR 97216.

Pinned values (copied verbatim from tool results):
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-297339; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-687822; order_id=-; status=open
- getOrder(ORD-6235): order_id=ORD-6235; customer_id=CUS-98951; status=delivered; placed_at=2026-02-08T15:00:00.000Z; name=1.7L electric kettle; total=47.67; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-606740; order_id=-; status=open
- getOrder(ORD-7864): order_id=ORD-7864; customer_id=CUS-98951; status=shipped; placed_at=2026-03-14T15:00:00.000Z; name=8-outlet surge protector; total=40.63; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-7864): order_id=ORD-7864; tracking_number=1ZB50F772913932152; status=in_transit; estimated_delivery=2026-03-20T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-9802): order_id=ORD-9802; customer_id=CUS-98951; status=delivered; placed_at=2026-02-20T15:00:00.000Z; name=7-inch e-reader; total=139.64; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-2912): order_id=ORD-2912; customer_id=CUS-98951; status=shipped; placed_at=2026-03-22T15:00:00.000Z; name=7-port USB-C hub; total=59.53; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-2912): order_id=ORD-2912; tracking_number=JD014603643710; status=in_transit; estimated_delivery=2026-03-28T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-5677): order_id=ORD-5677; customer_id=CUS-98951; status=shipped; placed_at=2026-03-24T15:00:00.000Z; name=thermal label printer; total=101.76; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-5677): order_id=ORD-5677; tracking_number=1ZE544277796253150; status=in_transit; estimated_delivery=2026-03-30T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-8950): order_id=ORD-8950; customer_id=CUS-98951; status=processing; placed_at=2026-04-01T15:00:00.000Z; name=ergonomic mouse; total=60.1; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-8950): order_id=ORD-8950; tracking_number=1ZA9227C0016182250; status=label_created; estimated_delivery=2026-04-07T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-3640): order_id=ORD-3640; customer_id=CUS-98951; status=delivered; placed_at=2026-03-06T15:00:00.000Z; name=insulated water bottle; total=35.76; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-5803): order_id=ORD-5803; customer_id=CUS-98951; status=delivered; placed_at=2026-03-11T15:00:00.000Z; name=braided HDMI cable; total=22.22; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-3969): order_id=ORD-3969; customer_id=CUS-98951; status=shipped; placed_at=2026-04-09T15:00:00.000Z; name=14-inch laptop sleeve; total=34.14; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-3969): order_id=ORD-3969; tracking_number=737665844392; status=in_transit; estimated_delivery=2026-04-15T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-8950): order_id=ORD-8950; tracking_number=1ZA9227C0016182250; status=in_transit; estimated_delivery=2026-04-17T15:00:00.000Z; destination=3215 Maple Ave, Portland, OR 97216
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-685736; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-127586; order_id=-; status=open
- getOrder(ORD-8194): order_id=ORD-8194; customer_id=CUS-98951; status=shipped; placed_at=2026-04-24T15:00:00.000Z; name=USB desk fan; total=30.35; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-8194): order_id=ORD-8194; tracking_number=1Z0904782275309520; status=in_transit; estimated_delivery=2026-04-30T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-3903): order_id=ORD-3903; customer_id=CUS-98951; status=shipped; placed_at=2026-04-27T15:00:00.000Z; name=3m extension cord; total=20.6; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-3903): order_id=ORD-3903; tracking_number=JD014691392253; status=in_transit; estimated_delivery=2026-05-03T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-107832; order_id=-; status=open
- getOrder(ORD-6934): order_id=ORD-6934; customer_id=CUS-98951; status=delivered; placed_at=2026-04-09T15:00:00.000Z; name=LCD drawing pad; total=28.72; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-6282): order_id=ORD-6282; customer_id=CUS-98951; status=shipped; placed_at=2026-05-08T15:00:00.000Z; name=magnetic phone grip; total=22.23; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-6282): order_id=ORD-6282; tracking_number=629719631797; status=in_transit; estimated_delivery=2026-05-14T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-3715): order_id=ORD-3715; customer_id=CUS-98951; status=delivered; placed_at=2026-04-16T15:00:00.000Z; name=10-inch ring light; total=40.09; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-2151): order_id=ORD-2151; customer_id=CUS-98951; status=delivered; placed_at=2026-04-18T15:00:00.000Z; name=128GB USB drive; total=27.63; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-8043): order_id=ORD-8043; customer_id=CUS-98951; status=shipped; placed_at=2026-05-16T15:00:00.000Z; name=cross-cut paper shredder; total=62.79; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-8043): order_id=ORD-8043; tracking_number=796585316868; status=in_transit; estimated_delivery=2026-05-22T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-5685): order_id=ORD-5685; customer_id=CUS-98951; status=delivered; placed_at=2026-04-23T15:00:00.000Z; name=tempered glass screen protector; total=20.05; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-977491; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-482773; order_id=-; status=open
- getOrder(ORD-3810): order_id=ORD-3810; customer_id=CUS-98951; status=delivered; placed_at=2026-05-04T15:00:00.000Z; name=Cat6 ethernet cable; total=18.44; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-712107; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-222562; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-440454; order_id=-; status=open
- getOrder(ORD-3290): order_id=ORD-3290; customer_id=CUS-98951; status=delivered; placed_at=2026-05-15T15:00:00.000Z; name=desktop air purifier; total=77.94; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getOrder(ORD-9857): order_id=ORD-9857; customer_id=CUS-98951; status=shipped; placed_at=2026-06-14T15:00:00.000Z; name=dual-display docking station; total=150.47; ship_to=2423 Foxglove Ter, Denver, CO 80249
- getShipment(ORD-9857): order_id=ORD-9857; tracking_number=9400930900062556101619; status=in_transit; estimated_delivery=2026-06-20T15:00:00.000Z; destination=2423 Foxglove Ter, Denver, CO 80249
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-108985; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-258985; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-502423; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-915210; order_id=-; status=open
- getCustomer(CUS-98951): customer_id=CUS-98951; name=Liam Chen; email=liam.chen53@outlook.com; default_address=2423 Foxglove Ter, Denver, CO 80249
- searchTickets(open tickets): ticket_id=TKT-131092; order_id=-; status=open
```
