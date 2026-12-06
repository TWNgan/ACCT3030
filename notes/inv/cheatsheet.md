## 1. Product vs. Period Costs & Discounts
- **Product costs** (capitalize → COGS when sold):
  - *Manufacturers*: Direct materials, Direct labor, Manufacturing overhead.
  - *Merchandisers*: Purchase price, Import duties/tariffs, **Freight-in**, Acquisition handling/packaging/warehousing.
- **Period costs** (expense immediately): Selling, **Freight-out**, Store salaries, Advertising, G&A (office rent, legal, corporate insurance/utilities), Finance costs.
- **Purchase Discounts** (IAS 2: reduce inventory cost):
  - *Gross*: Buy `Dr Purchases 10k / Cr AP 10k`; Pay in disc `Dr AP 4k / Cr Purch Disc 80, Cr Cash 3,920`.
  - *Net*: Buy `Dr Purchases 9,800 / Cr AP 9,800`; Pay late `Dr AP 5,880, Dr Purch Disc Lost 120 / Cr Cash 6,000`.

## 2. Cost Flow & Inventory Errors
- **FIFO**: Perpetual = Periodic **always**. **Average**: Weighted-Avg (Periodic) ≠ Moving-Avg (Perpetual, recompute each purchase). **LIFO**: **PROHIBITED (IAS 2)**.
- **Error A (Only EI understated)**: Yr 1: Inv ↓, COGS ↑, NI ↓, RE ↓, WC ↓, CR ↓. Yr 2: BI ↓, COGS ↓, NI ↑, End RE **Correct (counterbalanced)** ⚠ Both yrs' IS misstated!
- **Error B (Purchases & EI both understated equally)**: COGS/NI/RE/WC = **No effect**; Inv ↓, AP ↓, **Current Ratio ↑ (Overstated if CR>1)** ⚠ 必考!

## 3. LCNRV Rule (IAS 2)
- `NRV = Est. Selling Price − Est. Costs to Complete − Est. Costs to Sell`.
- Apply **Item-by-item** (lowest, IAS 2 default) > Major groups > Total (prohibited).
- **Write-down** (Cost 82k, NRV 70k → 12k):
  - *COGS Method*: `Dr COGS 12k / Cr Inv (or Allowance) 12k` (hides loss).
  - *Loss Method* (preferred): `Dr Loss Due to Decline of Inv to NRV 12k / Cr Allowance 12k` (GP undistorted).
- **Reversal**: IFRS **requires** reversal on NRV recovery (`Dr Allowance / Cr Recovery of Inv Loss`), **capped at original cost** ⚠. US GAAP prohibits reversal.
- **NRV Exception (>cost allowed)**: Cost hard to determine + quoted market + interchangeable → **Agricultural assets (IAS 41)**, **Broker-trader commodities**.

## 4. Purchase Commitments (Onerous Contracts)
- Non-cancellable fixed-price contract; Market < Contract:
  - Yr 1 End: `Dr Unrealized Holding Loss—Income / Cr Est. Liability on Purchase Commitments`.
  - Delivery: `Dr Purchases (Market), Dr Est. Liability / Cr Cash (Contract)`.
  - Recovery before delivery: `Dr Est. Liability / Cr Unrealized Holding Gain` (capped at prior loss).

## 5. Gross Profit Method (Interim/Fire Only; NOT Annual IFRS)
- `GAS = BI + Purchases + Freight-in − Purch Ret/Allow − Purch Disc`.
- `Est. COGS = Net Sales × (1 − GP% on Sales)` OR `Net Sales ÷ (1 + Markup% on Cost)`. `Est. EI = GAS − Est. COGS`.
- `GP% on Sales = Markup ÷ (1 + Markup)` | `Markup = GP% ÷ (1 − GP%)`.
- Benchmarks: `20% Sales=25% Cost` | `25% Sales=33⅓% Cost` | `33⅓% Sales=50% Cost`.
- ⚠ Deduct **Sales Returns**; **IGNORE Sales Discounts**!
- `Fire Loss = Est. EI − Undamaged Goods (at cost) − Salvage − Goods in Transit (FOB Ship)`.

## 6. Retail Inventory Method (RIM)
- **Conventional (LCNRV)**: Ratio **AFTER Net Markups, BEFORE Net Markdowns** → lower ratio & EI.
- **Cost Method**: Ratio **AFTER both Net Markups & Net Markdowns** → higher ratio & EI.
- Cancellations cannot exceed original markup/markdown.

| Special Item | Cost | Retail | Timing | Ratio |
| :--- | :-: | :-: | :-: | :-: |
| Freight-in | + | — | Before | ↑ |
| Purchase returns | − | − | Before | ~0 |
| Purchase disc/allow | − | — | Before | ↓ |
| Transfers-in | + | + | Before | ~0 |
| **Abnormal shortage** | **−** | **−** | **Before** | ~0 |
| **Normal shortage** | — | **−** | **After** | 0 |
| **Employee discounts** | — | **−** | **After** | 0 |
| Sales discounts | — | — | Ignore | 0 |

## 7. Disclosures & Ratios
- **IAS 2 (7)**: Policies/cost formula; Carrying amt & classes (RM/WIP/FG); FVLCTS amt; COGS expensed; Write-downs/reversals; Reversal events; Pledged inv.
- Long-cycle inventory (>1 yr aging, whisky) = **Current Asset**.
- `Inv Turnover = COGS ÷ Avg Inv` | `Avg Days to Sell = 365 ÷ Inv Turnover`.
