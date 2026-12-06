# Topic 1: Cash & Receivables（現金及應收款項 — Ch 6）

> [!KEY] 一句總結
> 本章核心係 **Cash**（現金）嘅正確分類與銀行對帳，以及 **Accounts Receivable**（應收帳款）與 **Notes Receivable**（應收票據）嘅初始確認（Transaction Price、PV 折現）、期末估值（Cash Realizable Value、Allowance Method）、有效利率法攤銷（Effective-Interest Method）同終止確認（Derecognition / Factoring）。

## 考點地圖 Exam map

| Concept | 重要度 | 常見考法 (how it's tested) | Source |
|---|---|---|---|
| Cash, Cash Equivalents, Restricted Cash & Bank Overdrafts | ★★★ | 計算 Statement of Financial Position 上應列報嘅 Cash & Cash Equivalents 總額；辨別 Postdated cheques、IOUs、Postage stamps、Compensating balances、Overdrafts 分類 | W5-6 S3–7 |
| Bank Reconciliation & Petty Cash（課本補充） | ★★★ | 編製 Bank-to-Adjusted & Book-to-Adjusted 對帳表；寫 Book-side 調整分錄；計算 Adjusted Cash Balance；Imprest petty cash 補款及 Cash Over and Short 分錄 | Kieso Ch 6 App 6A |
| Recognition of AR & Control Indicators | ★★ | IFRS 15 控制權轉移 5 大指標；Trade vs Non-Trade Receivables 分類 | W5-6 S8–12 |
| Trade Discounts, Cash Discounts (Gross vs Net) & Return Liability | ★★★ | 比較 Gross Method vs Net Method 嘅分錄及 Sales Discounts Forfeited 列報；計算 Return Liability 及 Net Sales Revenue | W5-6 S13–16 |
| Uncollectible Accounts: Direct Write-off vs Allowance Method | ★★★ | Aging Schedule 計算 Required Ending Allowance，配合 Unadjusted Credit/Debit Balance 計 Bad Debt Expense；Write-off 與 Recovery 分錄及對 Cash Realizable Value 影響；**Slide 22 修正列報格式** | W5-6 S17–26, Slide 22 corr. |
| Notes Receivable: Par, Discount, Premium & Zero-Interest | ★★★ | 用 PVIF / PVIFA 表計 PV；編製 Effective-Interest Amortization Schedule；比較 Net Method（Slides）vs Gross Method（Excel）分錄；分辨為何按 Par / Discount / Premium 發行 | W5-6 S27–38, Par/Disc xlsx, 3-ways doc |
| Notes Received for Property, Goods, or Services | ★★ | 3 種 Stated Rate 唔公平情況；用 Fair Value of Property/Goods 作 PV 並計算 Gain/Loss on Sale | W5-6 S39–40 |
| Derecognition of Receivables: Factoring & Secured Borrowing（課本補充） | ★★★ | IFRS 9 判斷 Sale（Without Recourse）vs Secured Borrowing（With Recourse）；計算 Loss on Sale of Receivables、Due from Factor 及 Recourse Liability | Kieso Ch 6 |
| Receivables Analysis: AR Turnover & DSO（課本補充） | ★★ | 計算 Accounts Receivable Turnover 及 Average Collection Period；分析信用政策與收款效率 | Kieso Ch 6 |

---

## 1. Cash & Related Items（現金及相關項目）★★★

### 1.1 Cash（現金）與 Cash Equivalents（現金等價物）

- **Cash**（現金）係流動性最高嘅流動資產（most liquid current asset），作為標準交易媒介（standard medium of exchange）及衡量其他所有項目嘅基礎 `(W5-6 S3)`。
  - 包括：Coins, bank notes, foreign currencies, unrestricted bank deposits (chequing/current accounts & savings accounts), money orders, certified cheques, cashier's cheques, bank drafts, petty cash & change funds `(W5-6 S3, S7)`。
- **Cash equivalents**（現金等價物）必須同時符合 3 個條件（IAS 7）`(W5-6 S4)`：
  1. Short-term, highly liquid investments（短期高流動性投資）；
  2. Readily convertible into known amounts of cash（可隨時轉換為已知金額現金）；
  3. Subject to an insignificant risk of changes in value（價值變動風險微不足道）。
  - 常見例子：Government bonds (Treasury bills), commercial paper, money market funds，**且於購入日起計到期日少於 3 個月（maturity of less than 3 months at acquisition）** `(W5-6 S4, S7)`。

> [!TRAP] 3 個月期限係由「購入日」計，唔係由「資產負債表日」計！
> 呢個位最易中伏：如果公司買入一張 6 個月到期嘅 Treasury bill，即使喺資產負債表日只剩 2 個月到期，佢仍然係 **Short-term investments**，**唔係** Cash equivalents！必須係 **original maturity ≤ 3 months at acquisition** 先算 Cash equivalents `(W5-6 S7)`。

### 1.2 Restricted Cash（受限制現金）與 Compensating Balances（補償性餘額）

- **Restricted cash**（受限制現金）係已指定用途（earmarked）、不能自由動用嘅資金，必須同「regular cash」分開列報 `(W5-6 S5)`。
  - 例子：Funds for plant expansion, retirement of long-term debt (bond sinking fund), **compensating balances**（補償性餘額，即銀行要求維持嘅最低存款額以換取貸款或信貸額度）, cash pledged for letters of credit `(W5-6 S5)`。
- 分類原則 `(W5-6 S7)`：
  - 若限制用途與短期債務／營運相關（1 年內動用）→ **Current assets**（但獨立列示，不併入普通 Cash）；
  - 若限制用途與長期項目（如擴建廠房、償還長期債券）相關 → **Non-current assets**（Investments / Other non-current assets）。
  - Compensating balances 必須喺財務報表附註（notes）中獨立披露安排詳情 `(W5-6 S7)`。

### 1.3 Bank Overdrafts（銀行透支）★★★

- 當公司開出嘅支票金額超過銀行戶口結餘，就會產生 **Bank overdraft**（銀行透支）`(W5-6 S6)`。
- **IFRS 一般規則**：通常列報為 **Current liability**（流動負債）`(W5-6 S6)`。
- **IFRS 例外（納入 Cash 組成部分並可抵銷）**：必須**同時**滿足以下條件 `(W5-6 S6)`：
  1. Such overdrafts are **repayable on demand**（須按要求償還）；AND
  2. Are an integral part of the company's cash management / establishing **offsetting arrangements** against other accounts at the **same bank**（例如同一銀行有其他存款戶口或按揭貸款抵銷安排，且結餘經常喺正數與透支之間波動）。

> [!EXAM] IFRS Bank Overdraft 滿分寫法
> Model answer: "Under IFRS, bank overdrafts are generally reported as a current liability. However, they are included as a component of cash and cash equivalents (offset against positive cash balances) if they are repayable on demand and form an integral part of the entity's cash management / offsetting arrangements at the same bank."

### 1.4 現金相關項目分類總表（必背！）★★★ `(W5-6 S7)`

| Item | Classification | Comment / 考試關鍵點 |
|---|---|---|
| Unrestricted cash (chequing, savings, currency, money orders, certified/cashier's cheques) | **Cash** | Current asset |
| Restricted cash (plant expansion, debt retirement, L/C pledge) | **Separate asset (Current or Non-current)** | Identify and classify based on timing of related obligation; NOT in regular Cash |
| Petty cash and change funds | **Cash** | Always included in Cash |
| Short-term paper (maturity < 3 months at acquisition) | **Cash equivalents** | Often combined with Cash ("Cash and cash equivalents") |
| Short-term paper (maturity 3 to 12 months at acquisition) | **Short-term investments** | NOT cash equivalents |
| Postdated cheques (期票) and I.O.U.s | **Receivables** | Assumed to be collectible; NOT cash |
| Travel advances (員工差旅預支) | **Receivables** (Non-trade) | Assumed to be collected from employees or deducted from salaries |
| Postage on hand (stamps / postage meters) | **Prepaid expenses** (or Office supplies inventory) | NOT cash |
| Bank overdrafts (no offsetting / different bank) | **Current liability** | Cannot offset across different banks |
| Bank overdrafts (repayable on demand + integral cash management / offsetting at same bank) | **Cash** (reduces Cash) | IFRS specific rule |
| Compensating balances | **Cash separately classified** (Current or Non-current) | Disclose details in notes |
| Cheques written and recorded by company, but NOT yet mailed at year-end（課本補充） | **Add back to Cash** (and restore Accounts Payable) | 未寄出支票唔算已付款，須加返落 Cash |

---

### 1.5 Bank Reconciliation（銀行對帳表）與 Petty Cash（零用金）（課本補充）★★★

#### Bank Reconciliation（雙向調節法：調節至 True / Adjusted Cash Balance）

| Bank Statement Side（銀行對帳單端） | Book Side（公司帳簿端） |
|---|---|
| Balance per bank statement | Balance per books (ledger) |
| **Add:** Deposits in transit（在途存款） | **Add:** Notes / interest collected by bank（銀行代收票據及利息） |
| **Less:** Outstanding cheques（未兌現支票） | **Less:** NSF (non-sufficient funds) cheques（存款不足退票） |
| **+/-:** Bank errors（銀行入帳錯誤） | **Less:** Bank service charges（銀行手續費） |
| | **+/-:** Book errors（公司入帳錯誤） |
| **= Adjusted cash balance** | **= Adjusted cash balance** |

> [!KEY] 黃金原則：只為 Book Side 項目做調整分錄！
> Bank side 嘅項目（Deposits in transit、Outstanding cheques、Bank errors）公司帳簿本身已經入啱，所以**唔需要**做 Journal Entry；所有 **Book side** 嘅加減項目（代收票據、NSF 退票、銀行手續費、公司入帳錯誤）都**必須**做 Journal Entry 調整 Cash 帳戶！

- **常見 Book Error 判斷技巧**：
  - 公司開支票付供應商 `$540`，誤記為 `$450` → 公司少減咗 Cash `$90` → Book side **減 `$90`**（`Dr. Accounts Payable 90; Cr. Cash 90`）。
  - 公司開支票付供應商 `$450`，誤記為 `$540` → 公司多減咗 Cash `$90` → Book side **加 `$90`**（`Dr. Cash 90; Cr. Accounts Payable 90`）。
- **NSF Cheque 分錄**：
```text
Dr. Accounts Receivable (Customer)   XXX
    Cr. Cash                             XXX
```

#### Petty Cash — Imprest System（定額零用金制度）（課本補充）★★

1. **Establishment（設立零用金）**：
```text
Dr. Petty Cash      300
    Cr. Cash            300
```
2. **Disbursements（日常開支）**：只保留收據（vouchers），**不做**分錄。
3. **Replenishment（補充零用金）**：根據收據確認費用並補足至定額；若 `Petty Cash Fund - Remaining Cash ≠ Total Receipts`，差額入 **Cash Over and Short**（短少為 Dr. 費用，多出為 Cr. 雜項收入）。注意：**補款時唔會郁 Petty Cash 帳戶**（除非改變定額）！
```text
Dr. Postage Expense          44
Dr. Supplies Expense         38
Dr. Cash Over and Short       2   (plug: cash short)
    Cr. Cash                     84
```

---

## 2. Receivables & Their Recognition（應收款項與確認）★★

### 2.1 分類：Trade vs Non-Trade Receivables

- **Receivables**（應收款項）：對客戶及其他人士收取現金、貨品或服務嘅索償權（claims held against customers and others for money, goods, or services）`(W5-6 S8)`。
- **Trade receivables**（營業應收款項）：來自正常營業銷售商品或提供服務：
  - **Accounts receivable (AR)**（應收帳款）：買方口頭／非正式付款承諾（oral promises），通常 30–60 日內收回，屬 Current assets `(W5-6 S8)`。
  - **Notes receivable (NR)**（應收票據）：正式書面付款承諾（written promises to pay a certain sum of money on a specified future date），可為流動或非流動 `(W5-6 S8)`。
- **Non-trade receivables**（非營業應收款項）：應與 Trade receivables 分開列報 `(W5-6 S9–10)`：
  1. Advances to officers & employees（墊支予高級職員及員工）
  2. Advances to subsidiaries（墊支予附屬公司）
  3. Deposits paid to cover potential damages or losses（賠償按金）
  4. Deposits paid as a guarantee of performance or payment（履約或付款保證金）
  5. Dividends & interest receivable（應收股息及應收利息）
  6. Claims against：insurance companies（保險索償）、defendants under legal suit（訴訟索償）、government bodies for tax refunds（退稅）、common carriers（運輸公司貨損索償）、creditors for returned/damaged goods、customers for returnable items (crates, containers) `(W5-6 S10)`。

### 2.2 Recognition of AR & Control Transfer Indicators `(W5-6 S11–12)`

- 根據 **Revenue recognition principle**（IFRS 15），當企業向客戶轉移商品或服務、滿足履約義務（performance obligation）時確認收入及應收帳款：`Dr. Accounts Receivable; Cr. Sales Revenue` `(W5-6 S11)`。
- 商品轉移嘅準則係買方取得 **Control**（控制權）。**5 大控制權轉移指標（Key indicators of change in control）** `(W5-6 S12)`：
  1. Seller has the **right to receive payment** from the customer；
  2. Seller has passed **legal title** to the customer；
  3. Seller has transferred **physical possession** of the goods；
  4. Seller no longer has **significant risks & rewards of ownership** of the goods；
  5. Buyer has **accepted** the goods/asset。

### 2.3 Measurement of Transaction Price（交易價格計量）★★★

- **Transaction price**（交易價格）= 企業預期因轉移商品或服務而向客戶收取嘅對價（consideration）。可能因 **Variable consideration**（可變對價）而變動，包括：Discounts、Returns & allowances、Rebates、Performance bonuses `(W5-6 S13)`。

#### A. Trade Discounts（商業折扣）vs Cash Discounts（現金折扣）`(W5-6 S14)`

- **Trade discounts**（商業折扣）：直接從標價（list price）扣減，**不入帳（not recorded in accounting books）**。三大用途：
  1. Avoid frequent changes in product catalogs；
  2. Alter prices for different quantities purchased；
  3. Hide the true invoice price from competitors `(W5-6 S14)`。
- **Cash discounts / Sales discounts**（現金折扣／銷售折扣）：為鼓勵客戶提早付款而提供，例如 `2/10, n/30`（10 日內付款享 2% 折扣，否則 30 日內付全額）`(W5-6 S14)`。

> [!EG] Gross Method vs Net Method（Slide 14 完整對照）
> 銷貨 `€10,000`，條件 `2/10, n/30`。客戶於折扣期內支付 `€4,000` 貨款，於折扣期後支付餘下 `€6,000` 貨款 `(W5-6 S14)`：
>
> **1. 銷售時（Sale of €10,000, 2/10, n/30）：**
> - **Gross Method（總額法）**：按發票全額入帳
> ```text
> Dr. Accounts Receivable     10,000
>     Cr. Sales Revenue           10,000
> ```
> - **Net Method（淨額法）**：按扣除 2% 折扣後淨額入帳（`10,000 × 98% = 9,800`）
> ```text
> Dr. Accounts Receivable      9,800
>     Cr. Sales Revenue            9,800
> ```
>
> **2. 折扣期內收款（€4,000 貨款，實收 `4,000 × 98% = 3,920`）：**
> - **Gross Method**：`Sales Discounts` 為 **contra-revenue**（扣減 Sales Revenue）
> ```text
> Dr. Cash                     3,920
> Dr. Sales Discounts             80
>     Cr. Accounts Receivable      4,000
> ```
> - **Net Method**：
> ```text
> Dr. Cash                     3,920
>     Cr. Accounts Receivable      3,920
> ```
>
> **3. 折扣期後收款（€6,000 貨款，實收 `6,000`）：**
> - **Gross Method**：
> ```text
> Dr. Cash                     6,000
>     Cr. Accounts Receivable      6,000
> ```
> - **Net Method**：差額 `6,000 - (6,000 × 98%) = 120` 記為 `Sales Discounts Forfeited`（列報於 **Other income and expense / Financing income**，唔係 Sales Revenue！）
> ```text
> Dr. Cash                     6,000
>     Cr. Accounts Receivable      5,880
>     Cr. Sales Discounts Forfeited  120
> ```

> [!TRAP] Net Method 嘅理論優勢與列報陷阱
> 1. 理論上 **Net Method 較優**，因為 Receivables 反映預期可收回嘅現金（cash realizable value），而客戶放棄折扣本質上係一種財務罰息（financing income），透過 **Sales Discounts Forfeited** 反映於 **Other income and expense**，唔會扭曲銷貨毛利。
> 2. **Gross Method** 下，`Sales Discounts` 係 **contra-revenue** 帳戶，喺損益表由 Gross Sales 扣減以計算 Net Sales。

#### B. Sales Returns & Allowances（銷貨退回與折讓 — Return Liability）★★★ `(W5-6 S15–16)`

- 根據 IFRS 15，企業於銷售時須估計預期退貨／折讓金額，確認 **Return liability**（退貨負債，屬流動負債），而 **Sales revenue** 只確認預期有權獲得嘅淨額！

> [!EG] Co. A Glassware Sales Return & Allowance（Slide 15–16）
> - **4 Jan 2025**：Co. A 賒銷 `$5,000` 玻璃器皿予 Co. B，預計其中 `$400` 會被退回：
> ```text
> Dr. Accounts Receivable      5,000
>     Cr. Sales Revenue            4,600
>     Cr. Return Liability           400
> ```
> - **15 Jan 2025**：因部分貨品有瑕疵，Co. A 給予 Co. B `$300` 折讓（allowance）：
> ```text
> Dr. Return Liability           300
>     Cr. Accounts Receivable        300
> ```
> - **財務報表列報**：
>   - Income Statement: Net Sales Revenue = **$4,600**
>   - Statement of Financial Position: Accounts Receivable = **$4,700** (`5,000 - 300`)；Estimated Return Liability = **$100** (`400 - 300`)。

---

## 3. Valuation of Accounts Receivable（應收帳款估值與壞帳）★★★

### 3.1 Direct Write-Off Method vs Allowance Method `(W5-6 S17–20)`

| 比較項目 | Direct Write-Off Method（直接沖銷法） | Allowance Method（備抵法） |
|---|---|---|
| 確認壞帳時點 | 等到特定客戶確定無法收款時才確認 `Dr. Bad Debt Expense; Cr. AR` | 每期期末根據過去、現時及未來預測資訊（IFRS 9 ECL）估計壞帳 |
| IFRS 是否允許 | **不允許**（除非金額微不足道 immaterial） | **IFRS 強制要求**（當壞帳金額重大 material 時） |
| 理論缺陷 / 優點 | 1. 違反配比原則（fails to record expenses as incurred）；2. AR 無法以 **Cash Realizable Value** 列報 | 符合配比原則，確保 AR 於 SFP 以 **Cash Realizable Value** 列報 |

> [!KEY] Cash Realizable Value（現金可變現淨值）
> `Cash Realizable Value (Net AR) = Gross Accounts Receivable - Allowance for Doubtful Accounts`
> Allowance for Doubtful Accounts (AFDA) 係 **contra-asset** 帳戶（正常餘額為 **Credit**）。

### 3.2 Allowance Method 完整分錄流程（Slide 21–24）★★★

1. **期末估計壞帳（Adjusting entry）** `(W5-6 S21)`：
   Brown Furniture 首年賒銷 `$1,950,000`，年末 AR 餘額 `$150,000`，估計 `$10,000` 收不回：
```text
Dr. Bad Debt Expense                     10,000
    Cr. Allowance for Doubtful Accounts      10,000
```
2. **實際沖銷壞帳（Write-off of an uncollectible account）** `(W5-6 S23)`：
   1 Mar 2026 沖銷 Ransome plc 欠款 `$1,000`：
```text
Dr. Allowance for Doubtful Accounts       1,000
    Cr. Accounts Receivable (Ransome plc)     1,000
```
3. **收回已沖銷壞帳（Recovery of a previously written-off account）** `(W5-6 S24)`：
   1 Jul 2026 Ransome plc 突然償還 `$1,000`，**必須做兩條分錄**（先恢復 AR 及 AFDA，再入收現）：
```text
Dr. Accounts Receivable (Ransome plc)     1,000
    Cr. Allowance for Doubtful Accounts       1,000

Dr. Cash                                  1,000
    Cr. Accounts Receivable (Ransome plc)     1,000
```

> [!TRAP] Write-off 同 Recovery 對 Net AR（Cash Realizable Value）同 Net Income 嘅影響！★★★
> **呢個係 MC 頭號必考陷阱！**
> - **Write-off 時**：Gross AR 減少 `$1,000`，AFDA 亦同時減少 `$1,000` → **Net AR（Cash Realizable Value）完全不變！Total Assets 不變！Net Income 不變！**（唔會觸及 Bad Debt Expense）。
> - **Recovery 時**：第一條分錄恢復 AR 及 AFDA（Net AR 不變）；第二條分錄 Cash 增加 `$1,000`，AR 減少 `$1,000` → **Total Assets 不變！Net Income 不變！** 但 **Net AR 減少 `$1,000`**（因為 AR 變咗 Cash）！

### 3.3 Slide 22 修正公告：SFP 列報格式（Prof. Kelvin 2026-10-04 特別修正！）★★★

> [!KEY] Slide 22 Correction（Announcement 2026-10-04）
> 原版 Slide 22 表格數字錯行（將 Prepaid insurance 同 Cash 金額對調，且 Inventory 與 AR 欄目移位）。Prof. Kelvin 特別發公告修正為以下正確嘅 **IFRS Statement of Financial Position (partial)** 格式（注意 IFRS 採**逆流動性排序**：由最不流動排到最流動 Cash）：
>
> | Current assets | | |
> |---|---|---|
> | Prepaid insurance | | £25,000 |
> | Inventory | | 300,000 |
> | Accounts receivable | £150,000 | |
> | Less: Allowance for doubtful accounts | 10,000 | 140,000 |
> | Cash | | £15,000 |
> | **Total current assets** | | **£480,000** |
>
> 其中 `£140,000`（`£150,000 - £10,000`）即係 **Cash Realizable Value** of accounts receivable。

### 3.4 估計壞帳：Percentage-of-Receivables Approach & Aging Schedule ★★★ `(W5-6 S25–26)`

- **Percentage-of-receivables approach**（應收帳款百分比法，屬 Statement of Financial Position 觀點，著重 Net AR 估值）可用：
  1. **One composite rate**（單一綜合壞帳率）；或
  2. **Aging schedule**（帳齡分析表，按逾期天數用不同壞帳率，逾期愈久壞帳率愈高）。
- **IFRS 9 Expected Credit Loss (ECL) 補充** `(W5-6 S26 註腳)`：壞帳率唔單止睇歷史數據（historical loss rates），仲要結合**現時經濟狀況（current conditions）**同**合理有據嘅未來預測（reasonable and supportable forecasts）**（即 IFRS 9 對 Trade Receivables 採用嘅 Simplified Lifetime ECL 方法）。

> [!EG] Wilson & Co. Aging Schedule 計算（Slide 26 完整數字）
>
> | Age | Amount | % Uncollectible | Required Ending Allowance |
> |---|---|---|---|
> | Under 30 days | €345,000 | 0.8% | €2,760 |
> | 30–60 days | 115,000 | 4.0% | 4,600 |
> | 61–90 days | 18,000 | 15.0% | 2,700 |
> | 91–120 days | 14,000 | 20.0% | 2,800 |
> | Over 120 days | 55,000 | 25.0% | 13,750 |
> | **Total** | **€547,000** | | **€26,610** |
>
> **必記公式（調整分錄計 Bad Debt Expense）：**
> - 若調整前 AFDA 餘額 = **0**：`Bad Debt Expense = 26,610`
> - 若調整前 AFDA 有 **Credit balance `$800`**：`Bad Debt Expense = 26,610 - 800 = 25,810`
> - 若調整前 AFDA 有 **Debit balance `$500`**（期內實際沖銷多過期初備抵）：`Bad Debt Expense = 26,610 + 500 = 27,110`
>
> **通用 T-Account 公式**：
> `Ending AFDA (Cr.) = Beginning AFDA (Cr.) - Write-offs + Recoveries + Bad Debt Expense`
> 反推：`Bad Debt Expense = Required Ending AFDA - Unadjusted Credit Balance`（或 `+ Unadjusted Debit Balance`）。

> [!TRAP] Percentage-of-Sales（課本對照）vs Percentage-of-Receivables 最大分別
> - **Percentage-of-sales**（損益表法，Slide 18 有提）：`Credit Sales × %` 直接等於 **Bad Debt Expense**，**忽略**調整前 AFDA 餘額！
> - **Percentage-of-receivables / Aging schedule**（資產負債表法，IFRS 常用）：計出嚟嘅係 **Required Ending Balance of AFDA**，**必須**考慮調整前 AFDA 係 Credit 定 Debit balance 先計到 Bad Debt Expense！

---

## 4. Notes Receivable（應收票據確認、估值與攤銷）★★★

### 4.1 Promissory Note 定義與 7 大要素 `(W5-6 S27–28, NR diagram pdf)`

- **Promissory note**（本票）：由 **Maker（出票人／借款人 Borrower / Debtor）** 簽署並發出予 **Payee（收款人／貸款人 Lender / Creditor）** 嘅具法律約束力書面付款承諾，屬可轉讓票據（negotiable instrument），常用於企業籌集資金 `(W5-6 S27–28)`。
- **7 個關鍵要素** `(W5-6 S28)`：1. Maker、2. Payee、3. Principal amount（Face value）、4. Interest rate（Stated rate）、5. Maturity date、6. Payment schedule、7. Signature。
- 現金流方向（`[Cash+Receivables] Notes receivable.pptx.pdf`）：發行日（如 Jan 1, 2024）Lender 借出本金（amount advanced）予 Borrower；存續期間 Borrower 定期支付利息（Interest payment，按 Stated rate 計）；到期日（如 Dec 31, 2026）Borrower 歸還面值本金（Face value）。

### 4.2 Short-Term vs Long-Term 初始計量與 Par / Discount / Premium 關係 ★★★ `(W5-6 S29, 3-ways doc)`

- **Short-term notes receivable**（≤ 1 年）：按 **Face value**（less allowance / cash realizable value）記錄，因為折現影響微不足道 `(W5-6 S29, S41)`。
- **Long-term notes receivable**（> 1 年）：按預期未來現金流嘅 **Present Value (PV)**（以 **Market / Effective interest rate** 折現）記錄 `(W5-6 S29)`。

| 利率關係 | 發行方式 | PV vs Face Value | 發行原因與特點（`3-ways doc`） |
|---|---|---|---|
| `Stated rate = Market rate` | **At Face Value (Par)** | `PV = Face Value` | 無需攤銷（no amortization needed）；現金流易管理預測；票面利率與市場對標 |
| `Stated rate < Market rate` | **At a Discount（折價）** | `PV < Face Value` | 借款人風險較高／信貸評級較低；或市場利率高企，新發行人須折價發行以維持競爭力（達致市場回報 yield = market rate） |
| `Stated rate > Market rate` | **At a Premium（溢價）** | `PV > Face Value` | 借款人風險較低／信貸評級較高；借款人鎖定現有票面利率；貸款人預期未來市場利率將下跌 |

> [!KEY] 黃金三定律（來自 `Par Discount Premium.xlsx`）
> 1. **Cash interest received** = `Face Value × Stated Rate`（永遠用票面利率！）
> 2. **Interest revenue** = `Beginning Carrying Amount × Market (Effective) Rate`（永遠用市場有效利率！）
> 3. **Return to the lender** 係由 **Market rate** 決定；每期攤銷額 = `|Interest Revenue - Cash Received|`。

### 4.3 點樣用 PVIF 同 PVIFA 表計 Notes Receivable 嘅 Present Value ★★★

考試會派發 `Present_Future Values Tables.pdf`，計 Long-Term Note PV 永遠拆成兩嚿，**全部用 Market rate (`i`) 同總期數 (`n`) 查表**：

`PV of Note = [Face Value × PVIF(n, i)] + [Periodic Cash Interest × PVIFA(n, i)]`

- **PVIF (`PVF_{n, i}` — Table: Present Value of 1)**：將到期日一次性收回嘅 **Principal (Face Value)** 折現至今日。公式：`1 ÷ (1 + i)^n`。
- **PVIFA (`PVF-OA_{n, i}` — Table: Present Value of an Ordinary Annuity of 1)**：將每期**期末**收回嘅等額 **Cash Interest** 折現至今日。公式：`[1 - (1 + i)^(-n)] ÷ i`。
  - *註：Slides 30、33、36 手寫標註「PV-OA = Present value, ordinary account」，實質即 Kieso 課本嘅 **Present Value of an Ordinary Annuity (PVF-OA / PVIFA)**。*
- 若屬 **Zero-interest-bearing note**（零息票據）：Cash Interest = 0，只需用 **PVIF** 折現面值：`PV = Face Value × PVIF(n, i)`！
- 若為**半年付息（semiannual）**（課本補充）：記住 `n = 年數 × 2`，`i = 年利率 ÷ 2`，每期利息 = `Face Value × (Stated Rate ÷ 2)`！

### 4.4 三大例題與 Amortization Schedule 完整拆解 ★★★

#### Case 1: Note Issued at Face Value（平價發行，Slide 30–32）
Bigelow SA 借出 `$10,000`，3 年期，Stated rate = 10%，Market rate = 10%。
- PV of Principal = `10,000 × PVIF(3, 10%) = 10,000 × 0.75132 = 7,513`
- PV of Interest = `1,000 × PVIFA(3, 10%) = 1,000 × 2.48685 = 2,487`
- **PV of Note = `$10,000`**（Difference = 0）。
- 發行：`Dr. Notes Receivable 10,000; Cr. Cash 10,000`
- 每年收息：`Dr. Cash 1,000; Cr. Interest Revenue 1,000`

#### Case 2: Zero-Interest-Bearing Note（零息票據，Slide 33–35）
Jeremiah Co. 收取 3 年期 `$10,000` 零息票據，Market rate = 9%。
- `PV = 10,000 × PVIF(3, 9%) = 10,000 × 0.77218 = $7,721.80`（Discount = `$2,278.20`）。

| Date | Cash Received | Interest Revenue (9% × Beg. CA) | Discount Amortized | Carrying Amount |
|---|---|---|---|---|
| Date of issue | — | — | — | $7,721.80 |
| End of Year 1 | $0 | $694.96 (`7,721.80 × 9%`) | $694.96 | $8,416.76 |
| End of Year 2 | $0 | $757.51 (`8,416.76 × 9%`) | $757.51 | $9,174.27 |
| End of Year 3 | $0 | $825.73* (plug to $10,000) | $825.73 | $10,000.00 |
| **Total** | **$0** | **$2,278.20** | **$2,278.20** | |

*\*註：Year 3 計算為 `9,174.27 × 9% = 825.68`，調整 `$0.05` 四捨五入尾差令到期帳面值正好等於 `$10,000.00`。*
- 發行（Net method）：`Dr. Notes Receivable 7,721.80; Cr. Cash 7,721.80`
- Year 1 確認利息：`Dr. Notes Receivable 694.96; Cr. Interest Revenue 694.96`
- 到期收回本金：`Dr. Cash 10,000; Cr. Notes Receivable 10,000`

#### Case 3: Interest-Bearing Note at Discount（折價發行，Slide 36–38 & `Par/Disc xlsx`）
Morgan Group 借出 3 年期 `$10,000` 票據，Stated rate = 10%（每年收現 `$1,000`），Market rate = 12%。
- PV of Principal = `10,000 × PVIF(3, 12%) = 10,000 × 0.71178 = 7,118`
- PV of Interest = `1,000 × PVIFA(3, 12%) = 1,000 × 2.40183 = 2,402`
- **PV of Note = `$9,520`**（Discount = `$480`）。

| Date | Cash Received (10%) | Interest Revenue (12% × Beg. CA) | Discount Amortized | Unamortized Discount | Carrying Amount |
|---|---|---|---|---|---|
| Date of issue | — | — | — | $480 | $9,520 |
| End of Year 1 | $1,000 | $1,142 (`9,520 × 12%`) | $142 | $338 | $9,662 |
| End of Year 2 | $1,000 | $1,159 (`9,662 × 12%`) | $159 | $179 | $9,821 |
| End of Year 3 | $1,000 | $1,179 (plug: `1,000 + 179`) | $179 | $0 | $10,000 |
| **Total** | **$3,000** | **$3,480** | **$480** | | |

#### Case 4: Interest-Bearing Note at Premium（溢價發行，`Par/Disc xlsx` 完整數字）
3 年期 `$10,000` 票據，Stated rate = 12%（每年收現 `$1,200`），Market rate = 10%。
- PV of Principal = `10,000 × PVIF(3, 10%) = 10,000 × 0.75132 = 7,513`
- PV of Interest = `1,200 × PVIFA(3, 10%) = 1,200 × 2.48685 = 2,984`
- **PV of Note = `$10,497`**（Premium = `$497`）。

| Date | Cash Received (12%) | Interest Revenue (10% × Beg. CA) | Premium Amortized | Unamortized Premium | Carrying Amount |
|---|---|---|---|---|---|
| Date of issue | — | — | — | $497 | $10,497 |
| End of Year 1 | $1,200 | $1,050 (`10,497 × 10%`) | $150 | $347 | $10,347 |
| End of Year 2 | $1,200 | $1,035 (`10,347 × 10%`) | $165 | $182 | $10,182 |
| End of Year 3 | $1,200 | $1,018 (plug: `1,200 - 182`) | $182 | $0 | $10,000 |
| **Total** | **$3,600** | **$3,103** | **$497** | | |

> [!KEY] 兩種入帳方法對照：Net Method（Slides / Kieso IFRS）vs Gross Method（`Par/Disc xlsx`）
> 兩者喺 Statement of Financial Position 上嘅 **Carrying Amount 完全相同**！考試如無特別指定，用 IFRS Net Method 最簡潔；如題目提供 Discount/Premium 帳戶則用 Gross Method：
>
> **折價發行（Discount `$480`，Y1 攤銷 `$142`）：**
> - **Net Method (Slides S37–38)**：
> ```text
> Issue:  Dr. Notes Receivable        9,520
>             Cr. Cash                    9,520
> Year 1: Dr. Cash                    1,000
>         Dr. Notes Receivable          142
>             Cr. Interest Revenue        1,142
> ```
> - **Gross Method (`Par/Disc xlsx`)**：
> ```text
> Issue:  Dr. Notes Receivable       10,000
>             Cr. Discount on N/R           480
>             Cr. Cash                    9,520
> Year 1: Dr. Cash                    1,000
>         Dr. Discount on N/R           142
>             Cr. Interest Revenue        1,142
> ```
>
> **溢價發行（Premium `$497`，Y1 攤銷 `$150`）：**
> - **Net Method**：
> ```text
> Issue:  Dr. Notes Receivable       10,497
>             Cr. Cash                   10,497
> Year 1: Dr. Cash                    1,200
>             Cr. Notes Receivable          150
>             Cr. Interest Revenue        1,050
> ```
> - **Gross Method (`Par/Disc xlsx`)**：
> ```text
> Issue:  Dr. Notes Receivable       10,000
>         Dr. Premium on N/R            497
>             Cr. Cash                   10,497
> Year 1: Dr. Cash                    1,200
>             Cr. Premium on N/R            150
>             Cr. Interest Revenue        1,050
> ```

> [!TRAP] Discount vs Premium 攤銷趨勢（MC 常考概念題！）
> - **Discount（折價）**：Carrying Amount 逐年**上升**（趨向 Face Value）→ 每期 Interest Revenue 逐年**上升** → Discount Amortized 逐年**上升**。
> - **Premium（溢價）**：Carrying Amount 逐年**下降**（趨向 Face Value）→ 每期 Interest Revenue 逐年**下降** → Premium Amortized 逐年**上升**（因為 Cash Received 固定，而 Interest Revenue 愈嚟愈細，差額愈嚟愈大！）。

### 4.5 Notes Received for Property, Goods, or Services ★★ `(W5-6 S39–40)`

- 在公平交易（arm's-length transaction）中，票據嘅 **stated interest rate** 預設為公平合理，**除非**出現以下 3 種情況之一 `(W5-6 S39)`：
  1. **No interest rate is stated**（無列明利率）；
  2. **Stated interest rate is unreasonable**（票面利率不合理）；
  3. **Face amount of the note is materially different** from the current cash sales price of the property/goods/services OR from the current market value of the debt instrument。
- 若出現上述情況，票據應以 **Fair Value of the Property / Goods / Services**（若可客觀確定）作為 PV 入帳；若不可確定，則用 **imputed interest rate**（估算市場利率）折現。

> [!EG] Oasis Development Co. 售地換取零息票據（Slide 40）
> Oasis 出售一塊帳面成本 `$14,000`、公平價值（FMV）`$20,000` 嘅土地予 Rusty Pelican，換取一張 5 年期、到期值 `$35,247`、無列明利率嘅票據：
> - 以土地 FMV `$20,000` 作為 Note 嘅 PV（隱含利息 = `35,247 - 20,000 = $15,247`，隱含年利率為 12%，因 `20,000 × (1.12)^5 ≈ 35,247`）。
> - 分錄：
> ```text
> Dr. Notes Receivable          20,000
>     Cr. Land                      14,000
>     Cr. Gain on Sale of Land       6,000
> ```
> - 注意：**唔可以**將 `$35,247 - $14,000 = $21,247` 全部一次過確認為售地收益！其中 `$15,247` 係 5 年期間嘅 Interest Revenue，須用 Effective-Interest Method 逐年攤銷確認。

### 4.6 Short-Term Notes Receivable 估值 `(W5-6 S41)`

- 短期應收票據同樣以 **Cash Realizable Value** 列報，壞帳估計與備抵分錄完全比照 Trade Accounts Receivable 處理。

---

## 5. Derecognition of Receivables（應收款項終止確認與保理）（課本補充）★★★

企業為提早套現，常將應收帳款轉讓予銀行或財務公司（Factor）。根據 **IFRS 9**，必須判斷轉讓應入帳為 **Sale（出售／終止確認）** 定 **Secured Borrowing（擔保借款／保留於帳上）**。

### 5.1 IFRS 9 判斷標準：Sale vs Secured Borrowing

- **Sale（Derecognition）條件**：企業轉移收取合約現金流嘅權利，**且**轉移所有權上**幾乎所有風險與報酬（substantially all risks and rewards of ownership）**，特別係**信用風險（credit risk / default risk）**。
- **核心分水嶺**：
  - **Factoring Without Recourse（無追索權保理）**：由 Factor 承擔壞帳風險 → **Sale（出售）**，終止確認 AR。
  - **Factoring With Recourse（有追索權保理）** / **Pledging / Assignment of AR（應收帳款抵押／轉讓擔保）**：企業仍承擔客戶違約嘅信用風險（保留實質風險與報酬）→ **IFRS 下視為 Secured Borrowing（擔保借款）**，AR **不能**終止確認！

### 5.2 兩種情況嘅分錄模板（必背！）★★★

假設公司將 `$500,000` 應收帳款保理予 Factor，Factor 收取 3% 財務費（`$15,000`），並扣留 5%（`$25,000`）作為預計退貨及現金折扣保留金（holdback）：

#### A. Sale Without Recourse（無追索權出售）
- 實收現金 = `500,000 - 15,000 - 25,000 = $460,000`
- `Due from Factor`（應收保理商款項，流動資產）= `$25,000`（退貨折讓確認後餘款會退還）
- `Loss on Sale of Receivables` = `$15,000`（即 Finance charge）
```text
Dr. Cash                           460,000
Dr. Due from Factor                 25,000
Dr. Loss on Sale of Receivables     15,000
    Cr. Accounts Receivable            500,000
```

#### B. Transfer With Recourse — Secured Borrowing（IFRS 下有追索權＝擔保借款）
- AR **保留於帳上**（不 Cr. Accounts Receivable），而是確認一筆金融負債 `Recourse Liability`（或 `Notes Payable / Liability to Factor`）。
- 若無 holdback（單純以 `$500,000` AR 抵押借款，手續費 `$15,000`，實收 `$485,000`）：
```text
Dr. Cash                           485,000
Dr. Finance Charge (or Interest Exp) 15,000
    Cr. Recourse Liability (or Notes Payable)  500,000
```
- *(若題目有 holdback `$25,000`：借 Cash `$460,000`、Due from Factor `$25,000`、Finance Charge `$15,000`，貸 Recourse Liability `$500,000`。)*

> [!EXAM] IFRS vs US GAAP 重要分別提示
> 在 **IFRS 9** 下，只要賣方承擔信用風險（With Recourse），因未轉移「substantially all risks and rewards」，一般作為 **Secured Borrowing** 處理，唔會終止確認 AR（除非信用風險極小且符合繼續參與條件）。考試問 IFRS 處理時，記住：**Without recourse = Sale；With recourse = Secured borrowing**！

---

## 6. Financial Statement Analysis of Receivables（應收帳款財務比率）（課本補充）★★

- **Accounts Receivable Turnover（應收帳款周轉率）**：衡量應收帳款嘅流動性與收款速度（每年收回多少次）：
  `Accounts Receivable Turnover = Net Credit Sales ÷ Average Net Trade Receivables`
  其中 `Average Net Trade Receivables = (Beginning Net AR + Ending Net AR) ÷ 2`（若題目只給 Net Sales 則用 Net Sales）。
- **Average Collection Period / Days Sales Outstanding (DSO)（平均收款期）**：
  `Average Collection Period = 365 ÷ Accounts Receivable Turnover`
- **分析解讀**：
  - 周轉率**愈高**（收款期**愈短**）→ 收款效率高、流動性強，但過高可能代表信用政策過嚴而流失銷量。
  - 若公司信用條款為 `n/30`，但 Average Collection Period 為 52 日 → 反映收款偏慢、可能存在逾期帳款或壞帳風險上升。

---

## 一分鐘總結 One-minute recap

- **Cash** 包括現金、活期／儲蓄存款、Petty cash、Certified/Cashier's cheques、Money orders；**不包括** Postdated cheques（Receivables）、IOUs（Receivables）、Travel advances（Receivables）、Postage stamps（Prepaid expenses）。
- **Cash Equivalents** 必須於**購入日起計**到期日少於 **3 個月**（maturity < 3 months at acquisition）。
- **Restricted Cash** 及 **Compensating Balances** 須與普通 Cash 分開列報（按相關用途分類為 Current 或 Non-current），並作附註披露。
- **Bank Overdrafts** 於 IFRS 下一般為 Current Liability；僅在 repayable on demand **且** 屬同一銀行現金管理／抵銷安排組成部分時才計入 Cash（扣減 Cash）。
- **Bank Reconciliation** 永遠只為 **Book side** 項目做調整分錄（代收票據、NSF 退票、手續費、公司錯帳）。
- **Cash Discounts**：Gross Method 下 `Sales Discounts` 係 contra-revenue；Net Method 下 `Sales Discounts Forfeited` 係 Other income and expense（融資收入）。
- **Sales Returns**：銷售時預提 **Return Liability**（Cr.），只確認預期淨額為 Sales Revenue；實際折讓時 `Dr. Return Liability; Cr. AR`。
- **Allowance Method** 下，實際 **Write-off**（`Dr. AFDA; Cr. AR`）對 **Net AR（Cash Realizable Value）** 及 **Net Income** 均無影響；**Recovery** 要做兩條分錄（先還原再收現）。
- **Slide 22 修正**：IFRS 流動資產採逆流動性排序（Prepaid → Inventory → AR less AFDA → Cash），Brown Furniture 正確數字為 Prepaid £25,000、Inventory £300,000、Net AR £140,000、Cash £15,000、Total £480,000。
- **Aging Schedule** 計出嚟係 **Required Ending AFDA**，必須減去未調整 Credit balance（或加上 Debit balance）先得出 Bad Debt Expense。
- **Long-Term Notes Receivable**：永遠用 **Market rate** 查 PVIF（本金）+ PVIFA（利息）計初始 PV；每期 `Interest Revenue = Beginning Carrying Amount × Market Rate`；`Cash Received = Face Value × Stated Rate`。
- **Derecognition (IFRS 9)**：Factoring **without recourse** = Sale（確認 Loss on Sale + Due from Factor，終止確認 AR）；**with recourse** = Secured Borrowing（保留 AR，確認 Recourse Liability）。

---

## 自我測試 Quick self-test

Q: A company buys a 6-month Treasury bill on October 1. On December 31 (statement date), only 3 months remain until maturity. Is it a cash equivalent?
A: No. To qualify as a cash equivalent, the investment must have an original maturity of less than 3 months **at the date of acquisition** (October 1). It is classified as a short-term investment.

Q: Under IFRS, when can a bank overdraft be offset against a positive cash balance?
A: Only when the overdraft is repayable on demand and forms an integral part of the entity's cash management / offsetting arrangements with the same bank. Otherwise, it is reported as a current liability.

Q: Brown Furniture writes off an uncollectible account of $1,000 under the allowance method. How does this affect Cash Realizable Value (Net AR) and Net Income?
A: Both Cash Realizable Value (Net AR) and Net Income are **unchanged**. Gross AR decreases by $1,000 and Allowance for Doubtful Accounts (contra-asset) also decreases by $1,000, leaving Net AR identical, and no expense account is touched.

Q: Wilson & Co.'s aging schedule requires an ending Allowance for Doubtful Accounts of €26,610. If the unadjusted balance is a €500 debit, what is the Bad Debt Expense for the year?
A: €27,110 (`€26,610 + €500`). A debit unadjusted balance must be added to the required ending credit balance.

Q: A 3-year, $10,000 note has a 10% stated rate and a 12% market rate. Is it issued at a discount or premium, and how does annual interest revenue change over the 3 years?
A: Issued at a **discount** (since stated rate < market rate; PV = $9,520). Under the effective-interest method, carrying amount rises each year toward $10,000, so annual interest revenue (`Carrying Amount × 12%`) **increases** each year.

Q: Oasis sells land (cost $14,000, fair value $20,000) for a 5-year zero-interest-bearing note with a face value of $35,247. How much gain on sale of land is recognized on the sale date?
A: $6,000 (`$20,000 fair value - $14,000 cost`). The remaining $15,247 (`$35,247 - $20,000`) is interest revenue recognized over the 5-year term using the effective-interest method.

Q: Under IFRS 9, how does factoring receivables without recourse differ from factoring with recourse?
A: Without recourse transfers credit risk (substantially all risks and rewards) → accounted for as a **sale** (derecognize AR, recognize Loss on Sale and Due from Factor). With recourse retains credit risk → accounted for as a **secured borrowing** (keep AR on books, recognize Recourse Liability and Finance Charge).
