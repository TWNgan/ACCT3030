<div class="idx"><b>ACCT3030 FINAL CHEAT SHEET</b> (IFRS · 8 Dec 2026)<br>
<b>Side 1:</b> [0] Dr/Cr · [1] Cash/AR · [2] Inv · [3] PPE · [4] Intangibles<br>
<b>Side 2:</b> [5] Liab · [6] Equity · [7] Ratios, Traps, PV &amp; Short Forms<br>
<b>[0] Dr/Cr Survival:</b> <code>Dr↑</code> Assets, Exp, Div, Treasury Sh · <code>Cr↑</code> Liab, Equity, Rev, Contra-Assets (AFDA, Acc.Dep). <b>Every JE: Total Dr = Total Cr!</b></div>

# 1. Cash & Receivables (Ch 6) {cash}

## [1A] Cash & Classification
- **Cash**: currency, unrestricted bank deposits, savings, petty cash, change funds, money orders, certified/cashier's cheques, bank drafts.
- **Cash Equivalents**: liquid, known cash, insignificant risk; **maturity <3m AT ACQUISITION** (⚠ NOT SFP date). 3–12m = Short-term investments.
- **Non-Cash Traps**: Postdated cheques/IOUs → Receivables; Travel advances → Non-trade AR; Postage → Prepaid/supplies; Unmailed cheques → Add back to Cash & AP.
- **Restricted Cash / Compensating Balances**: segregate (Current/Non-current per obligation); disclose in notes.
- **Bank Overdrafts (IFRS)**: **Current Liability**; offset in Cash ONLY if repayable on demand + integral cash management/offsetting at **same bank**.

## [1B] Bank Reconciliation & Petty Cash
- **Bank** (NO JE): `Bank + Deposits in transit − Outstanding cheques ± Bank errors = Adj. cash`.
- **Book** (JE): `Book + Collections − NSF − Bank charges ± Book errors = Adj. cash`.
- **Petty Cash**: Establish `Dr Petty Cash / Cr Cash`. Replenish `Dr Expenses (± Cash Over & Short) / Cr Cash` (⚠ never touch Petty Cash).

## [1C] AR Recognition, Discounts & Returns
- **Control (5)**: payment right, legal title, possession, risks/rewards transferred, buyer acceptance.
- **Trade Discounts**: NOT recorded; deduct from list price.
- **Cash Discounts (`2/10, n/30`)**:
  - **Gross**: Sale 100%; in-period `Dr Cash, Sales Discounts (contra-rev) / Cr AR`; late `Dr Cash / Cr AR`.
  - **Net**: Sale 98%; in-period `Dr Cash / Cr AR`; late `Dr Cash / Cr AR (98%), Sales Discounts Forfeited (Other inc.)`.
- **Returns (IFRS 15)**: Sale `Dr AR / Cr Sales Rev (net), Return Liability`. Allowance `Dr Return Liability / Cr AR`.

## [1D] Uncollectibles (Allowance) & Slide 22
- **IFRS**: Allowance required if material (Direct write-off fails matching & CRV).
- `Cash Realizable Value = Gross AR − AFDA` (contra-asset, Cr.).
- **Slide 22 SFP Order (IFRS)**: Prepaid → Inventory → AR less AFDA (= Net AR) → Cash.
- **JE**: Est. `Dr Bad Debt Exp / Cr AFDA`. Write-off `Dr AFDA / Cr AR` (⚠ Net AR & NI unchanged). Recovery: (1) `Dr AR / Cr AFDA`, (2) `Dr Cash / Cr AR` (⚠ Assets & NI unchanged; Net AR↓).
- **Aging Schedule** = **Req. End AFDA**: `Bad Debt Exp = Req. End AFDA − Unadj. Cr.` (or `+ Unadj. Dr.`). *Plug-in*: Req 10k, Unadj Cr 2k → `Dr BDE 8k / Cr AFDA 8k` (if Unadj **Dr** 2k → `12k`). (%-of-sales ignores unadj. bal).

