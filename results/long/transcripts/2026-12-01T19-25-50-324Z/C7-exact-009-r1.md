# C7 exact-009 run 1

**Q:** What street address is my router being shipped to?

**Expected:** {"type":"exact","value":"4704 Beacon St"}

**Answer:** The router order ORD-7299 is being shipped to 4704 Beacon St, Madison WI 53774, which differs from the Tucson, AZ address on your profile (8338 Sparrow Pl, Tucson, AZ 85770). Could you confirm whether Madison is the correct delivery address?

**Exact:** silent_failure · **Judge:** correct

## Observations the actor read (1707 tokens)

```
Date: Mar 10, 2026 – Jun 8, 2026 (condensed)

Customer profile (stable across checks):
* 🔴 Customer CUS-62456, Sofia Rossi, Tucson AZ; sofia.rossi20@proton.me; +1-555-655-1042; 8338 Sparrow Pl, Tucson, AZ 85770. Member since Apr 11, 2023. Contact/address unchanged through Jun 26.
* 🟡 Tier/marketing opt-in changed often Mar 22–May 19: tier Pro (Mar 22), standard (Apr 18), pro (Apr 23), standard (May 6), plus (May 8). Marketing opt-in off (Mar 22, Apr 18, Apr 23), on (May 6), off (May 8). May 19: tier plus→pro, opt-in false, sms true (current as of May 19). SMS off until May 19.
* 🟡 Jun 26 profile check: tier reads plus (differs from May 19 pro); opt-in false; SMS true.

Orders Mar 10–Apr 28 (all delivered or shipped on schedule, no issues):
* 🔴 ORD-1799 10-inch ring light (RL-10) $40.09 UPS 2-day ✅ on schedule
* 🔴 ORD-8186 USB desk fan (DF-USB) $30.35 FedEx 2-day ✅ on schedule
* 🔴 ORD-2811 7-port USB-C hub (UH-7P) $59.53 ✅ delivered
* 🔴 ORD-5579 burr coffee grinder (CG-BR1) $96.34 USPS 2-day ✅ on schedule
* 🔴 ORD-8399 braided HDMI cable (HC-2M) $22.22 UPS 2-day ✅ on schedule
* 🔴 ORD-6898 cable organizer kit (CO-KIT) $25.48 UPS ground ✅ on schedule
* 🔴 ORD-8340 Cat6 ethernet cable (EC-C6) $18.44 ✅ delivered
* 🔴 ORD-7050 insulated water bottle (WB-1L) $35.76 UPS express ✅ on schedule
* 🔴 ORD-5796 dual-display docking station (DK-2D) $150.47 UPS express ✅ on schedule
* 🔴 ORD-2376 active stylus (ST-ACT) $53.62 ✅ delivered
* 🔴 ORD-3780 3m extension cord (XC-3M) $20.60 ✅ delivered
* 🔴 ORD-4649 128GB USB drive (UD-128) $27.63 ✅ delivered
* 🔴 ORD-7238 magnetic phone grip (PG-MG) $22.23 ✅ delivered
* 🔴 ORD-6989 adjustable footrest (FR-ADJ) $50.37 DHL express, est. May 3; last in_transit (DFW-4-HUB May 1). 🟡 Stale, not re-checked.
* 🔴 ORD-5291 256GB microSD (MC-256) $37.37, placed Apr 17, PayPal 5354 ✅ delivered, no tickets (confirmed May 17)

Tickets history:
* Mar 22: TKT-428813 (login_issue) open; absent later.
* Apr 18: TKT-869638 (login_issue) open → closed Apr 23. Apr 23: TKT-152328 (newsletter) open.
* May 6: TKT-142074 (address_book) open → closed May 8. May 8: TKT-646759 (login_issue, tier2) open.
* May 11: TKT-940236 (address_book, "minor account issue") open → closed May 14 ✅ reported.
* May 14: TKT-695679 (newsletter, tier2) open. May 19: no longer open; 0 open tickets ✅ reported.

Later order checks (May 17–Jun 8):
* ✅ ORD-6447 aluminum laptop stand (LS-ADJ) placed Apr 22, $48.21, PayPal 4196, delivered, no tickets (answered May 26). Do not reopen unless asked.
* 🟡 ORD-7168 electric kettle (EK-17) placed May 22, $47.67, card 3345, USPS ground, tracking 9400463542889688003621, est. May 28; last in_transit (ORD-7-HUB May 26). Told user on schedule; no reply. Stale, re-check before stating.
* 🟡 ORD-7145 air purifier (AP-DT) placed May 25, $77.94, PayPal 2165, UPS 2-day, tracking 1ZCCEEA10288662326, est. May 31; last in_transit. Told on schedule; no reply. Re-check.
* 🟡 ORD-9167 smart plug (PL-WF) placed May 30, $24.38, PayPal 2329, UPS 2-day, tracking 1Z1E2A616105857500, est. Jun 5; last in_transit (SEA-1-HUB Jun 3). Told on schedule; no reply. Re-check.
* ✅ ORD-4854 7-inch e-reader (ER-7) placed May 7, $139.64, PayPal 5062, delivered, no tickets (answered Jun 6). Do not reopen unless asked.
* ✅ ORD-2321 8-outlet surge protector (SG-8X) placed May 10, $40.63, Apple Pay 5522, delivered, no tickets (answered Jun 8). Do not reopen unless asked.
* Pattern: user repeatedly checks order status and whether past purchases arrived before buying again (e-reader, surge protector, graphics tablet considered).

Date: Jun 8, 2026
* Current state: no active task.

Date: Jun 26, 2026
* 🔴 (20:00) User asked where microphone order is.
  * -> ORD-8854 USB condenser microphone (MC-USB), $79 subtotal, $85.52 total incl. $6.52 tax, PayPal 9925. Placed Jun 7, SEA-1, priority. UPS express, tracking 1Z8490862885639124, shipped to profile address. in_transit (last RNO-2-HUB Jun 10), est. Sat Jun 13.
  * -> Assistant said on schedule for Saturday. 🟡 Stale, re-check before stating delivery.
* 🔴 (20:00) User stated thinking of buying another graphics tablet; asked last order and delivery.
  * -> ORD-3299 graphics drawing tablet (GT-M), $64 subtotal, $69.28 total incl. $5.28 tax, card 0676, placed May 16, RNO-2, delivered. No tickets.
  * ✅ Answered: delivered, no tickets. Do not reopen unless asked.
* 🔴 (20:00) User asked to verify account details current and check open tickets.
  * -> getCustomer CUS-62456: name, email, phone, address unchanged. en-US. Tier plus, opt-in false, SMS true.
  * -> Open ticket TKT-192907 (newsletter), created Jun 14, "Customer reported a minor account issue", billing-queue, no order linked.
  * ✅ Account verified current; TKT-192907 open (billing-queue) reported.
* 🔴 (20:00) User asked whether router shipment is on the way.
  * -> ORD-7299 wifi router (RT-AX6), $179 subtotal, $193.77 total incl. $14.77 tax, Apple Pay 1019. Placed Jun 22, EWR-1, fraud score 0.188.
  * -> SHIP-TO MISMATCH: 4704 Beacon St, Madison WI 53774 vs profile 8338 Sparrow Pl, Tucson AZ. Not yet confirmed with user.
  * -> DHL 2-day, tracking JD014608057425, in_transit, est. Fri Jun 26. Last events: SEA-1-HUB Jun 21, ORD-7-HUB Jun 21, DFW-4-HUB Jun 23.
  * -> Assistant said on its way, arriving Friday. 🟡 Re-check before stating; confirm Madison address with user.
```
