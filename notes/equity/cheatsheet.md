# Topic 6: Equities (Kieso Ch 14, IFRS)

## Corporate Form & Equity
- **4 Proportional Rights**: Profits/losses, Voting, Liquidation assets, **Preemptive right** (maintain % on new issue).
- **6 Components**: Share Capital, Share Premium, Retained Earnings, AOCI, Treasury Shares (contra-equity), NCI.
- `Outstanding = Issued - Treasury` (`Authorized >= Issued >= Outstanding`).

## Share Issuance & Preference Shares
- **Par/Stated**: `Dr Cash / Cr Share Cap (par) / Cr Share Prem`. **True No-Par**: full proceeds to `Share Cap`.
- **Share Issue Costs (IAS 32)**: Deduct from `Share Prem` (equity) ⚠ NEVER P&L expense.
- **Lump-Sum**: *Proportional* (all FVs known): `Proceeds*(Class FV/Total FV)`. *Incremental* (1 FV known): known FV first; remainder to unknown.
- **Non-Cash Priority**: (1) FV of property/service -> (2) FV of shares issued -> (3) Independent DCF valuation.
- **Preference Shares**: Dividend/liquidation preference, convertible, callable, redeemable, non-voting.
  - *Cumulative*: Omitted = **Dividends in Arrears** (⚠ NOT liability until declared; disclose in Notes; pay arrears+current before ordinary). *Non-cumulative*: omitted = lost.
  - *Mandatorily Redeemable (IAS 32)*: **Financial Liability**; dividends = Interest Expense.

## Treasury Shares (Cost Method) & Retirement
- **Contra-equity** (⚠ NOT asset; no voting/dividend rights). **NEVER hit P&L!**
- **Buyback**: `Dr Treasury Shares (cost) / Cr Cash` (Assets↓, Equity↓).
- **Reissue > cost**: `Dr Cash / Cr Treasury Shares (cost) / Cr Share Prem—Treasury`.
- **Reissue < cost**: `Dr Cash; Dr Share Prem—Treasury (to $0); Dr RE (remainder) / Cr Treasury Shares` ⚠ NEVER debit `Share Prem—Ord` or P&L! Both >/< cost **INCREASE Assets & Equity**.
- **Retirement** (Issued↓ -> authorized & unissued; Equity unchanged):
  - *Par*: `Dr Share Cap (par); Dr Share Prem—Ord (orig); Dr RE (excess) / Cr Treasury Shares`.
  - *No-Par*: `Dr Share Cap (orig issue); Dr RE (excess) / Cr Treasury Shares`.

## Dividends & Share Splits (IFRS)
- **All dividends reduce Total Equity EXCEPT Share Dividends**. No dividends on Treasury Shares.
- **Cash**: Decl `Dr RE / Cr Div Payable` (CL↑, WC↓, Eq↓) | Record: No JE | Pay `Dr Div Payable / Cr Cash` (Assets↓, CL↓; WC & Eq 0).
- **Property**: Decl (1) Remeasure to FV: `Dr Asset / Cr Gain—Income (P&L)`; (2) `Dr RE / Cr Prop Div Payable (FV)`. Dist: `Dr Prop Div Payable / Cr Asset`.
- **Liquidating**: `Dr RE (earnings); Dr Share Prem—Ord (return of capital) / Cr Div Payable`.
- **Share Div (IFRS)**: At **PAR VALUE** (⚠ NOT FV!): Decl `Dr RE / Cr Ord Share Div Distributable (Equity, NOT liability!)`; Dist `Dr Ord Share Div Distributable / Cr Share Cap`.
- **Share Split**: **No JE** (memo). Shares↑, Par/sh↓, Total Par & RE unchanged.
- **Effects**: *Cash Decl*: RE↓, Eq↓, WC↓. *Cash Pay*: Assets↓ (WC & Eq 0). *Share Div*: RE↓(par), Share Cap↑(par), Shares↑ (Eq, WC, Assets 0). *Split*: Shares↑, Par/sh↓ (all $ amounts 0).
- **RE Restrictions**: Note disclosure of (1) source, (2) provisions, (3) restricted/unrestricted amount. Appropriation ≠ cash set aside.

## Ratios & Canvas Cases
- `ROE = (NI - Pref Div) / Avg Ord Equity`. *DragonTech*: ROE 24.2% vs ROA 8.8% via **leverage** (D/E 2.0x, Int Cov 3.8x) + **buyback** ($300M) -> higher risk ≠ better firm.
- `Payout = Ord Cash Div / (NI - Pref Div)`. *Harbor*: 30%->70% red flags = CapEx↓ ($280M->$50M) + LT Debt↑ ($500M->$900M). Check OCF, FCF, expansion, debt schedule.
- `BVPS = Ord Equity / Outstanding Ord Shares`. *Pearl*: BVPS +50% ($2->$3) via buyback while Market Price↓ ($3.60->$3.10). **4 Limits**: Historical cost, missing intangibles, buyback distortion, ignores future cash flows.