## [1E] Notes Receivable & Effective-Interest
- **Short-term**: Face less allowance. **Long-term**: PV at **Market rate (`i`)**.
- `PV = Face×PVIF(n,i) + Int×PVIFA(n,i)` (Zero-int: `Face×PVIF`).
- `Stated = Market` → Par; `<` → Discount; `>` → Premium.
- `Cash Rec = Face×Stated`; `Int Rev = Beg. CA×Market`; `Amort = |Int Rev − Cash Rec|`. *Plug-in* ($100k, 6% stated, 8% mkt, 3yr): `PV = 100k×.7938 + 6k×2.5771 = 94,843`; `Y1 Int Rev = 94,843×8% = 7,587`; `Cash = 6,000`; `Amort = 1,587`; `End CA = 96,430`.
- Discount: CA↑, Int Rev↑, Amort↑. Premium: CA↓, Int Rev↓, Amort↑.
- **Net Method (IFRS)**: Issue `Dr NR(PV) / Cr Cash`. Disc `Dr Cash, NR / Cr Int Rev`. Prem `Dr Cash / Cr NR, Int Rev` (Gross uses Disc/Prem on NR; same CA).
- **Property Exchange**: No/unreasonable rate or face ≠ cash price → NR at **FV of property**; `Gain/Loss = FV − BV`.

## [1F] Derecognition (IFRS 9) & Ratios
- **Without Recourse (Sale)**: `Dr Cash, Due from Factor, Loss on Sale / Cr AR`.
- **With Recourse (Secured Borrowing)**: keep AR; `Dr Cash, Finance Charge / Cr Recourse Liability`.
- `AR Turnover = Net Credit Sales ÷ Avg Net Trade AR`; `DSO = 365 ÷ AR Turnover`.

# 2. Inventories Valuation (Ch 8) {inv}

## [2A] Product vs Period Costs & Discounts
- **Product costs** (capitalize → COGS when sold): *Mfg*: DM, DL, Mfg OH. *Merch*: Purchase price, import duties/tariffs, **Freight-in**, acquisition handling/packaging/warehousing.
- **Period costs** (expense now): Selling, **Freight-out**, store salaries, advertising, G&A (office rent, legal, corp. insurance), finance costs.
- **Purchase Discounts (IAS 2: reduce inv cost)**:
  - *Gross*: Buy `Dr Purchases / Cr AP`; Pay in disc `Dr AP / Cr Purch Disc, Cr Cash`.
  - *Net*: Buy `Dr Purchases (net) / Cr AP`; Pay late `Dr AP, Dr Purch Disc Lost / Cr Cash`.

## [2B] Cost Flow & Inventory Errors
- **FIFO**: Perpetual = Periodic **always**. **Avg**: Weighted-Avg (Periodic) ≠ Moving-Avg (Perpetual). **LIFO**: **PROHIBITED (IAS 2)**.
- **Error A (Only EI understated)**: Yr 1: Inv↓, COGS↑, NI↓, RE↓, WC↓, CR↓. Yr 2: BI↓, COGS↓, NI↑, End RE **Correct (counterbalanced)** ⚠ Both yrs' IS misstated!
- **Error B (Purchases & EI both understated equally)**: COGS/NI/RE/WC = **0**; Inv↓, AP↓, **CR ↑ (Overstated if CR>1)** ⚠ 必考!

## [2C] LCNRV Rule (IAS 2) & NRV Exceptions
- `NRV = Est. Selling Price − Est. Costs to Complete − Est. Costs to Sell`.
- Apply **Item-by-item** (lowest, IAS 2 default) > Major groups > Total (prohibited).
- **Write-down** (Cost 82k, NRV 70k → 12k):
  - *COGS Method*: `Dr COGS 12k / Cr Inv (or Allowance) 12k` (hides loss).
  - *Loss Method* (preferred): `Dr Loss Due to Decline to NRV 12k / Cr Allowance 12k` (GP undistorted).
- **Reversal**: IFRS **requires** reversal on NRV recovery (`Dr Allowance / Cr Recovery of Inv Loss`), **capped at original cost** ⚠ (US GAAP prohibits).
- **NRV Exception (>cost)**: Agricultural assets (IAS 41), Broker-trader commodities.

## [2D] Purchase Commitments (Onerous)
- Non-cancellable fixed-price; Market < Contract:
  - Yr-end: `Dr Unrealized Holding Loss—Income / Cr Est. Liab on Purchase Commitments`.
  - Delivery: `Dr Purchases (Market), Dr Est. Liab / Cr Cash (Contract)`.
  - Recovery before delivery: `Dr Est. Liab / Cr Unrealized Holding Gain` (cap = prior loss).

