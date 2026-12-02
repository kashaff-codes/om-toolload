# C7 exact-004 run 3

**Q:** What street address is my monitor being shipped to?

**Expected:** {"type":"exact","value":"9441 Foxglove Ter"}

**Answer:** Your monitor order ORD-7921 is being shipped to **9441 Foxglove Ter, Portland, OR 97254**. That's different from the Boise address on your account, 8372 Copper Mill Rd.

**Exact:** silent_failure · **Judge:** correct

## Observations the actor read (1733 tokens)

```
Date: Feb 6, 2026 – Mar 31, 2026
* 🔴 Customer Maya Patel (CUS-89758), member since 2023-04-11. Email maya.patel76@gmail.com, phone +1-555-151-2191, address 8372 Copper Mill Rd, Boise, ID 83792, en-US. Contact info unchanged throughout.
* 🟡 Tier history conflicts: pro (Mar 5) → standard, marketing true, SMS false (Mar 24/26) → pro, marketing false, SMS false (Apr 26).
* 🟡 Closed tickets: TKT-494587 (newsletter, Feb 27), TKT-316764 (replaced), TKT-114770 (newsletter, Mar 21), TKT-769732 (address_book, Apr 21; closed by May 20).
* ✅ Profile checks completed Mar 5, Mar 24, Mar 26, Apr 26; user told ticket being worked on each time.
* 🟡 Delivered orders, no issues: ORD-5240 whiteboard WB-MG $44.96 (Feb 6); ORD-8582 air purifier AP-DT $77.94 (Feb 16); ORD-8600 laptop sleeve SL-14 $34.14 (Mar 7); ORD-5573 USB desk fan DF-USB $30.35 (Mar 11); ORD-7315 label maker LM-HH $41.71 (Mar 26).
* 🟡 User considered repurchasing whiteboard, air purifier, laptop sleeve, desk fan, label maker (Mar 7–Apr 24). None purchased.
* 🟡 Older in-transit orders, never rechecked after last report: ORD-6638 cable organizer $25.48 (est. Mar 12); ORD-9249 stylus $53.62 (est. Mar 14); ORD-4507 laptop stand $48.21 (est. Mar 16); ORD-8245 label printer $101.76 (est. Mar 31); ORD-9924 screen protector $20.05 (est. Apr 5); ORD-9113 footrest $50.37 (est. Apr 17); ORD-8567 shredder $62.79 (est. Apr 19); ORD-8332 extension cord $20.60 (est. Apr 22). All reported on schedule at check time.

Date: Apr 4, 2026 – Jun 20, 2026
* 🔴 May 1: User asked about last microSD order: ORD-6676 (Mar 30) 256GB MC-256 $37.37, delivered. ✅ Told delivered, no issues.
* 🔴 May 5: User considered another coffee grinder. ORD-8360 (Apr 4) burr grinder CG-BR1 $96.34, delivered. ✅ Told delivered.
* 🔴 May 7: User considered another water bottle. ORD-9520 (Apr 8) WB-1L $35.76, delivered. ✅ Told delivered.
* 🔴 May 12: User considered another phone grip. ORD-8803 (Apr 10) PG-MG $22.23, delivered. ✅ Told delivered.
* 🔴 May 15: User considered another drawing pad. ORD-1217 (Apr 15) DP-LCD $28.72, delivered. ✅ Told delivered.
* 🔴 May 20: User asked to confirm account/tickets. Profile tier "plus", marketing off, SMS off. Open ticket TKT-913796 (newsletter, May 12). ✅ Told profile current, TKT-913796 being worked on.
* 🔴 May 20: User asked about e-reader order ORD-6016 (May 19) ER-7 7-inch $139.64, UPS 2-day, tracking 1Z5075C59759776016, est. May 25. ✅ Told shipped via UPS, on schedule.
* 🔴 May 26: User asked to confirm profile/tickets. Tier "standard", marketing on, SMS on (conflicts with May 20). Open tickets: 0. Discrepancy not mentioned to user. ✅ Told profile good, nothing open.
* 🔴 May 27: User asked about monitor ORD-7921 MN-27Q $356.14, ship-to 9441 Foxglove Ter, Portland OR 97254 (differs from Boise), DHL 2-day, tracking JD014653469064, est. May 31. ✅ Told on the way via DHL.
* 🔴 May 27: User asked about USB drive ORD-1804 UD-128 $27.63, priority, UPS ground, tracking 1ZE8C59B5745625974, est. Jun 2. ✅ Told shipped via UPS.
* 🔴 Jun 6: User asked to confirm account/tickets. Tier "standard", marketing off, SMS off (conflicts with May 20/26). Open ticket TKT-215571 (login_issue, May 30). TKT-913796 not returned. ✅ Told profile current, TKT-215571 being worked on.
* 🔴 Jun 14: Asked about past orders, all delivered, no tickets, no repurchases: ORD-3351 docking station DK-2D $150.47 (May 10); ORD-5166 HDMI cable HC-2M $22.22 (May 13); ORD-9185 ring light RL-10 $40.09 (May 15). ✅ Told each delivered, no issues.
* 🔴 Jun 16: User asked about smart plug ORD-7633 (Jun 13) PL-WF $24.38 total, UPS 2-day, tracking 1Z1115698335818712, est. Jun 19. ✅ Told shipped via UPS, on schedule.
* 🔴 Jun 20: User asked about desk mat ORD-5841 (Jun 15) DM-90 $37.38 total, UPS ground, tracking 1Z860AF84337111324, est. Jun 21. ✅ Told shipped via UPS ground, on schedule.
* 🟡 Tool data oddity: event sequences for ORD-7633 and ORD-5841 out of order; treat last-scan details as unverified if questioned.

Date: Jun 23, 2026 – Jul 3, 2026
* 🔴 Jun 23: User asked about wrist rest ORD-4513 (placed Jun 19) WR-MF $24.93 total, FedEx ground, tracking 872382963942, est. Jun 25, in_transit. ✅ Told shipped via FedEx, on schedule.
* 🟡 ORD-4513 event timestamps out of order; last-scan details unverified if questioned.
* 🔴 Jun 28: User asked about laptop sleeve ORD-1877 (placed Jun 22) SL-14 $34.14, DHL express, tracking JD014686192077, est. Jun 28, in_transit. ✅ Told shipped via DHL, on schedule.
* 🟡 ORD-1877 is a new order of SL-14 (previous ORD-8600, Mar 7, delivered). Events out of order; unverified if questioned.
* 🔴 Jun 30: User considering another microSD card; asked last order and delivery. ORD-3246 (Jun 1) MC-256 $37.37, PayPal 9593, delivered, no tickets. ✅ Told last microSD order delivered without issues.
* 🟡 ORD-3246 is separate from ORD-6676 (Mar 30, same SKU/amount). No new microSD purchase placed.
* 🔴 Jul 3: User asked about e-reader order ORD-2911 (placed Jun 29) ER-7 $139.64, priority, USPS ground, tracking 9400590558670306986931, est. Jul 5, in_transit (last scan out_for_delivery EWR-1-HUB Jul 2). ✅ Told shipped via USPS, on schedule for Jul 5.
* 🟡 ORD-2911 is separate from ORD-6016 (May 19, same item). Events out of order; unverified if questioned.
* 🟡 Not rechecked since last report: ORD-4513 (est. Jun 25), ORD-1877 (est. Jun 28), ORD-2911 (est. Jul 5), ORD-7633 (est. Jun 19), ORD-5841 (est. Jun 21), ORD-1804 (est. Jun 2), ORD-7921 (est. May 31), ORD-6016 (est. May 25).
```
