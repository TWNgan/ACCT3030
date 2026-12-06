# Cash & Receivables (Ch 6)

## Cash & Classification
- **Cash**: currency, unrestricted deposits, savings, petty cash, change funds, money orders, certified/cashier's cheques, bank drafts.
- **Cash Equivalents**: liquid, known cash, insignificant risk; **maturity <3m AT ACQUISITION** (⚠ NOT SFP date). 3–12m = Short-term investments.
- **Non-Cash Traps**: Postdated cheques/IOUs → Receivables; Travel advances → Non-trade AR; Postage → Prepaid/supplies; Unmailed cheques → Add back to Cash & AP.
- **Restricted Cash / Compensating Balances**: segregate (Current/Non-current per obligation); disclose in notes.
- **Bank Overdrafts (IFRS)**: **Current Liability**; offset in Cash ONLY if repayable on demand + integral cash management/offsetting at **same bank**.

## Bank Reconciliation & Petty Cash
- **Bank** (NO JE): `Bank + Deposits in transit - Outstanding cheques +/- Bank errors = Adj. cash`.
- **Book** (JE): `Book + Collections - NSF - Bank charges +/- Book errors = Adj. cash`.
- **Petty Cash**: Establish `Dr. Petty Cash / Cr. Cash`. Replenish `Dr. Expenses (+/- Cash Over & Short) / Cr. Cash` (⚠ never touch Petty Cash).

## AR Recognition, Discounts & Returns
- **Control (5)**: payment right, legal title, possession, risks/rewards transferred, buyer acceptance.
- **Trade Discounts**: NOT recorded; deduct from list price.
- **Cash Discounts (`2/10, n/30`)**:
  - **Gross**: Sale 100%; in-period `Dr. Cash, Sales Discounts (contra-rev) / Cr. AR`; late `Dr. Cash / Cr. AR`.
  - **Net**: Sale 98%; in-period `Dr. Cash / Cr. AR`; late `Dr. Cash / Cr. AR (98%), Sales Discounts Forfeited (Other inc.)`.
- **Returns (IFRS 15)**: Sale `Dr. AR / Cr. Sales Rev (net), Return Liability`. Allowance `Dr. Return Liability / Cr. AR`.

## Uncollectible Accounts (Allowance)
- **IFRS**: Allowance required if material (Direct write-off fails matching & CRV).
- `Cash Realizable Value = Gross AR - AFDA` (contra-asset, Cr.).
- **Slide 22 SFP Order (IFRS)**: Prepaid → Inventory → AR less AFDA (= Net AR) → Cash.
- **JE**: Est. `Dr. Bad Debt Exp / Cr. AFDA`. Write-off `Dr. AFDA / Cr. AR` (⚠ Net AR & NI unchanged). Recovery: (1) `Dr. AR / Cr. AFDA`, (2) `Dr. Cash / Cr. AR` (⚠ Assets & NI unchanged; Net AR↓).
- **Aging Schedule** = **Req. End AFDA**: `Bad Debt Exp = Req. End AFDA - Unadj. Cr.` (or `+ Unadj. Dr.`). (%-of-sales ignores unadj. bal).

## Notes Receivable & Effective-Interest
- **Short-term**: Face less allowance. **Long-term**: PV at **Market rate (`i`)**.
- `PV = Face×PVIF(n,i) + Int×PVIFA(n,i)` (Zero-int: `Face×PVIF`).
- `Stated = Market` → Par; `<` → Discount; `>` → Premium.
- `Cash Rec = Face×Stated`; `Int Rev = Beg. CA×Market`; `Amort = |Int Rev - Cash Rec|`.
- Discount: CA↑, Int Rev↑, Amort↑. Premium: CA↓, Int Rev↓, Amort↑.
- **Net Method (IFRS)**: Issue `Dr. NR(PV) / Cr. Cash`. Disc `Dr. Cash, NR / Cr. Int Rev`. Prem `Dr. Cash / Cr. NR, Int Rev` (Gross uses Disc/Prem on NR; same CA).
- **Property Exchange**: No/unreasonable rate or face ≠ cash price → NR at **FV of property**; `Gain/Loss = FV - BV`.

## Derecognition (IFRS 9) & Ratios
- **Without Recourse (Sale)**: `Dr. Cash, Due from Factor, Loss on Sale / Cr. AR`.
- **With Recourse (Secured Borrowing)**: keep AR; `Dr. Cash, Finance Charge / Cr. Recourse Liability`.
- `AR Turnover = Net Credit Sales ÷ Avg Net Trade AR`; `DSO = 365 ÷ AR Turnover`.