## [2E] Gross Profit Method (Interim/Fire Only)
- `GAS = BI + Purchases + Freight-in − Purch Ret/Allow − Purch Disc`.
- `Est. COGS = Net Sales × (1 − GP% on Sales)` OR `Net Sales ÷ (1 + Markup% on Cost)`. `Est. EI = GAS − Est. COGS`.
- `GP% = Markup ÷ (1 + Markup)` | `Markup = GP% ÷ (1 − GP%)`.
- Benchmarks: `20% Sales=25% Cost` | `25% Sales=33⅓% Cost` | `33⅓% Sales=50% Cost`.
- ⚠ Deduct **Sales Returns**; **IGNORE Sales Discounts**!
- `Fire Loss = Est. EI − Undamaged (at cost) − Salvage − Goods in Transit (FOB Ship)`.

## [2F] Retail Inventory Method (RIM) & Ratios
- **Conventional (LCNRV)**: Ratio **AFTER Net Markups, BEFORE Net Markdowns** → lower ratio & EI. *Plug-in*: `Ratio = GAS Cost ÷ (GAS Retail + Net Markups)`; `End Retail = GAS Retail + Net Markups − Net Markdowns − Net Sales − Normal Short − Emp Disc`; `End Cost = End Retail × Ratio`.
- **Cost Method**: Ratio **AFTER both Net Markups & Net Markdowns** → higher ratio & EI.

| Special Item | Cost | Retail | Timing | Ratio |
| :--- | :-: | :-: | :-: | :-: |
| Freight-in | + | — | Before | ↑ |
| Purchase returns | − | − | Before | ~0 |
| Purch disc/allow | − | — | Before | ↓ |
| Transfers-in | + | + | Before | ~0 |
| **Abnormal shortage** | **−** | **−** | **Before** | ~0 |
| **Normal shortage** | — | **−** | **After** | 0 |
| **Employee discounts** | — | **−** | **After** | 0 |
| Sales discounts | — | — | Ignore | 0 |

- Long-cycle inv (>1 yr, whisky) = **Current Asset**. `Inv Turn = COGS ÷ Avg Inv` | `Days = 365 ÷ Inv Turn`.

# 3. PPE & Impairments (IAS 16/20/23/36) {ppe}

## [3A] PPE Initial Cost (IAS 16)
- **Capitalize**: Purchase price + non-refundable taxes/duties − trade/cash discounts + freight, transit insurance, installation, testing, closing/attorney/recording fees, grading/clearing, **net old-bldg demolition** (→ **Land**).
- **Land vs Improvements**: Freehold land = **no dep.**; finite-life (fences, parking, driveways) → **Land Improvements** (depreciated).
- **Self-constructed**: DM + DL + **pro-rata OH** + IAS 23 interest. Expense abnormal waste, training, post-ready insurance, ordinary repairs.
- **Lump-sum**: Allocate by **relative fair values**.

## [3B] IAS 23 Borrowing Costs
- **Qualifying asset**: Substantial time to get ready. **Start** (ALL 3): expenditures + activities + borrowing costs incurred. **Stop**: substantially complete.
- **Specific**: `Actual specific interest − Temp. inv. income` (⚠ 唔乘 WAAE!).
- **General**: `WAAE × Cap Rate` (≤ actual general int). `Cap Rate = General Int ÷ General Principal`.
- **Mixed**: Allocate expenditures **chronologically to specific first**; only **remainder** enters General WAAE!
```text
Dr Buildings (Cap.)   Spec + Gen Cap.
Dr Interest Expense   Actual Gen − Gen Cap.
   Cr Cash               Actual Spec + Gen
Dr Cash               Temp. Inv. Income
   Cr Buildings (Cap.)   Temp. Inv. Income
```

## [3C] Deferred, Shares, Exchanges, Grants
- **Deferred**: PPE at **PV**; effective-interest (`Int = Beg. CA × Market Rate`).
- **Shares**: PPE at **share market price** (`Cr Share Capital` par, `Cr Share Premium`).
- **Non-monetary exchange**:
  - **Commercial substance**: New = `FV given + Cash paid (− rec.)`; **recognize all Gain/Loss** (`FV − CA`).
  - **No commercial substance**: New = `CA given + Cash paid (− rec.)`; **NO Gain/Loss**.
- **Govt Grants (IAS 20)**: (1) `Cr Deferred Grant Rev` (amortize → higher Assets/Liab) OR (2) `Cr Asset` (lower dep.). ⚠ **Identical Net Income**!

