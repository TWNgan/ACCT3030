# Topic 5: Liabilities, Provisions & Contingencies（負債、撥備與或有事項）

> [!KEY] 一句總結
> 本章核心係 **IAS 37 Provisions, Contingent Liabilities and Contingent Assets**（撥備、或有負債及或有資產）——重點分清幾時要入賬做 **Provision**（撥備，3 個條件 + probable >50%）、幾時淨係附註披露 **Contingent Liability / Contingent Asset**（或有負債／資產，留意兩者嘅**不對稱規則**），以及六大常考撥備（訴訟、保養、贈品／回贈、環保復原、虧損性合約、重組）嘅計法同分錄，加埋流動負債分類同償債比率影響。

## 考點地圖 Exam map

| Concept | 重要度 | 常見考法 (how it's tested) | Source |
| :--- | :--- | :--- | :--- |
| Provision definition & 3 recognition criteria | ★★★ | MC 考 3 個條件、constructive obligation 定義、probable (>50%) | (W11 S3–5) |
| Measurement: Best estimate (single vs population) | ★★★ | MC / Short 考單一訴訟（most likely outcome）vs 大量保養（expected value） | (W11 S6, Minicase 1–2) |
| Litigation provisions (Lawsuits) | ★★★ | 判斷 cause for action 日期、>50% 入賬 vs 5–50% 披露、claim vs best estimate | (W11 S9, Minicase 1) |
| Assurance-type vs Service-type Warranties | ★★★ | 完整分錄計算（Denson / Hamlin / Harbour Appliances），最易考兩者混合題 | (W11 S10–20, Minicase 2) |
| Consideration payable: Premiums vs IFRS 15 rebate | ★★★ | Fluffy Cake Mix 贈品分錄計算 vs IFRS 15 扣減 Revenue（唔係 Expense／Provision） | (W11 S21–24, Minicase 3) |
| Environmental / Decommissioning Liability (ARO) | ★★★ | PV 折現資本化入資產、每年折舊 + 每年利息攤銷（unwinding）、結算 Gain/Loss | (W11 S25–30, Env Liab xlsx, Minicase 4) |
| Onerous contracts | ★★★ | 計 least net cost = lower of 履約淨虧損 vs 違約罰款；先計相關資產減值 | (W11 S31–34, Minicase 5) |
| Restructuring provisions | ★★★ | Board approval 唔夠（要有詳細計劃＋對外公佈）；考 Included vs Excluded costs | (W11 S35–37, Minicase 6) |
| Provisions disclosure & reconciliation | ★★ | 期初至期末變動表（Nokia 例子）、預期流出時間及不確定性、一般業務風險不入賬 | (W11 S7, S38–39) |
| Contingent Liabilities vs Contingent Assets | ★★★ | 必考**不對稱概率表**（負債 >50% 入賬、5–50% 披露；資產 ≥90% 入賬、51–90% 披露） | (W11 S40–44) |
| Current Liabilities & IAS 1 Refinancing （課本補充） | ★★ | 流動負債分類、短期債務續期（refinancing）、股息、預收收入、VAT | Kieso Ch 12 |
| Liquidity & Solvency Ratio impacts （課本補充） | ★★ | 入賬 Provision / ARO 對 Current Ratio、Debt-to-Assets、Times Interest Earned 嘅影響 | Kieso Ch 12 |

---

## 1. Provisions 基礎概念與確認條件（IAS 37）★★★

### 1.1 咩係 Provision？（W11 S3）

- **Provision**（撥備）is a **liability of uncertain timing or amount**（時間或金額不確定嘅負債）。
- 喺 **Statement of Financial Position (SFP)** 上可以列為 **Current Liability**（流動負債）或 **Non-current Liability**（非流動負債），視乎預期結算時間係咪喺 12 個月內。
- 常見類型（W11 S3, S8）：Litigation（訴訟）、Warranties（保養）、Consideration payable（應付客戶對價，如贈品／優惠券）、Environmental（環保／拆卸復原）、Onerous contracts（虧損性合約）、Restructuring（業務重組）。

### 1.2 確認 Provision 嘅三個必備條件（W11 S4）

公司**只有同時滿足以下 3 個條件**，先可以確認開支（expense）及相關負債（provision）：

1. **Present obligation (legal or constructive) as a result of a past event**（因過去事項而產生嘅現時義務——法定或推定）；
2. **Probable (>50%) that an outflow of resources embodying economic benefits will be required to settle the obligation**（資源流出嘅可能性大於 50%，即 "more likely than not"）；
3. **A reliable estimate can be made of the amount of the obligation**（義務金額能夠可靠估計）。

> [!KEY] Constructive Obligation（推定責任）定義 (W11 S5)
> 即使無法律合約規定，只要公司透過以下行為向外界表明會承擔特定責任，並令對方產生**合理預期（valid expectation）**，就構成 **Constructive obligation**：
> - Established pattern of past practice（一貫嘅過往慣例）；
> - Published policies（已公佈嘅政策，例如眾所周知嘅「不滿意包退」退款政策）；或
> - Sufficiently specific current statement（足夠具體嘅當前聲明，例如公開宣佈詳細重組計劃）。

### 1.3 計量原則 Measurement（W11 S6）

- 確認金額應為結算現時義務所需開支嘅 **Best estimate**（最佳估計）——即公司喺資產負債表日（SFP date）為結算該義務而願意支付嘅金額。
- 管理層須運用判斷（judgment），參考過往類似交易、專家意見（例如律師、工程師）及其他相關資料。
- **兩種計量方法（IAS 37 + Minicase 1 & 2）**：
  - **Single obligation**（單一義務，例如一宗訴訟）：採用 **Most likely outcome**（最可能發生嘅單一結果），並考慮其他較高／較低結果作調整。
  - **Large population of items**（大量同類項目，例如過萬部電器嘅保養）：採用 **Expected value**（期望值／加權平均法），即 `Σ (Probability × Outcome)`。
- **Time value of money（貨幣時間價值）**：如果折現影響屬重大（material，例如 5 年後嘅環保復原費），須以**稅前折現率（pre-tax discount rate）**折現至 **Present Value (PV)**（Minicase 4）。

### 1.4 一般業務風險 General Risk Contingencies（W11 S7）

> [!TRAP] 一般風險唔好亂入賬！
> - 公司**唔可以**為日常營運固有嘅一般風險（**general risk contingencies**，如戰爭、罷工、經濟衰退）確認 Provision，甚至連附註都唔需要披露（do not record or report in the notes）。
> - **例外情況（W11 S7）**：如果公司喺特定高風險地區營運並有重大風險敞口（e.g., operates in a high-risk area for typhoons and has significant exposure），就**需要喺附註披露（notes disclosure is necessary）**，但依然**唔入賬做負債**（未有 past event）。

---

## 2. 六大常見 Provision 詳解與例題 ★★★

### 2.1 Lawsuits – Litigation Provisions（訴訟撥備）★★★ (W11 S9, Minicase 1)

評估訴訟要睇三點：
1. **Cause for action（起訴事由發生日期）**：必須喺資產負債表日**當日或之前（on or before the date of the financial statements）**已經發生（即有 past event）。如果事故喺結算日後先發生，唔入賬（只視乎重大性作期後事項披露）。
2. **Probability（敗訴機會）**：IFRS 定義 **Probable = more likely than not (>50%)**。
3. **Reliable estimate（可靠估計）**：能夠合理估計賠償金額（注意：係以**最佳估計結算金額**入賬，唔係自動跟對方索償額！）。

| | Probable (>50%) | Reasonably Possible (5–50%) | Remote (<5%) |
| :--- | :--- | :--- | :--- |
| **Subject to estimate（可估計）** | **Record as liability (Provision)** | Disclose in note | Disclosure not required |
| **Not subject to estimate（不可估計）** | Disclose in note | Disclose in note | Disclosure not required |

> [!EG] Minicase 1: LedgerWorks Ltd — Defective Accounting Software (Minicase Ans #1)
> **Facts**: At year-end, a customer sues LedgerWorks Ltd claiming **HK$8 million** for losses caused by defective software supplied before year-end. Lawyers assess it is **more likely than not (>50%)** that LedgerWorks will have to pay, and estimate a settlement of **HK$5 million** (best estimate), expected to settle within 1 year.
>
> **Analysis & Model answer**:
> - Past event: defective software was supplied before the reporting date.
> - Present obligation, probable outflow (>50%), and reliable estimate are all met -> recognize a **current provision** of **HK$5 million** (the best estimate of settlement, NOT automatically the HK$8 million claimed).
>
> ```
> Dr Litigation Expense                 5,000,000
>     Cr Provision for Litigation               5,000,000
> ```
> - *What if outflow were only possible (not probable)?* Do NOT recognize a provision merely because a lawsuit has been filed; disclose a **contingent liability** in the notes unless remote.

---

### 2.2 Warranties（產品質素保養）★★★ (W11 S10–20, Minicase 2)

**Warranty**（保養）係賣方向買方承諾彌補產品數量、質素或性能缺陷。IFRS 分為兩種截然不同嘅保養：

| Feature | Assurance-type Warranty（保證型保養） | Service-type Warranty（服務型／延長保養） |
| :--- | :--- | :--- |
| **性質** | 產品銷售附帶嘅品質保證（free from defects at point of sale），不可單獨購買 | 額外付費購買嘅延長保養或附加服務（extended warranty at an additional cost） |
| **適用準則** | **IAS 37**（Provision） | **IFRS 15**（獨立履約義務 separate performance obligation） |
| **銷售時點處理** | 收入全數確認為 `Sales Revenue`；同時按估計保養成本確認 `Warranty Expense` 同 `Warranty Liability`（Provision） | 額外收取嘅保養費記為負債 `Unearned Warranty Revenue`（合約負債） |
| **其後確認** | 實際維修時沖減 `Warranty Liability`（若當期發生可直接借 `Warranty Expense`，期末補提差額） | 喺延長保養生效期間按**直線法（straight-line basis）**確認 `Warranty Revenue`；實際維修開支於發生時**直接列支（expensed as incurred）** |

> [!EG] Slide Illustration 1: Denson Machinery Company — Assurance-type Warranty (W11 S12–15)
> **Facts**: July–Dec 2025, Denson sells 100 machines for $5,000 cash each ($500,000 total). 1-year assurance warranty. Estimated warranty cost = $200/unit = **$20,000** total. Actual warranty costs incurred: **$4,000 in 2025** and **$16,000 in 2026**.
>
> **Journal Entries**:
> ```
> 1. Sales (July–Dec 2025):
> Dr Cash                                        500,000
>     Cr Sales Revenue                                   500,000
>
> 2. Actual warranty costs incurred in 2025 (July–Dec 2025):
> Dr Warranty Expense                              4,000
>     Cr Cash, Inventory, Accrued Payroll                  4,000
>
> 3. Year-end adjusting entry (Dec 31, 2025):
>    Remaining expected warranty cost = $20,000 - $4,000 = $16,000
> Dr Warranty Expense                             16,000
>     Cr Warranty Liability                               16,000
>
> 4. Actual warranty costs incurred in 2026 (Jan 1–Dec 31, 2026):
> Dr Warranty Liability                           16,000
>     Cr Cash, Inventory, Accrued Payroll                 16,000
> ```
> **Financial Statement Impact**:
> - 2025 Income Statement: Sales Revenue $500,000; Total Warranty Expense = `$4,000 + $16,000 = $20,000`.
> - Dec 31, 2025 SFP: Warranty Liability (Current) = `$16,000`.
> - Dec 31, 2026 SFP: Warranty Liability = `$0`.

> [!EG] Minicase 2: Harbour Appliances — Expected Value Method (Minicase Ans #2)
> **Facts**: Harbour Appliances sells **10,000** smart ovens with a 1-year assurance warranty. Past experience: **5%** need minor repairs at **HK$400** each; **2%** need major repairs at **HK$1,500** each.
>
> **Calculation (Expected Value for large population)**:
> - Minor repairs: `10,000 × 5% × HK$400 = HK$200,000`
> - Major repairs: `10,000 × 2% × HK$1,500 = HK$300,000`
> - Total Warranty Provision = `HK$200,000 + HK$300,000 = HK$500,000`
>
> ```
> Dr Warranty Expense                     500,000
>     Cr Warranty Provision                       500,000
> ```
> *(Estimate is updated at each reporting date as claims experience and expected repair costs change.)*

> [!EG] Slide Illustration 2: Hamlin Auto — Assurance + Service-type Combined (W11 S17–20)
> **Facts**: On Jan 2, 2025, customer buys a car from Hamlin Auto for **€30,000** (includes 3-year / 36,000 km assurance-type warranty; estimated cost **€700**). Customer also buys a **€900** service-type extended warranty for an **additional 3 years** (2028–2030). Actual assurance warranty costs: **€500 in 2025**, **€100 in 2026**, **€100 in 2027**. Service-type revenue recognized straight-line.
>
> **Journal Entries (2025 & 2028)**:
> ```
> 1. Sale of car + extended warranty (Jan 2, 2025):
> Dr Cash (€30,000 + €900)                        30,900
>     Cr Unearned Warranty Revenue                           900
>     Cr Sales Revenue                                    30,000
>
> 2. Assurance warranty costs incurred in 2025 (Jan 2–Dec 31, 2025):
> Dr Warranty Expense                                500
>     Cr Cash, Inventory, Accrued Payroll                    500
>
> 3. Year-end assurance warranty accrual (Dec 31, 2025):
>    Remaining expected assurance cost = €700 - €500 = €200
> Dr Warranty Expense                                200
>     Cr Warranty Liability                                  200
>
> 4. Service-type warranty revenue in 2028 (Dec 31, 2028):
>    €900 ÷ 3 years = €300 per year (2028, 2029, 2030)
> Dr Unearned Warranty Revenue                       300
>     Cr Warranty Revenue                                    300
> ```
> *(Note: Assurance warranty costs of €100 in 2026 and €100 in 2027 debit `Warranty Liability`. Service-type repair costs in 2028–2030 are **expensed as incurred** — NOT accrued in 2025!)*

> [!TRAP] 考試常見伏位：Service-type 延長保養幾時開始確認收入？
> 喺 Hamlin Auto 例子入面，延長保養係「additional 3 years」（即第 4–6 年，2028–2030），所以 2025–2027 年**一蚊 Warranty Revenue 都唔會確認**，`Unearned Warranty Revenue` 一直維持 €900（非流動負債，直至 2027 年底先將 2028 年嗰 €300 轉做流動負債）！

---

### 2.3 Consideration Payable: Premiums / Coupons vs IFRS 15 Customer Rebates ★★★ (W11 S21–24, Minicase 3)

呢度有**兩種情況**，考試必分清楚：

1. **Premiums & Coupons（贈品及優惠券，W11 S21–24）**：公司為刺激銷量送出贈品，必須喺**受惠嘅銷售期間（period of the sale）**將贈品淨成本計入 `Premium Expense`（selling expense）及 `Premium Liability`（current liability）。
2. **Consideration Payable to a Customer without Distinct Good/Service（IFRS 15，Minicase 3）**：如果公司向客戶（例如超市）承諾支付推廣回贈／達標獎金，而客戶**並無提供獨立可區分嘅貨品或服務（no distinct good or service）**，根據 **IFRS 15** 必須記為**扣減收入（Dr Revenue / Cr Payable to customer）**，而**唔係** Selling Expense，亦**唔係** IAS 37 Provision！確認時點為「確認相關銷售收入」與「支付或承諾支付對價」兩者較遲者（later of）。

> [!EG] Slide Illustration: Fluffy Cake Mix Ltd. — Premiums (W11 S22–24)
> **Facts**: Fluffy sells cake mix at **£3/box**. Customers get a mixing bowl (cost to Fluffy = **£2**) for **£1 + 10 box tops** (so net cost per bowl to Fluffy = `£2 - £1 = £1`). Estimated redemption rate = **60%**. In 2025: purchased **20,000 bowls @ £2**; sold **300,000 boxes @ £3**; redeemed **60,000 box tops** (= 6,000 bowls).
>
> **Journal Entries (2025)**:
> ```
> 1. Purchase of 20,000 bowls:
> Dr Inventory of Premiums (20,000 × £2)          40,000
>     Cr Cash                                             40,000
>
> 2. Sale of 300,000 boxes:
> Dr Cash (300,000 × £3)                         900,000
>     Cr Sales Revenue                                   900,000
>
> 3. Actual redemption of 60,000 box tops (= 6,000 bowls):
> Dr Cash (6,000 × £1)                             6,000
> Dr Premium Expense (6,000 × [£2 - £1])           6,000
>     Cr Inventory of Premiums (6,000 × £2)               12,000
>
> 4. Year-end adjusting entry (Dec 31, 2025):
>    Total estimated redemptions = 300,000 × 60% = 180,000 box tops = 18,000 bowls
>    Total estimated premium expense = 18,000 × (£2 - £1) = £18,000
>    Less: Expense already recorded on actual redemptions = (£6,000)
>    Required Premium Liability at 12/31/2025 = £12,000
> Dr Premium Expense                              12,000
>     Cr Premium Liability                                12,000
> ```
> **Dec 31, 2025 Financial Statements**:
> - SFP Current Asset: `Inventory of Premiums` = `£40,000 - £12,000 = £28,000`.
> - SFP Current Liability: `Premium Liability` = `£12,000`.
> - Income Statement (Selling Expense): `Premium Expense` = `£6,000 + £12,000 = £18,000`.

> [!EG] Minicase 3: Beverage Company — Retailer Promotion (Minicase Ans #3)
> **Facts**: A beverage company promises a supermarket chain a **HK$600,000** promotional payment once it reaches a volume threshold. The supermarket provides **no distinct advertising service or other good/service** in return. By year-end, the threshold is met and sales revenue has been recognized.
>
> **Model answer**: Under **IFRS 15**, because the consideration payable to a customer is not in exchange for a distinct good or service, it is accounted for as a **reduction of the transaction price and revenue**, NOT as a selling expense or an IAS 37 provision. Recognized at the later of recognizing related revenue or paying/promising to pay.
> ```
> Dr Revenue                              600,000
>     Cr Payable to Customer                      600,000
> ```

---

### 2.4 Environmental / Decommissioning Liabilities (ARO) ★★★ (W11 S25–30, Env Liab xlsx, Minicase 4)

當公司對長期資產退役負有**現時法定（或推定）義務**且金額能可靠估計（例如核電廠退役、油氣平台拆卸復原、礦場及堆填區關閉復原），必須確認 **Environmental Liability**（環境／復原負債，又稱 Asset Retirement Obligation, ARO）。

#### 四步會計處理（必背流程！）
1. **Initial recognition（初始確認）**：將未來復原成本以稅前折現率折現至 **Present Value (PV)**，**資本化加入相關長期資產成本**，同時確認負債：
   - `Dr Plant Asset / Drilling Platform (PV)` / `Cr Environmental Liability (PV)`
2. **Annual depreciation（每年折舊）**：將資本化咗嘅復原成本按資產使用年限折舊：
   - `Dr Depreciation Expense` / `Cr Accumulated Depreciation—Plant Assets`
3. **Annual unwinding of discount（每年利息攤銷／遞增）**：隨時間推移，負債每年按折現率計提利息（finance cost），令負債由 PV 複利增長至到期時嘅未來全額：
   - `Dr Interest Expense (Beginning Liability × Discount Rate)` / `Cr Environmental Liability`
4. **Settlement at retirement（到期結算）**：支付實際拆卸費，與負債賬面值嘅差額確認為 **Gain or Loss on Settlement of Environmental Liability**。

> [!EG] Slide & Excel Full Worked Example: Wildcat Oil Company (W11 S27–30 + Env Liab xlsx)
> **Facts**: Jan 1, 2025, Wildcat erects an oil platform (5-year useful life). Legal obligation to dismantle at end of 2029 at estimated cost of **$1,000,000**. Discount rate = **10%**.
> - PV factor (5 yrs, 10%) = `1 / 1.10^5 = 0.6209213` (Slides round to `0.62092` -> **$620,920**; Kelvin's Excel uses `0.620924` -> **$620,924**). 以下先展示 Slides 嘅數字，再列完整 5 年複利表（Excel 原理相同）：
>
> **Step 1 — Initial Recognition (Jan 1, 2025)**:
> ```
> Dr Drilling Platform                           620,920
>     Cr Environmental Liability                         620,920
> ```
>
> **Step 2 — Annual Straight-Line Depreciation (Dec 31, 2025–2029)**:
> `Annual Depreciation = $620,920 ÷ 5 = $124,184` *(Excel: $620,924 ÷ 5 = $124,184.80)*
> ```
> Dr Depreciation Expense                        124,184
>     Cr Accumulated Depreciation—Plant Assets           124,184
> ```
>
> **Step 3 — Annual Interest Accretion / Unwinding of Discount (Dec 31, 2025–2029)**:
> ```
> Dec 31, 2025:
> Dr Interest Expense ($620,920 × 10%)            62,092
>     Cr Environmental Liability                          62,092
> ```
>
> **5-Year Environmental Liability Compounding Schedule (10% rate, Slides base $620,920 vs Excel base $620,924)**:
>
> | Year-End | Beg. Liability (Slides) | Interest Expense (10%) | End. Liability (Slides) | Annual Depreciation | Excel End. Liability |
> | :--- | ---: | ---: | ---: | ---: | ---: |
> | Jan 1, 2025 | — | — | $620,920 | — | $620,924.00 |
> | Dec 31, 2025 | $620,920 | $62,092 | $683,012 | $124,184 | $683,016.40 |
> | Dec 31, 2026 | $683,012 | $68,301 | $751,313 | $124,184 | $751,318.04 |
> | Dec 31, 2027 | $751,313 | $75,131 | $826,444 | $124,184 | $826,449.84 |
> | Dec 31, 2028 | $826,444 | $82,644 | $909,088 | $124,184 | $909,094.83 |
> | Dec 31, 2029 | $909,088 | $90,912* | $1,000,000 | $124,184 | $1,000,000.31 |
> | **Total** | | **$379,080** | | **$620,920** | *(Sum of Dep + Int = $1,000,000)* |
>
> *(*2029 includes $3 rounding adjustment to reach exact $1,000,000. Total 5-year P&L expense = $620,920 Depreciation + $379,080 Interest = **$1,000,000**!)*
>
> **Step 4 — Settlement (Jan 10, 2030)**: Actual contractor price = **$995,000** (cheaper than $1,000,000 liability -> Gain of $5,000):
> ```
> Dr Environmental Liability                   1,000,000
>     Cr Gain on Settlement of Environmental Liability     5,000
>     Cr Cash                                            995,000
> ```

> [!EG] Minicase 4: Chemical Manufacturer — Factory Site Restoration (Minicase Ans #4)
> **Facts**: Chemical manufacturer operates a plant on leased land; permit legally requires removing tanks and restoring site in **5 years** at estimated cost **HK$10 million**. Pre-tax discount rate = **5%** (material).
>
> **Calculation**: `PV = HK$10,000,000 ÷ (1.05)^5 = HK$7,835,262 ≈ HK$7.84 million`.
> ```
> Dr Relevant Asset / Restoration Cost    7,840,000
>     Cr Restoration Provision                    7,840,000
> ```
> *(Subsequently, depreciate the asset cost over 5 years, and unwind the discount each year as Finance Cost / Interest Expense: Year 1 = HK$7.835m × 5% ≈ HK$0.392m.)*

---

### 2.5 Onerous Contracts（虧損性合約）★★★ (W11 S31–34, Minicase 5)

- **定義（W11 S31）**：**Onerous contract** 係指履行合約義務嘅**不可避免成本（unavoidable costs）超過預期可獲得嘅經濟利益（economic benefits）**嘅合約。
- **計量原則（Least net cost of exiting）**：確認金額為以下兩者嘅**較低者（lower of）**：
  1. **Cost of fulfilling the contract**（繼續履約嘅淨虧損 = 直接履約成本 − 預期合約收入；按 IAS 37 包括增量成本 incremental costs + 與履約直接相關嘅其他成本分攤）；或
  2. **Compensation or penalties arising from failure to fulfill the contract**（違約／取消合約嘅賠償或罰款）。
- **重要前置步驟（Minicase 5）**：確認獨立撥備之前，公司必須**先對專門用於履行該合約嘅資產確認減值虧損（impairment loss）**。

> [!EG] Slide Illustration: Sumart Sports (W11 S32–33)
> **Case A (Non-cancellable)**: Relocates factory; old lease runs 3 more years, cannot cancel or sublet. Expected cost to satisfy = **€200,000**.
> ```
> Dr Loss on Lease Contract                      200,000
>     Cr Lease Contract Liability                        200,000
> ```
> **Case B (Cancellable with penalty)**: Same facts, but Sumart can cancel the lease by paying a **€175,000** penalty. Lower of €200,000 and €175,000 = **€175,000**.
> ```
> Dr Loss on Lease Contract                      175,000
>     Cr Lease Contract Liability                        175,000
> ```

> [!EG] Minicase 5: Precision Components Ltd — Loss-making Supply Agreement (Minicase Ans #5)
> **Facts**: Non-cancellable 2-year supply contract. Remaining revenue = **HK$4 million**. Direct fulfillment costs (materials, direct labour, directly related production overheads) = **HK$5 million**. Cancellation penalty = **HK$700,000**.
>
> **Calculation**:
> - Net loss from fulfillment = `HK$5,000,000 - HK$4,000,000 = HK$1,000,000`
> - Cost to exit (penalty) = `HK$700,000`
> - Provision = `min(HK$1,000,000, HK$700,000) = HK$700,000`
> ```
> Dr Onerous Contract Expense             700,000
>     Cr Onerous Contract Provision               700,000
> ```

---

### 2.6 Restructuring Provisions（業務重組撥備）★★★ (W11 S35–37, Minicase 6)

- **定義（W11 S35）**：**Restructuring** 係由管理層計劃及控制、並重大改變（a）公司業務範圍（scope of business）或（b）業務營運方式（manner conducted）嘅方案。
- **確認條件（兩個必須於結算日前同時達成！）**：
  1. 有**詳細正式計劃（detailed formal plan）**（列明地點、受影響員工、預期完成日期、估計開支等）；AND
  2. 透過**開始實施（implementation）或向受影響人士公佈計劃主要內容（announcement）**，令對方產生**合理預期（valid expectation）**（即建立咗 constructive obligation）。

> [!TRAP] 董事會批准（Board Approval）單獨唔構成撥備！
> 如果喺 12 月 31 日前**只係董事會內部通過**咗重組計劃，但**未開始實施亦未對外公佈**，**唔可以確認 Restructuring Provision**（Minicase 6）！

- **計量規則：咩成本入得？咩成本唔入得？（W11 S37 必背對照表！）**

| Costs INCLUDED（直接、增量成本 — 可入賬） | Costs EXCLUDED（與未來持續營運相關 — 嚴禁入賬） |
| :--- | :--- |
| Employee termination costs related directly to the restructuring（直接裁員遣散費） | Investment in new systems（投資新系統） |
| Contract termination costs, such as lease termination penalties（終止合約／租約罰款） | Lower utilization of facilities（設施使用率下降） |
| Onerous contract provisions（虧損性合約撥備） | Costs of training or relocating staff（員工培訓或調遷費） |
| | Costs of moving assets or operations（搬遷資產或業務成本） |
| | Administration or marketing costs（行政或市場推廣費） |
| | Allocations of company overhead（公司間接費用分攤） |
| | Expected future operating costs or future operating losses (unless onerous contract)（預期未來營運虧損） |

> [!EG] Slide Illustration (Rodea Group, W11 S36) & Minicase 6 (Distribution Centre)
> - **Rodea Group**: Dec 12 decided to close solar panel division; Dec 20 finalized detailed plan, sent letters to customers and termination notices to staff. Constructive obligation exists on Dec 31 -> recognize **€500,000** restructuring provision.
> - **Minicase 6**: Dec 20 board approves detailed plan to close a distribution centre on 31 March (direct closure costs **HK$3m**). Dec 22 announces plan to affected employees and communicates with key suppliers. Expects **HK$1m** in employee retraining and marketing next year.
>   - **Model answer**: Public announcement on Dec 22 creates a constructive obligation before year-end. Recognize **HK$3 million** direct closure costs only; **exclude** the HK$1 million retraining and marketing costs (they relate to future ongoing operations, not settling a present obligation at year-end).
> ```
> Dr Restructuring Expense              3,000,000
>     Cr Restructuring Provision                  3,000,000
> ```

### 2.7 Disclosures Related to Provisions（撥備附註披露）★★ (W11 S38–39)

IAS 37 要求為每一主要類別嘅撥備披露：
1. **Reconciliation of beginning to ending balance（期初至期末對賬表）**：列明新增撥備（additional provisions）、已動用金額（utilized during the year）、估計變更／撥回（changes in estimates / unused amounts reversed）、匯兌差額等（見 Nokia 例子 W11 S39）。
2. **Description & expected timing（性質描述及預期流出時間）**。
3. **Uncertainties & expected reimbursements（不確定性說明及預期可獲第三方補償金額）**。

---

## 3. Contingent Liabilities & Contingent Assets（或有負債與或有資產）★★★ (W11 S40–44)

### 3.1 Contingent Liabilities（或有負債）(W11 S40–42)

**Contingent liabilities are NOT recognized on the SFP**（唔入賬！），原因係佢屬於以下任何一項：
1. A **possible obligation**（可能義務，尚未確認）；
2. A present obligation where an outflow of resources is **not probable (≤50%)**；或
3. A present obligation where a **reliable estimate cannot be made**。

（披露例子：Barloworld Limited W11 S42 — 客戶履約擔保 performance guarantees、回購承諾 buy-back commitments、風險分擔協議、競爭事務委員會調查、稅務爭議。）

### 3.2 Contingent Assets（或有資產）(W11 S43–44)

- **定義**：因過去事項產生、其存在須由非公司完全控制嘅不確定未來事項發生與否來確認嘅**可能資產（possible asset）**。
- 常見例子：可能收到嘅捐贈／獎金、稅務爭議可能退稅、勝訴機會大嘅待決訴訟（pending court cases with a probable favorable outcome）。
- **Contingent assets are NOT recognized on the SFP**（唔入賬！直到「幾乎確定 virtually certain」先確認為正式資產，唔再係 contingent）。
- 披露時須避免給予誤導性訊息（avoid giving misleading indications of the likelihood of income arising）。

### 3.3 必背！不對稱概率處理對照表（Asymmetric Treatment Table）★★★ (W11 S41, S44)

| Outcome（結果可能性） | Probability*（概率範圍） | Loss / Liability 處理（負債／撥備） | Gain / Asset 處理（資產） |
| :--- | :--- | :--- | :--- |
| **Virtually certain（幾乎確定）** | At least 90% (≥90%) | **Report as liability (Provision)** | **Report as asset (no longer contingent)** |
| **Probable (more likely than not)** | **51–89%** (Assets: 51–90%) | **Report as liability (Provision)** | **Disclose in notes**（唔入賬！） |
| **Possible but not probable** | **5–50%** | **Disclose in notes**（唔入賬！） | **No disclosure required** |
| **Remote（極微）** | Less than 5% (<5%) | **No disclosure required** | **No disclosure required** |

*（*註：實務中 virtually certain 同 remote 嘅具體百分比門檻可略有差異，但 50% 分界線係 IFRS 鐵律。）*

> [!EXAM] 考試必殺記憶口訣：Prudence / Conservatism（謹慎原則不對稱！）
> - **蝕錢（Liability）早認早報**：>50% 就入賬，5–50% 就要披露，得 <5% 先唔理。
> - **賺錢（Asset）遲認遲報**：要 ≥90%（virtually certain）先入賬，51–90% 只披露，≤50% 連披露都唔使！
> - **經典 MC 陷阱**：公司告人，律師話有 70% 機會贏 $2m -> 呢個係 **Probable (51–90%) Contingent Asset** -> **只喺附註披露，唔可以入賬**！相反如果被人告有 70% 機會輸 $2m -> **入賬做 Provision $2m**！

---

## 4. Current Liabilities 核心概念與分類（課本補充 — Kieso Ch 12）★★

雖然 Week 11 簡報主力講 Provisions & Contingencies，但 MC 題庫（Kieso Ch 12）常考以下 **Current Liabilities**（流動負債）基礎規則：

### 4.1 Current Liability 定義（IAS 1）
滿足以下**任何一項**即屬 Current Liability：
1. Expected to settle within the **normal operating cycle**（正常營業週期內結算）；
2. Held primarily for trading；
3. Due to be settled **within 12 months** after the reporting period；或
4. Entity **does NOT have an unconditional right to defer settlement for at least 12 months** after the reporting period.

### 4.2 常見流動負債陷阱一覽

| Item | 分類及會計處理 | 常見考點 / 陷阱 |
| :--- | :--- | :--- |
| **Accounts Payable & Notes Payable** | 流動負債（通常 12 個月內）；應付票據按期計提 `Interest Expense` | 零息票據（zero-interest-bearing note）差額為利息，須按時間攤銷，唔係即刻入賬 |
| **Current Maturities of Long-Term Debt** | 長期債務中將於 12 個月內到期嘅部分 -> 轉列 **Current Liability** | 若動用**非流動資產**（如償債基金 sinking fund）清償或轉股，仍可留喺 Non-current |
| **Short-Term Obligations Expected to Be Refinanced（IAS 1 必考！）** | 短期債務（如 3 個月內到期）預設為 **Current Liability**。只有在**資產負債表日（at the reporting date）已經擁有續期至少 12 個月嘅權利**（e.g., existing loan facility agreement），先可列為 **Non-current Liability** | **IFRS vs US GAAP 大陷阱**：如果續期協議係喺**結算日後、財報批准發佈前**先簽訂，**IFRS 下依然必須列為 Current Liability**（只作附註披露）！ |
| **Dividends Payable** | **Cash dividends**：由董事會**宣派日（declaration date）**起確認為 Current Liability。<br>**Share dividends（股票股息）**：**唔係負債**（只係 Equity 內部轉移）！<br>**Cumulative preference dividends in arrears（累積優先股拖欠股息）**：未宣派前**唔係負債**，只需附註披露！ | 必考 MC：「邊項唔屬於 Current Liability？」答案通常係 `Share dividends distributable` 或 `Preference dividends in arrears`！ |
| **Customer Advances / Unearned Revenue** | 預收按金／預收貨款（如禮品卡、訂閱費、服務型保養）-> **Current Liability**（或按履約期分拆），交付貨品／提供服務時先轉為 `Revenue` | 收到訂金：`Dr Cash / Cr Unearned Revenue` |
| **Sales Tax / VAT Payable** | 代政府向客戶收取嘅銷售稅／增值稅 -> **Current Liability**，**唔計入 Sales Revenue** | 含稅總收款 ÷ `(1 + tax rate)` = Sales Revenue；餘額 = VAT Payable |
| **Employee-Related Liabilities** | 應付薪金、代扣稅款／強積金（payroll deductions）、**帶薪年假（compensated absences）**（如屬累積且可結轉 accumulating rights -> 確認負債）、花紅（profit-sharing / bonus plans） | 員工預扣款項（withholdings）屬公司代收代付 -> **Current Liability** |

---

## 5. 財務比率影響分析（Ratio Links — 課本補充）★★

確認負債或撥備對流動性（Liquidity）同償債能力（Solvency）比率有直接影響，Section B 經常問分析題：

- `Current Ratio = Current Assets ÷ Current Liabilities`
- `Acid-Test (Quick) Ratio = (Cash + Short-Term Investments + Net Receivables) ÷ Current Liabilities`
- `Debt-to-Assets Ratio = Total Liabilities ÷ Total Assets`
- `Times Interest Earned (TIE) = (Net Income + Interest Expense + Income Tax Expense) ÷ Interest Expense`（即 `EBIT ÷ Interest Expense`）

| 交易／會計事項 | Current Ratio | Debt-to-Assets | Times Interest Earned (TIE) |
| :--- | :--- | :--- | :--- |
| 確認流動撥備（如 1 年內訴訟／保養 `Dr Expense / Cr CL`） | **下降**（分母 CL 上升） | **上升**（分子 TL 上升） | **下降**（EBIT 減少） |
| 初始確認環保負債 ARO（`Dr PPE / Cr Non-current Liab`） | **不變**（兩邊皆非流動） | **上升**（分子與分母同增，原比率 <1 時比率上升） | 初始無影響；其後每年折舊及利息攤銷令 **TIE 下降** |
| 償還流動負債（如支付 AP：`Dr AP / Cr Cash`） | 原比率 >1 時**上升**；<1 時**下降** | 原比率 <1 時**下降** | **不變** |
| 披露 Contingent Liability（只附註，唔入賬） | **不變**（但分析師調整後會令槓桿上升） | **不變** | **不變** |

---

## 一分鐘總結 One-minute recap

- **Provision** = liability of uncertain timing or amount；須同時符合 3 條件：(1) present obligation (legal or constructive) from past event、(2) probable (>50%) outflow、(3) reliable estimate。
- **Constructive obligation**：透過過往慣例、公開政策或具體聲明建立外界嘅 valid expectation。
- **Best estimate**：單一項目（訴訟）用 most likely outcome；大量同類項目（保養）用 expected value；貨幣時間價值重大時須以稅前折現率折現至 PV。
- **Lawsuits**：cause for action 須於 SFP 日或之前發生；以最佳估計結算額（而非索償額）入賬。
- **Assurance-type warranty（IAS 37）**：銷售當期即刻計 `Warranty Expense` 同 `Warranty Liability`；**Service-type warranty（IFRS 15）**：入 `Unearned Warranty Revenue`，於延長保養期內直線法確認收入，維修費發生時列支。
- **Premiums**：銷售期內按預計兌換率確認 `Premium Expense` 及 `Premium Liability`；但 **IFRS 15 客戶推廣回贈**（無獨立貨品／服務）須記為 `Dr Revenue`（扣減收入）。
- **Environmental Liability (ARO)**：初始按 PV 資本化入資產（`Dr Asset / Cr Environmental Liab`）；其後每年同時做兩件事——**資產折舊** + **負債利息攤銷（unwinding）**；結算差額入 Gain/Loss。
- **Onerous contracts**：確認 `min(履約淨虧損, 違約罰款)`；確認前先做相關資產減值。
- **Restructuring**：必須有詳細計劃 + 結算日前已公佈或開始實施（Board approval 單獨唔夠）；只計直接增量裁員／違約費，**嚴禁計入培訓、搬遷、新系統、推廣及未來營運虧損**。
- **不對稱規則**：負債 >50% 入賬、5–50% 披露、<5% 唔理；資產 ≥90% 入賬、51–90% 披露、≤50% 唔理。
- **IAS 1 Refinancing**：必須於結算日當日已有權延期 ≥12 個月先可列非流動負債；結算日後先簽約仍屬流動負債。

---

## 自我測試 Quick self-test

Q: What are the three criteria required under IAS 37 to recognize a provision?
A: (1) A present obligation (legal or constructive) as a result of a past event; (2) probable (>50%, more likely than not) outflow of resources embodying economic benefits; and (3) a reliable estimate can be made.

Q: A company is sued for HK$10m over a defective product sold before year-end. Lawyers estimate a 65% chance of losing and a best estimate settlement of HK$6m. What should the company record?
A: Recognize a provision of HK$6m (`Dr Litigation Expense 6m / Cr Provision for Litigation 6m`), because outflow is probable (>50%) and measured at best estimate, not the claimed amount.

Q: How does accounting for a service-type warranty differ from an assurance-type warranty?
A: An assurance-type warranty is expensed at point of sale (`Dr Warranty Expense / Cr Warranty Liability`). A service-type warranty is deferred as `Unearned Warranty Revenue` and recognized straight-line over the extended warranty period, with repair costs expensed as incurred.

Q: Under IFRS 15, how should a company account for a HK$500,000 volume rebate promised to a supermarket that provides no distinct service in return?
A: Record it as a reduction of revenue (`Dr Revenue 500,000 / Cr Payable to Customer 500,000`), NOT as a selling expense or IAS 37 provision.

Q: A company has a 5-year legal obligation to restore a site for $1,000,000 (10% discount rate, PV = $620,920). What two expenses are recorded at the end of Year 1?
A: (1) Depreciation Expense = `$620,920 ÷ 5 = $124,184`; (2) Interest Expense (unwinding of discount) = `$620,920 × 10% = $62,092`, which increases Environmental Liability to `$683,012`.

Q: A supply contract has remaining revenue of HK$4m, direct fulfillment costs of HK$5m, and a cancellation penalty of HK$700,000. What is the onerous contract provision?
A: HK$700,000 — the lower of net loss from fulfillment (`HK$5m - HK$4m = HK$1m`) and the exit penalty (`HK$700,000`).

Q: On Dec 28, the board approves a detailed restructuring plan (HK$2m severance, HK$0.5m staff retraining) but announces it on Jan 5. What provision is recognized on Dec 31?
A: Zero ($0). Board approval alone without announcement or implementation before year-end does not create a constructive obligation. (Even if announced, the HK$0.5m retraining cost would be excluded.)

Q: A company is suing a competitor and lawyers assess a 75% chance of winning $3 million. How should this be reported under IAS 37?
A: Disclose as a contingent asset in the notes only; do NOT recognize on the SFP (assets are only recognized when virtually certain, ≥90%).