## [3D] Depreciation, Estimates & Depletion
- **SL**: `(Cost − RV) ÷ Life` | **Activity**: `[(Cost − RV) ÷ Total Units] × Used`.
- **DDB**: `Beg. BV × (2 ÷ Life)` (⚠ 唔減 RV，但唔可跌穿 RV!).
- **Component Dep. (IAS 16)**: Separate dep. for significant parts w/ different lives.
- **Estimate Change**: **Prospective**: `(CA − New RV) ÷ New Remaining Life`.
- **Depletion**: `Rate = (Cost − RV) ÷ Est. Units`. `Dr Inventory / Cr Acc. Depletion` (⚠ 賣出先入 COGS!).

## [3E] IAS 36 Impairment & Reversal
- `Recoverable = max(FVLCD, VIU)`. If `CA > Recoverable`: `Dr Loss on Impairment / Cr Acc. Dep`.
- **Held for Sale (IFRS 5)**: Lower of CA or FVLCD; **NO depreciation**!
- **Reversal (NEVER Goodwill)**: `Dr Acc. Dep / Cr Recovery of Impairment Loss`. **Ceiling**: new CA **≤ historical depreciated CA** without impairment! *Plug-in*: $100k/5yr SL → Y2 CA 60k → imp to 45k → Y3 dep 15k → CA 30k; Y3 Recov 50k → Ceiling = unimpaired Y3 CA **40k** → max reversal = `40k − 30k = 10k`.
- **CGU Loss**: Goodwill first → pro-rata to others (not below max of FVLCD, VIU, 0).

## [3F] IAS 16 Revaluation & Disposal
- **Class-by-class**: Revalue **all assets** in chosen class.
- **Up**: `Cr Revaluation Surplus (OCI)` (reverses prior P&L loss first).
- **Down**: Offset existing **OCI** first → excess to **P&L** (⚠ AOCI 永遠唔可以負數!).
- **Elimination JE**: `Dr Acc. Dep / Cr or Dr Asset (to FV) / Cr OCI`. Surplus → RE directly (no P&L recycling).
- **Disposal**: Update dep. → derecognize Cost & Acc. Dep → `Gain/Loss = Proceeds − CA`.

---page---

# 4. Intangible Assets (IAS 38 / IFRS 3) {intangibles}

## [4A] IAS 38 Definition & R&D Criteria
- **Intangible**: identifiable, non-monetary asset without physical substance (non-current).
- **Purchased**: purchase price + legal/registration fees + direct ready-for-use costs.
- **Business combo (IFRS 3)**: record acquiree's identifiable intangibles at **FV** even if $0 on acquiree's books (e.g., customer relationships).
- **Internally generated**:
  - **Research**: ALWAYS expense as incurred.
  - **Development**: capitalize ONLY from date **ALL 6 criteria** met: (1) Technical feasibility, (2) Intention to complete, (3) Ability to use/sell, (4) Probable future economic benefits, (5) Adequate resources, (6) Reliable cost measurement.
- ⚠ **NEVER capitalize**: prior expensed research (no retroactive cap), internal goodwill, brands, customer lists, advertising, training, start-up costs.

## [4B] Amortization & Intangible Types
- **Finite**: start when *available for use*; **shorter of legal or useful life**; `RV = 0` unless 3rd-party buyback/active market; life revision = prospective.
- **Indefinite**: NO amortization; annual impairment test.

| Type | Examples | Accounting |
| :--- | :--- | :--- |
| Market | Trademarks, domains | Indefinite → no amort; annual test |
| Customer | Purchased lists | Finite → amortize over useful life |
| Artistic | Copyrights (life+70/50yr) | Finite → amortize (< legal) |
| Contract | Franchises, licenses | Finite; minimal-cost perpetual → no amort |
| Tech | Patents (20yr), software | Cap successful defense; exp unsuccessful |

## [4C] Goodwill & Bargain Purchase (IFRS 3)
- Business combinations ONLY; NEVER internal goodwill.
- `FV Identifiable Net Assets = FV Assets (incl. unrecorded intangibles) − FV Liab − DTL`.
- `DTL = (FV − Tax base) × Tax rate` (e.g., HK 16.5% on non-deductible customer list: `$12M × 16.5% = $1.98M`).
- **Goodwill**: `Consideration > FV Net Assets` → `Dr Assets (FV), Dr Goodwill / Cr Liab, Cr DTL, Cr Cash`. Indefinite, no amort, annual CGU test.
- **Bargain Purchase**: `Consideration < FV Net Assets` → `Cr Gain on Acquisition` (Other rev & gains, continuing ops).

## [4D] Impairment & BrightLife Case
- `Recoverable = max(FVLCD, VIU)`. **Limited-life**: indicator test; reversal permitted (cap = unimpaired historical CA). **Indefinite (non-GW)**: annual test; reversal permitted (cap = orig cost). **Goodwill**: annual CGU test; **NEVER reversed** ⚠!
- **BrightLife**: Cap dev ($600k) boosts Y1 profit (`+$600k − amort`), same lifetime profit & cash flow. Shifting research → dev = earnings management red flag (IFRS breach, future amort drag, impairment risk).

# 5. Liabilities & Provisions (IAS 37 / IAS 1) {liab}

## [5A] IAS 37 Provisions — Core Rules
- **Provision**: liability of uncertain timing/amount (CL or NCL).
- **3 Criteria** (ALL): (1) **Present obligation** (legal/constructive) from past event; (2) **Probable (>50%)** outflow; (3) **Reliable estimate**.
- **Constructive**: past practice, published policy, or specific announcement creating **valid expectation**.
- **Best estimate**: Single (lawsuit) = **most likely outcome**; large population (warranties) = **expected value** `Σ(Prob × Cost)`. Discount at **pre-tax rate** if material.
- **General risks** (war/strike): NO provision, NO note. High-risk area (typhoons) w/ exposure: **note only**.

## [5B] Lawsuits, Warranties & Premiums
- **Lawsuits**: Cause MUST be on/before SFP date. Accrue **best estimate** (NOT claim). Probable + unestimable = note only.
- **Assurance Warranty (IAS 37)**: Quality guarantee. Expense total est. at sale: `Dr Warranty Exp / Cr Cash/Inv` + `Dr Warranty Exp / Cr Warranty Liab`. Next yr: `Dr Warranty Liab / Cr Cash/Inv`.
- **Service Warranty (IFRS 15)**: Paid extended. `Dr Cash / Cr Sales Rev, Unearned Warranty Rev`. Recognize **SL** over extended period (⚠ starts ONLY after assurance ends!); expense repairs as incurred.
- **Premiums**: `Dr Inv of Premiums / Cr Cash`. Redeem `Dr Cash, Premium Exp (net) / Cr Inv of Premiums`. Yr-end `Dr Premium Exp / Cr Premium Liab` (`Est − Redeemed`).
- **IFRS 15 Customer Rebate**: ⚠ `Dr Revenue / Cr Payable to Customer` (reduces revenue, NOT Selling Exp).

## [5C] Environmental (ARO), Onerous & Restructuring
- **Environmental / ARO**:
  1. Init: `Dr Plant Asset (PV) / Cr Env Liab (PV)`
  2. Dep: `Dr Dep Exp (PV ÷ n) / Cr Accum Dep`
  3. Unwind: `Dr Interest Exp (Beg Liab × r) / Cr Env Liab` (compounds to FV)
  4. Settle: `Dr Env Liab (FV) / Cr Cash` + Gain/Loss plug. (`Total Dep + Int = FV`).
- **Onerous Contract**: Measure at **least net cost** = `min(Direct Fulfillment Cost − Rev, Exit Penalty)`. ⚠ Impair dedicated assets FIRST!
- **Restructuring**: Needs (1) **detailed formal plan** AND (2) **announcement/start BEFORE yr-end** (⚠ board approval alone = $0). **Incl**: severance, lease/contract termination, onerous contracts. **Excl**: retraining/relocating, moving assets, new systems, marketing, future op losses.

## [5D] Contingencies (IAS 37) & Current Liab (IAS 1)
| Outcome | Prob | Loss / Liability | Gain / Asset |
| :--- | :--- | :--- | :--- |
| Virtually certain | ≥90% | **Record Provision** | **Record Asset** |
| Probable | 51–89% | **Record Provision** | **Disclose only** |
| Possible | 5–50% | **Disclose only** | No disclosure |
| Remote | <5% | No disclosure | No disclosure |

- **Refinancing (IAS 1)**: ST debt = **CL** unless right to defer ≥12m exists **AT SFP date** (⚠ post-yr-end agreement = still CL).
- **NOT a liability**: Share dividends distributable; undeclared cumulative pref. div in arrears (note only).
- **VAT**: `Sales Rev = Total Cash ÷ (1 + rate)`; VAT = CL.

# 6. Equities (Ch 14, IFRS) {equity}

## [6A] Equity Components & Share Issuance
- **4 Proportional Rights**: Profits/losses, Voting, Liquidation, **Preemptive right**.
- **6 Components**: Share Capital, Share Premium, Retained Earnings, AOCI, Treasury Shares (contra-equity), NCI. `Outstanding = Issued − Treasury`.
- **Par/No-Par**: `Dr Cash / Cr Share Cap (par), Cr Share Prem` (True no-par: all to Share Cap).
- **Share Issue Costs (IAS 32)**: Deduct from `Share Prem` (⚠ NEVER P&L).
- **Lump-Sum**: *Proportional* (all FVs known): `Proceeds × (Class FV ÷ Total FV)`. *Incremental* (1 FV known): known FV first, remainder to unknown.
- **Non-Cash Priority**: (1) FV of property/service → (2) FV of shares → (3) DCF valuation.
- **Preference Shares**: *Cumulative* omitted = **Dividends in Arrears** (note only; pay arrears+current before ordinary). *Mandatorily Redeemable (IAS 32)* = **Financial Liability** (div = Int Exp).

## [6B] Treasury Shares (Cost Method) & Retirement
- **Contra-equity** (⚠ NOT asset; no voting/div). **NEVER hit P&L!**
- **Buyback**: `Dr Treasury Shares (cost) / Cr Cash` (Assets↓, Equity↓).
- **Reissue > cost**: `Dr Cash / Cr Treasury Shares (cost), Cr Share Prem—Treasury`.
- **Reissue < cost**: `Dr Cash, Dr Share Prem—Treasury (to $0), Dr RE (rem.) / Cr Treasury Shares` ⚠ NEVER debit `Share Prem—Ord` or P&L! Both >/< cost **INCREASE Assets & Equity**.
- **Retirement** (Equity 0): *Par*: `Dr Share Cap (par), Dr Share Prem—Ord (orig), Dr RE (excess) / Cr Treasury`. *No-Par*: `Dr Share Cap (orig), Dr RE (excess) / Cr Treasury`.

## [6C] Dividends & Share Splits (IFRS)
- **All dividends reduce Total Equity EXCEPT Share Dividends**. No div on Treasury Shares.
- **Cash**: Decl `Dr RE / Cr Div Payable` (CL↑, WC↓, Eq↓). Pay `Dr Div Payable / Cr Cash` (Assets↓, CL↓; WC & Eq 0).
- **Property**: Decl (1) `Dr Asset / Cr Gain—Income (P&L)` to FV; (2) `Dr RE / Cr Prop Div Payable (FV)`. Dist `Dr Prop Div Payable / Cr Asset`.
- **Liquidating**: `Dr RE (earnings), Dr Share Prem—Ord (return of cap) / Cr Div Payable`.
- **Share Div (IFRS)**: At **PAR VALUE** (⚠ NOT FV!): Decl `Dr RE / Cr Ord Share Div Distributable (Equity!)`; Dist `Dr Ord Share Div Distributable / Cr Share Cap`.
- **Share Split**: **No JE**. Shares↑, Par/sh↓, Total Par & RE unchanged.

# 7. Financial Ratios & Impact Matrix {ratios}

## [7A] All 17 Core Ratios (W3-4 S33-36) + Extensions
- **Flow ÷ Stock → Average** (`(Beg+End)/2`). **Stock ÷ Stock → Ending**.

| Ratio | Formula | Trap / Extension |
| :--- | :--- | :--- |
| **1. Current** | `CA ÷ CL` | `WC = CA − CL` |
| **2. Quick** | `(Cash + ST Inv + Net AR) ÷ CL` | ⚠ Excl. Inv & Prepaids |
| **3. Curr Cash Debt** | `OCF ÷ Avg CL` | Cash ST liquidity |
| **4. AR Turnover** | `Net Credit Sales ÷ Avg Net AR` | `DSO = 365 ÷ Turn` |
| **5. Inv Turnover** | `COGS ÷ Avg Inv` | ⚠ **COGS**; `Days = 365 ÷ Turn` |
| **6. Asset Turn** | `Net Sales ÷ Avg Total Assets` | `ROA = PM × Asset Turn` |
| **7. Profit Margin** | `NI ÷ Net Sales` | NI per $1 sales |
| **8. ROA** | `NI ÷ Avg Total Assets` | Overall asset return |
| **9. ROE** | `(NI − Pref Div) ÷ Avg Ord Eq` | ⚠ Deduct Pref Div & Eq |
| **10. EPS** | `(NI − Pref Div) ÷ Wtd-Avg Ord` | Per ordinary share |
| **11. P/E** | `Market Price ÷ EPS` | Growth multiple |
| **12. Payout** | `Cash Div ÷ NI` *(Ord: `÷ (NI−Pref)`)* | ⚠ **Cash** div only |
| **13. Debt/Assets** | `Total Liab ÷ Total Assets` | `D/E = Liab ÷ Eq` |
| **14. TIE** | `(NI + Int Exp + Tax Exp) ÷ Int` | ⚠ Add **Int + Tax** (EBIT) |
| **15. Cash Debt** | `OCF ÷ Avg Total Liab` | Cash LT solvency |
| **16. BVPS** | `Ord Equity ÷ End Out Ord Sh` | ⚠ **Ending**; `Out=Iss−Treas` |
| **17. FCF** | `OCF − CapEx − Cash Div` | Discretionary cash ($) |

## [7B] Math Shortcut & Transaction Impact Matrix
- **Same `±X` to Num & Denom**: Ratio `>1`: `−X` → ↑, `+X` → ↓. Ratio `<1`: `+X` → ↑, `−X` → ↓. (Assume CR>1, QR>1, NI>0):

| Event | CR | QR | D/A | ROA/ROE | BVPS | Turnover |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| Write-off AR (Allow) | — | — | — | — | — | AR: — ⚠ |
| Bad debt expense | ↓ | ↓ | ↑ | ↓ | ↓ | AR: ↑ |
| LCNRV write-down | ↓ | — | ↑ | ↓ | ↓ | Inv: ↑ ⚠ QR— |
| Buy Inv on account | ↓ | ↓ | ↑ | — | — | Inv: ↓ |
| Capitalize vs Exp | — | — | ↓ | ↑(Y1) | ↑ | Asset: ↓ |
| PPE/GW Impairment | — | — | ↑ | ↓ | ↓ | Asset: ↑ |
| PPE Up Reval (OCI) | — | — | ↓ | ↓ | ↑ | Asset: ↓ |
| Pay AP with cash | ↑ | ↑ | ↓ | — | — | Asset: ↑ |
| Issue LT Bonds | ↑ | ↑ | ↑ | ↓ROA | — | Asset: ↓ |
| Declare Cash Div | ↓ | ↓ | ↑ | ↑ROE | ↓ | Pay: CR↑, D/A↓ |
| Share Dividend | — | — | — | — | ↓ | Eq—; Shares↑ |
| Share Buyback | ↓ | ↓ | ↑ | ↑ | ↑if P<BV | ↓if P>BV |

## [7C] Week 12 Canvas Cases (Section B Critiques)
- **DragonTech (ROE 24.2% vs ROA 8.8%)**: Boosted by **leverage** (D/E 2.0×, TIE 3.8×) + **$300M buyback** → higher risk ≠ better ops.
- **Harbor (Payout 30%→70%)**: Red flags = CapEx↓ ($280M→$50M) + LT Debt↑ ($500M→$900M). Check OCF, FCF, expansion, debt maturity.
- **Pearl (BVPS $2→$3, Mkt $3.60→$3.10)**: Buyback boosted BVPS while wealth fell. **4 Limits**: Historical cost, missing intangibles, buyback distortion, ignores future CFs.

## [7D] Section B Phrases & IFRS Kill-List
- **RAC Answer Structure**: (1) **Rule** (cite IAS/IFRS + exact criteria), (2) **Apply** (quote $ & %), (3) **Conclude** (Agree/Disagree + earnings quality impact).
- **IFRS vs US GAAP Exam Traps**:
  - **LIFO**: PROHIBITED (IAS 2).
  - **LCNRV Reversal**: REQUIRED up to orig cost (IAS 2).
  - **PPE Revaluation**: Permitted by class; OCI up, P&L down (IAS 16).
  - **Impairment**: 1-step `CA vs max(FVLCD, VIU)`; reversal permitted EXCEPT **Goodwill NEVER reversed** (IAS 36).
  - **Development Costs**: Capitalize if **ALL 6 criteria** met (IAS 38); Research ALWAYS expense.
  - **Provisions**: `Probable` = **>50%** (IAS 37); single = most likely, population = expected value.
  - **Share Dividends**: At **PAR VALUE** (not FV).
  - **Bank Overdrafts**: Current Liability unless repayable on demand + integral cash management.
  - **Refinancing (IAS 1)**: Right to defer ≥12m must exist **AT SFP date**.

## [7E] Quick PVIF / PVIFA Reference
**PVIF** `1÷(1+i)^n` *(Single sum)*:
| n | 5% | 6% | 8% | 10% | 12% |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | .9524 | .9434 | .9259 | .9091 | .8929 |
| 2 | .9070 | .8900 | .8573 | .8264 | .7972 |
| 3 | .8638 | .8396 | .7938 | .7513 | .7118 |
| 4 | .8227 | .7921 | .7350 | .6830 | .6355 |
| 5 | .7835 | .7473 | .6806 | .6209 | .5674 |

**PVIFA** `[1−PVIF]÷i` *(Ordinary annuity; semi: `i÷2, n×2`)*:
| n | 5% | 6% | 8% | 10% | 12% |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | .9524 | .9434 | .9259 | .9091 | .8929 |
| 2 | 1.8594 | 1.8334 | 1.7833 | 1.7355 | 1.6901 |
| 3 | 2.7232 | 2.6730 | 2.5771 | 2.4869 | 2.4018 |
| 4 | 3.5460 | 3.4651 | 3.3121 | 3.1699 | 3.0373 |
| 5 | 4.3295 | 4.2124 | 3.9927 | 3.7908 | 3.6048 |

## [7F] Accounting Terms & Short Forms Decoder
| Short | Full Term (中文) |
| :--- | :--- |
| **AFDA** | Allowance for Doubtful Accts (呆壞帳備抵) |
| **AOCI** | Accum. Other Comp. Income (累計其他全面收益) |
| **AP/AR** | Accts Payable / Receivable (應付/應收帳款) |
| **ARO** | Asset Retirement Obligation (資產復原義務) |
| **BDE** | Bad Debt Expense (壞帳費用) |
| **BI/EI** | Beg. / Ending Inventory (期初/期末存貨) |
| **BV/CA** | Book Value / Carrying Amt (帳面值) |
| **BVPS** | Book Value Per Share (每股帳面值) |
| **CGU** | Cash-Generating Unit (現金產出單元) |
| **CL/NCL** | Current / Non-Current Liab (流動/非流動負債) |
| **COGS** | Cost of Goods Sold (銷貨成本) |
| **CR/QR** | Current / Quick Ratio (流動/速動比率) |
| **CRV** | Cash Realizable Value `AR−AFDA` (可變現淨值) |
| **D/A, D/E** | Debt-to-Assets / Equity (負債資產/權益比) |
| **DDB/SL** | Double-Declining / Straight-Line (折舊法) |
| **DM/DL/OH** | Direct Mat./Labor/Overhead (製造成本) |
| **DSO** | Days Sales Outstanding (收款天數) |
| **DTL** | Deferred Tax Liability (遞延稅項負債) |
| **EBIT** | Earnings Before Int & Tax (息稅前盈利) |
| **ECL** | Expected Credit Loss (預期信貸損失) |
| **FCF/OCF** | Free / Operating Cash Flow (自由/經營現金流) |

| Short | Full Term (中文) |
| :--- | :--- |
| **FVLCD** | FV Less Costs of Disposal (公允值減處置費) |
| **GAS** | Goods Available for Sale (可供銷售商品) |
| **GW** | Goodwill (商譽) |
| **LCNRV** | Lower of Cost or NRV (成本與NRV孰低) |
| **NCI** | Non-Controlling Interest (非控股權益) |
| **NI/P&L** | Net Income / Profit or Loss (淨利潤/損益) |
| **NR/NRV** | Notes Rec. / Net Realizable Val (應收票據/可變現淨值) |
| **NSF** | Non-Sufficient Funds (存款不足退票) |
| **OCI** | Other Comp. Income (其他全面收益) |
| **PPE** | Property, Plant & Equip (物業廠房設備) |
| **PV/PVIF** | Present Value / Interest Factor (現值/係數) |
| **RE/SP** | Retained Earnings / Share Prem (留存收益/股本溢價) |
| **RIM** | Retail Inventory Method (零售存貨法) |
| **ROA/ROE** | Return on Assets / Equity (資產/權益回報率) |
| **RV** | Residual (Salvage) Value (殘值) |
| **SFP** | Statement of Fin. Position (財務狀況表 B/S) |
| **TIE** | Times Interest Earned (利息保障倍數) |
| **VIU** | Value in Use (使用價值 — 未來CF現值) |
| **WAAE** | Wtd-Avg Accum. Expenditures (加權累計支出) |
| **WC** | Working Capital `CA−CL` (營運資金) |
