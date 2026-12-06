# Financial Ratios Master Pack 財務比率總表與交易影響

> [!KEY] 一句總結
> 財務比率係跨章節必考題，涵蓋 Week 3–4 PPT #33–36 全部 17 個核心比率（Liquidity、Activity、Profitability、Coverage）以及 Topics 1–6 嘅專項比率（如 Average Collection Period、Days to Sell Inventory、ROE、Payout Ratio、BVPS）；考試除咗直接計數，更常考「某項會計交易如何影響比率（Transaction Impact）」同「高比率未必代表好公司（Canvas Minicases 批判分析）」。

## 考點地圖 Exam map

| Concept | 重要度 | 常見考法 (how it's tested) | Source |
| :--- | :---: | :--- | :--- |
| 4 Major Ratio Categories & Flow vs. Stock Rule | ★★★ | 分類 MC（邊個屬於 Liquidity / Activity / Profitability / Coverage）；決定分母用 Average 定 Ending | (W3-4 S33–36) |
| Liquidity Ratios (Current, Quick, Current Cash Debt Coverage) | ★★★ | 剔除 Inventory/Prepaids 計 Quick Ratio；還債/買貨對 Current Ratio 嘅影響（CR > 1 vs CR < 1） | (W3-4 S34) |
| Activity Ratios (AR Turnover, Inventory Turnover, Asset Turnover + Days) | ★★★ | 計算 Turnover 及 365 ÷ Turnover 轉換天數；Write-off / LCNRV 對 Turnover 嘅影響 | (W3-4 S34, Ch 6/8/10) |
| Profitability Ratios (Profit Margin, ROA, ROE, EPS, P/E, Payout) | ★★★ | DuPont 分解 (`ROA = Profit Margin × Asset Turnover`)；扣除 Preference Dividends 同 Preference Equity | (W3-4 S35, W12 S40–43) |
| Coverage Ratios (Debt-to-Assets, TIE, Cash Debt Coverage, BVPS, FCF) | ★★★ | TIE 分子加返 Interest + Tax (`EBIT`)；BVPS 剔除 Preference Equity 及 Treasury Shares；FCF 扣 CapEx 及 Cash Dividends | (W3-4 S36, W12 S44) |
| Canvas Minicases (DragonTech ROE, Harbor Payout, Pearl BVPS) | ★★★ | Section B 批判分析：高 ROE 來自槓桿與回購、高 Payout 可能缺乏增長機會、BVPS 嘅四大局限 | (ROE/BVPS sol) |
| Transaction Impact Analysis (Topics 1–6 Events) | ★★★ | MC 及 Section B 殺手題：Write-off、LCNRV、Capitalize vs Expense、Impairment、Share Buyback、Dividends、Bonds 對比率嘅即時影響 | (W3–W12 跨章節) |

---

## 1. 四大比率分類與「流量／存量」黃金法則 ★★★

根據 Week 3–4 Slide 33，財務比率分為四大類別（Major Types of Ratios）`(W3-4 S33)`：

| Category | Core Question / Purpose | Included Ratios (17 Core) |
| :--- | :--- | :--- |
| **I. Liquidity ratios**（流動性比率） | Measures **short-term ability** to pay its maturing obligations | 1. Current ratio · 2. Quick (acid-test) ratio · 3. Current cash debt coverage |
| **II. Activity ratios**（營運效率／週轉比率） | Measures **how effectively** the directors use the entity's assets | 4. Accounts receivable turnover · 5. Inventory turnover · 6. Asset turnover |
| **III. Profitability ratios**（盈利能力比率） | Measures the **degree of success or failure** of the reporting entity/division for a given period of time | 7. Profit margin on sales · 8. Return on assets (ROA) · 9. Return on share capital—ordinary (ROE) · 10. Earnings per share (EPS) · 11. Price-earnings ratio (P/E) · 12. Payout ratio |
| **IV. Coverage ratios**（償債保障／資本結構比率） | Measures the **degree of protection** for long-term creditors and investors | 13. Debt to assets ratio · 14. Times interest earned (TIE) · 15. Cash debt coverage · 16. Book value per share (BVPS) · 17. Free cash flow (FCF) |

> [!KEY] 流量 vs. 存量黃金法則（Flow vs. Stock Golden Rule）
> - **Flow ÷ Stock → 分母必須用 Average**（`(Beginning + Ending) ÷ 2`）：當分子來自 Income Statement 或 Statement of Cash Flows（一段期間嘅流量），而分母來自 Statement of Financial Position（某一日嘅存量），例如 ROA、ROE、AR Turnover、Inventory Turnover、Asset Turnover、Current Cash Debt Coverage、Cash Debt Coverage，分母必須取平均值，先可以令時間維度一致。
> - **Stock ÷ Stock → 分母用 Ending balance**：當分子同分母都來自 Statement of Financial Position（同一結算日），例如 Current Ratio、Quick Ratio、Debt to Assets Ratio、Book Value Per Share，直接用期末數（Ending balance），**切勿取平均**。
> - **Flow ÷ Flow → 直接相除**：例如 Profit Margin on Sales、Times Interest Earned、Payout Ratio。

> [!TRAP] 考試常見例外：如果題目只畀一年嘅 Statement of Financial Position 數據點算？
> 若果 MC 題目只提供期末數（無 Beginning balance），就只能直接用 Ending balance 計算；但只要題目同時提供 2025（期初）同 2026（期末）兩個年份嘅資產負債表數字，計 Flow ÷ Stock 比率時**必須**取 Average，唔取平均會直接計錯揀中 distractor！

---

## 2. 全部 17 個核心比率＋Topics 1–6 延伸公式總表 ★★★

### I. Liquidity Ratios 流動性比率 `(W3-4 S34)`

| # | Ratio | Exact Kieso Formula | Purpose / Interpretation |
| :-: | :--- | :--- | :--- |
| 1 | **Current ratio**（流動比率）★★★ | `Current assets ÷ Current liabilities` | Measures short-term debt-paying ability. Higher generally indicates stronger short-term liquidity, but too high may signal idle cash or slow-moving inventory. |
| 2 | **Quick (acid-test) ratio**（速動比率）★★★ | `(Cash + Short-term investments + Accounts receivable (net)) ÷ Current liabilities` | Measures **immediate** short-term liquidity by excluding less liquid current assets (**Inventory** and **Prepaid expenses**). |
| 3 | **Current cash debt coverage**（現金流動負債保障倍數）★★ | `Net cash provided by operating activities ÷ Average current liabilities` | Measures a company's ability to pay off its current liabilities in a given year **from its operations** (cash-basis liquidity). |

- **Working capital（營運資金，課本補充）**：`Working capital = Current assets − Current liabilities`（係金額而非比率；Current Ratio > 1 等同 Working Capital > 0）。

> [!TRAP] Quick Ratio 分子三大陷阱
> 1. **剔除 Inventory 同 Prepaid expenses**：因為存貨要賣出先變現，預付費用根本唔會變成現金。
> 2. **AR 要用 Net Accounts Receivable**：必須扣除 `Allowance for doubtful accounts`（壞賬備抵）。
> 3. **Short-term investments**：係指 marketable / trading securities（短期可銷售投資），唔包括長期投資（Non-current investments）。

---

### II. Activity Ratios 營運效率／週轉比率 `(W3-4 S34, Ch 6/8/10)`

| # | Ratio | Exact Kieso Formula | Purpose / Interpretation |
| :-: | :--- | :--- | :--- |
| 4 | **Accounts receivable turnover**（應收賬款週轉率）★★★ | `Net credit sales (or Net sales) ÷ Average net accounts receivable` | Measures liquidity of receivables — how many times per year the company collects its average receivables. |
| 4b | **Average collection period**（平均收款期，課本補充）★★★ | `365 days ÷ Accounts receivable turnover` | Converts AR turnover into days; compare against credit terms (e.g. `n/30`). Shorter days = faster collection / better credit control. |
| 5 | **Inventory turnover**（存貨週轉率）★★★ | `Cost of goods sold ÷ Average inventory` | Measures liquidity of inventory — how many times per year inventory is sold and replaced. |
| 5b | **Average days to sell inventory**（平均售貨天數，課本補充）★★★ | `365 days ÷ Inventory turnover` | Measures how many days on average inventory sits before being sold. Shorter days = faster moving stock. |
| 6 | **Asset turnover**（資產週轉率）★★★ | `Net sales ÷ Average total assets` | Measures how efficiently a company uses its assets to generate sales (dollars of sales per dollar of assets). |

> [!TRAP] Activity Ratios 常見錯處
> - **Inventory Turnover 分子係 COGS，唔係 Net Sales！** 因為 Inventory 按成本入賬，分子必須用成本計價嘅 `Cost of goods sold` 先匹配；用 Net Sales 會嚴重高估週轉率。
> - **AR Turnover 分子**：Week 3–4 S34 寫 `Net sales`，Kieso Ch 6 嚴格定義為 `Net credit sales`。如果題目同時提供 Cash sales 同 Credit sales，優先用 **Net credit sales**；如果只畀 Total net sales，就用 Net sales。分母必須用 **Average NET accounts receivable**（扣咗 Allowance）。

---

### III. Profitability Ratios 盈利能力比率 `(W3-4 S35, W12 S40–43)`

| # | Ratio | Exact Kieso Formula | Purpose / Interpretation |
| :-: | :--- | :--- | :--- |
| 7 | **Profit margin on sales**（銷售利潤率）★★★ | `Net income ÷ Net sales` | Measures net income generated by each dollar of sales. |
| 8 | **Return on assets (ROA)**（資產回報率）★★★ | `Net income ÷ Average total assets` | Measures overall profitability of assets. Links to Activity & Margin via DuPont: `ROA = Profit margin on sales × Asset turnover`. |
| 9 | **Return on share capital—ordinary (ROE)**（普通股股東權益回報率）★★★ | `(Net income − Preference dividends) ÷ Average shareholders' equity—ordinary` | Measures profitability from the **ordinary shareholders' viewpoint** — how many dollars of net income earned per dollar invested by ordinary owners `(W12 S41)`. |
| 10 | **Earnings per share (EPS)**（每股盈利）★★ | `(Net income − Preference dividends) ÷ Weighted-average ordinary shares outstanding` | Measures net income earned on each ordinary share. |
| 11 | **Price-earnings ratio (P/E)**（市盈率）★★ | `Market price of share ÷ Earnings per share` | Measures the ratio of market price per share to EPS; reflects market expectations of future growth. |
| 12 | **Payout ratio**（派息率）★★★ | `Cash dividends ÷ Net income` (With preference shares: `Cash dividends to ordinary shareholders ÷ (Net income − Preference dividends)`) `(W12 S43)` | Measures percentage of earnings distributed in the form of **cash** dividends (excludes share dividends). |

> [!KEY] DuPont 分解與財務槓桿（Financial Leverage）關係 ★★★
> 1. **ROA 分解**：`ROA = Profit margin on sales × Asset turnover = (Net income ÷ Net sales) × (Net sales ÷ Average total assets)`。一間公司可以靠高利潤率（如奢侈品）或者高週轉率（如超市）達致高 ROA。
> 2. **ROE vs. ROA（財務槓桿效應）**：當公司用債務融資，而資產賺取嘅回報率高於借貸嘅稅後利率時，**Trading on the equity（槓桿經營）**會令 **ROE > ROA**。相反，若借貸成本高於資產回報率，槓桿會反噬令 ROE < ROA。

> [!TRAP] Preference Shares 喺 ROE、EPS、Payout Ratio 嘅處理
> - **ROE 分子**要減 **Preference dividends**（若係 cumulative preference shares，即使今年未宣派，都要減當年應計股息；若係 non-cumulative，只減已宣派股息）。
> - **ROE 分母**只計 **Average ordinary shareholders' equity** = `Total shareholders' equity − Preference share capital`（切勿包埋 Preference equity！）。
> - **Payout Ratio 分子**只計 **Cash dividends**（**唔包** Share dividends 股票股息，因為股票股息唔係現金分派）。

---

### IV. Coverage Ratios 償債保障與估值比率 `(W3-4 S36, W12 S44)`

| # | Ratio | Exact Kieso Formula | Purpose / Interpretation |
| :-: | :--- | :--- | :--- |
| 13 | **Debt to assets ratio**（資產負債率）★★★ | `Total liabilities ÷ Total assets` | Measures the percentage of total assets provided by creditors. Higher = higher financial risk / leverage. |
| 13b | **Debt to equity ratio**（負債權益比，Minicase 補充）★★ | `Total liabilities ÷ Total shareholders' equity` | Compares creditor financing to owner financing (used in DragonTech vs. SafeWater case). |
| 14 | **Times interest earned (TIE)**（利息保障倍數）★★★ | `(Net income + Interest expense + Income tax expense) ÷ Interest expense` | Measures ability to meet interest payments as they come due. Numerator equals **EBIT** (Earnings Before Interest and Taxes). |
| 15 | **Cash debt coverage**（現金總負債保障倍數）★★ | `Net cash provided by operating activities ÷ Average total liabilities` | Measures a company's ability to repay its **total liabilities** in a given year from its operations (cash-basis solvency). |
| 16 | **Book value per share (BVPS)**（每股賬面值）★★★ | `Shareholders' equity—ordinary ÷ Outstanding ordinary shares` | Measures the amount each ordinary share would receive if the company were liquidated at the amounts reported on the statement of financial position `(W12 S44)`. |
| 17 | **Free cash flow (FCF)**（自由現金流）★★★ | `Net cash provided by operating activities − Capital expenditures − Cash dividends` | Measures the amount of **discretionary cash flow** available for expansion, debt reduction, or share buybacks. |

> [!TRAP] Coverage Ratios 三大失分位
> 1. **TIE 分子忘記加返 Income Tax Expense**：因為利息係稅前扣除（tax-deductible），所以用 `Net income + Interest expense + Income tax expense`（即 EBIT），**唔可以**只加 Interest expense 唔加 Tax！
> 2. **BVPS 分母係 Outstanding Shares，唔係 Issued Shares**：`Outstanding shares = Issued shares − Treasury shares`；而且分子要由 Total Equity 扣除 Preference Share Capital（以及任何 cumulative preference dividends in arrears）。用 **Ending** 數，**唔係** Weighted-average！
> 3. **FCF 唔係比率而係金額**：記住要同時減 **Capital expenditures（資本開支）**同 **Cash dividends（現金股息）**，而且唔好減 Share dividends 或 Depreciation（Depreciation 已經喺 Operating Cash Flow 處理咗）。

---

## 3. 課堂三大 Minicases 批判分析精要 ★★★ `(ROE/BVPS sol)`

Kelvin 喺 Week 12 Canvas 發布嘅三份 Minicase 係 Section B 討論題嘅直接藍本——核心主題全部都係：**「單睇比率升唔代表公司變好，必須結合財務結構同業務背景批判分析」**。

### Case 1: DragonTech Holdings Ltd. — ROE & Financial Leverage `(ROE/BVPS sol)`

- **數據**：2026 Net Profit After Tax = HK$540M，Preference Dividends = HK$20M → Profit Available to Ordinary Shareholders = **HK$520M**。
- **Ordinary Equity**：2025 = HK$2,200M，2026 = HK$2,100M → Average Ordinary Equity = `(2,200 + 2,100) ÷ 2 = HK$2,150M`。
- **2026 ROE** = `520 ÷ 2,150 = 24.2%`（較 2025 嘅 20.5% 及行業平均 15% 大升）。
- **2026 ROA**：Average Total Assets = `(5,800 + 6,500) ÷ 2 = HK$6,150M` → `ROA = 540 ÷ 6,150 = 8.8%`。
- **點解 ROE（24.2%）差唔多係 ROA（8.8%）嘅三倍？**
  1. **Increased Debt（增加借貸）**：向銀行借咗 HK$800M，令股東只用 HK$2.1B 權益控制 HK$6.5B 資產，**financial leverage** 放大回報。
  2. **Share Repurchases（回購股份）**：回購 HK$300M 股份，壓細分母（Ordinary Equity 由 2,200M 跌至 2,100M），就算營運無顯著改善都會推高 ROE。
- **同 SafeWater Ltd 對比**：SafeWater ROE = 18.0%（較低），但 Debt/Equity 只有 0.3x（DragonTech 係 2.0x），Interest Coverage 高達 15x（DragonTech 只有 3.8x）。SafeWater 嘅回報風險較低、更具可持續性。

> [!EXAM] Model answer — Why a high ROE is not always good
> `A high ROE does not automatically indicate superior operating performance. In DragonTech's case, ROE (24.2%) is nearly triple ROA (8.8%) primarily because of aggressive financial leverage (borrowing HK$800M) and share repurchases (HK$300M) that shrank the equity denominator. While leverage magnifies returns in good times, it increases financial risk (higher Debt/Equity of 2.0x and lower Interest Coverage of 3.8x), making the high ROE less sustainable than a lower-leverage peer.`

---

### Case 2: Harbor Holdings Ltd. — Dividend Payout Ratio `(ROE/BVPS sol)`

- **數據**：
  - 2025 Payout Ratio = `120 ÷ 400 = 30%`
  - 2026 Payout Ratio = `315 ÷ 450 = 70%`（行業平均 40%）
- **表面解讀**：派息率倍增，對收息投資者有吸引力，看似反映管理層對盈利有信心。
- **批判分析（點解唔一定同意 CEO？）**：
  1. **Capital expenditures fell sharply**（由 HK$280M 大跌至 HK$50M）：公司大幅削減未來增長投資，可能反映管理層搵唔到高回報投資項目（maturity / lack of growth opportunities）。
  2. **Long-term debt increased significantly**（由 HK$500M 升至 HK$900M）：公司可能係「借錢派息」，未必係靠自身營運現金流支持，派息可持續性存疑。
- **需要索取嘅額外資料（Additional information needed）**：Operating cash flow、Free cash flow、Future expansion plans、Debt repayment schedule、Industry outlook、Earnings forecasts、Dividend policy、Historical payout ratios。

---

### Case 3: Pearl Innovation Holdings Ltd. — Book Value Per Share (BVPS) `(ROE/BVPS sol)`

- **數據**：
  - 2025 Ordinary Equity = `1,200 − 200 = HK$1,000M`；Shares = 500M → `BVPS = 1,000 ÷ 500 = HK$2.00`
  - 2026 Ordinary Equity = `1,400 − 200 = HK$1,200M`；Shares = 400M（回購並註銷咗 100M 股）→ `BVPS = 1,200 ÷ 400 = HK$3.00`（升幅 50%）
  - 2026 Market Price = HK$3.10（反較 2025 嘅 HK$3.60 下跌！）
- **點解唔應該只睇 BVPS 就同意主席「股東財富大增」？**
  - BVPS 上升部分因為 Retained Earnings 增加，另一大原因係 **Share Repurchase** 減少咗分母股數（500M → 400M），而且股價其實由 HK$3.60 跌到 HK$3.10！
- **BVPS 嘅四大局限（Four Limitations of BVPS）★★★**：
  1. **Historical Cost Accounting**：例如 20 年前買入嘅廠房土地仍按歷史成本入賬，賬面值遠低於市值。
  2. **Unrecognized Intangible Assets**：內部產生嘅品牌（brands）、客戶關係（customer relationships）、員工技能、數據資產無計入資產負債表。
  3. **Distortion by Share Buybacks**：回購股份（尤其喺股價低於 BVPS 時）可以人為推高 BVPS，但唔代表營運變好。
  4. **Ignores Future Prospects**：BVPS 係向後睇（backward-looking）嘅會計存量，唔反映未來現金流、盈利增長潛力同市場風險。

---

## 4. 交易對比率影響總表 Transaction Impact Matrix (Topics 1–6 殺手題) ★★★

假設交易發生前：**Current Ratio > 1**、**Quick Ratio > 1**（特別情況會註明）、**公司有盈利（Net Income > 0）**、**Debt-to-Assets 介乎 0 與 1 之間**。

| Topic & Accounting Event | Current Ratio | Quick Ratio | Debt-to-Assets | ROA / ROE | BVPS | Key Turnover | 核心原理（點解？） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **T1: Write-off of uncollectible AR** (Allowance method: Dr Allowance, Cr AR) | **No effect** | **No effect** | **No effect** | **No effect** | **No effect** | AR Turnover: **No effect** | Gross AR 同 Allowance 同時減同額，**Net AR 唔變**，亦無影響 Expense/NI！ |
| **T1: Record Bad Debt Expense** (Dr Bad debt exp, Cr Allowance) | **↓** | **↓** | **↑** | **↓** | **↓** | AR Turnover: **↑** | Net AR 跌（CA 跌、Total Assets 跌），NI 同 Equity 跌；AR 分母變細令 AR Turnover 升。 |
| **T1: Collect cash from AR** (Dr Cash, Cr AR) | **No effect** | **No effect** | **No effect** | **No effect** | **No effect** | AR Turnover: **↑** | Cash 升、AR 跌，CA 同 Quick Assets 總額唔變；但期末 AR 變細令 AR Turnover 升。 |
| **T2: Inventory LCNRV write-down** (Dr Loss/COGS, Cr Inventory/Allowance) | **↓** | **No effect** | **↑** | **↓** | **↓** | Inv Turnover: **↑** | Inventory 跌（CA 跌但唔影響 Quick Assets！），NI/Equity 跌；COGS 升（或 Inv 跌）令 Inv Turnover 升。 |
| **T2: Reversal of LCNRV write-down** (IFRS permits up to original cost) | **↑** | **No effect** | **↓** | **↑** | **↑** | Inv Turnover: **↓** | Inventory 升（Quick Assets 唔變），COGS 跌/NI 升，Equity 升。 |
| **T2: Purchase inventory on account** (Dr Inv, Cr AP) | **↓** (if CR>1) | **↓** | **↑** | **No effect** (immediate) | **No effect** | Inv Turnover: **↓** | CA 同 CL 同增同額（CR > 1 時比率跌）；Quick Assets 唔變但 CL 升，所以 Quick Ratio 必跌！ |
| **T3: Capitalize cost as PPE instead of expensing** (e.g. Borrowing costs / Major overhaul) | **No effect** | **No effect** | **↓** | **↑** (Year 1) | **↑** (Year 1) | Asset Turnover: **↓** | Non-current asset 升、Expense 跌 → NI 升、Equity 升、Total Assets 升（未來年份折舊升會反轉）。 |
| **T3/T4: Impairment loss on PPE / Goodwill / Intangibles** | **No effect** | **No effect** | **↑** | **↓** | **↓** | Asset Turnover: **↑** | Non-current asset 跌（唔影響 CA/CL），NI 同 Equity 跌，Total Assets 跌。 |
| **T3: Upward Revaluation of PPE** (IAS 16 → OCI Revaluation Surplus) | **No effect** | **No effect** | **↓** | **↓** (ROA & ROE) | **↑** | Asset Turnover: **↓** | Non-current asset 同 Equity（OCI）升，但 **Net Income 唔變**！分母大咗令 ROA/ROE/Asset Turnover 跌，BVPS 升。 |
| **T4: Expense R&D costs** (IAS 38 Research phase) | **↓** (if paid cash) | **↓** (if paid cash) | **↑** | **↓** | **↓** | Asset Turnover: **↑** | Cash 跌、Expense 升 → NI 同 Equity 跌、Total Assets 跌。 |
| **T5: Pay off Accounts Payable with cash** (Dr AP, Cr Cash) | **↑** (if CR>1) | **↑** (if QR>1) | **↓** | **No effect** (immediate) | **No effect** | Asset Turnover: **↑** | 分子分母同減同額：當原比率 > 1，比率上升；若原比率 < 1，比率下降！ |
| **T5: Issue long-term bonds for cash** (Dr Cash, Cr Bonds Payable) | **↑** | **↑** | **↑** | **↓** (ROA immediate) | **No effect** | Asset Turnover: **↓** | Cash（CA）升，Non-current liability 升（CL 唔變）→ CR/QR 升；Total Debt 同 Total Assets 同增同額（因 D/A < 1，D/A 必升）。 |
| **T5: Recognize a current Provision** (e.g. Warranty / Lawsuit: Dr Expense, Cr Provision) | **↓** | **↓** | **↑** | **↓** | **↓** | — | CL 升、Total Liabilities 升、NI 同 Equity 跌。 |
| **T6: Declare a Cash Dividend** (Dr Retained Earnings, Cr Dividends Payable) | **↓** | **↓** | **↑** | ROE: **↑** (next/avg) | **↓** | — | 宣派當日即刻產生 CL（Dividends Payable）並減少 Equity（Assets 唔變）→ CR/QR 跌、D/A 升、BVPS 跌。**派發當日**（Dr Div Payable, Cr Cash）：CR/QR 若 > 1 會**回升**、D/A 跌、BVPS 無影響！ |
| **T6: Declare & issue a Share Dividend** (Dr RE, Cr Share Capital) | **No effect** | **No effect** | **No effect** | **No effect** | **↓** | — | 純屬 Equity 內部重分類，Assets、Liabilities、Total Equity 全部唔變；但 **Outstanding shares 增加**，所以 **BVPS 下降**！ |
| **T6: Share Repurchase / Treasury Shares** (Dr Treasury Shares, Cr Cash) | **↓** | **↓** | **↑** | ROE: **↑** / ROA: **↑** | **Depends** (↑ if buyback price < BVPS; ↓ if > BVPS) | Asset Turnover: **↑** | Cash 跌、Total Assets 跌、Ordinary Equity 跌、Outstanding Shares 跌。若回購價 < 原 BVPS，剩餘每股 BVPS 升；若回購價 > 原 BVPS，BVPS 跌！ |

> [!KEY] 數學速判法則：分子分母同加／同減同一個正數 `X`
> 設原比率為 `A ÷ B`（`A, B > 0`）：
> - **若 `A ÷ B > 1`**（例如 Current Ratio = 2.0）：同減 `X` → **比率上升（↑）**；同加 `X` → **比率下降（↓）**。
> - **若 `A ÷ B < 1`**（例如 Debt-to-Assets = 0.4，或 Quick Ratio = 0.8）：同加 `X` → **比率上升（↑）**；同減 `X` → **比率下降（↓）**。
> - **若 `A ÷ B = 1`**：同加或同減 `X` → **比率不變（No effect）**。
> 記住呢條規律，考試 5 秒秒殺所有「還 AP / 借長債 / 買存貨」MC！

---

## 5. 綜合計算範例 Worked Examples ★★★

### Example 1: Full Ratio Suite from Comparative Statements

Pacific Trading Ltd. reports the following (in HK$ thousands):
- **Income Statement (2026)**: Net credit sales = 4,800；COGS = 3,000；Interest expense = 120；Income tax expense = 180；Net income = 600。
- **Cash Flows (2026)**: Net cash provided by operating activities = 780；Capital expenditures = 350；Cash dividends (ordinary) = 150；Preference dividends = 60（Total cash dividends = 210）。
- **Statement of Financial Position**:

| Item (HK$'000) | 2025 | 2026 |
| :--- | ---: | ---: |
| Cash | 250 | 300 |
| Short-term investments | 100 | 150 |
| Accounts receivable (net) | 550 | 650 |
| Inventory | 480 | 520 |
| Prepaid expenses | 20 | 30 |
| **Total Current Assets** | **1,400** | **1,650** |
| **Total Assets** | **4,600** | **5,400** |
| **Total Current Liabilities** | **700** | **800** |
| **Total Liabilities** | **2,000** | **2,400** |
| Preference Share Capital | 500 | 500 |
| Ordinary Shareholders' Equity | 2,100 | 2,500 |
| Ordinary shares outstanding (thousands) | 500 | 500 |

**Step-by-step calculations (2026):**
1. **Current ratio** (Ending) = `1,650 ÷ 800 = 2.06 times`
2. **Quick (acid-test) ratio** (Ending) = `(300 + 150 + 650) ÷ 800 = 1,100 ÷ 800 = 1.38 times` *(excludes Inventory 520 and Prepaids 30)*
3. **Current cash debt coverage** = `780 ÷ [(700 + 800) ÷ 2] = 780 ÷ 750 = 1.04 times`
4. **Accounts receivable turnover** = `4,800 ÷ [(550 + 650) ÷ 2] = 4,800 ÷ 600 = 8.00 times` → **Average collection period** = `365 ÷ 8.00 = 45.6 days`
5. **Inventory turnover** = `3,000 ÷ [(480 + 520) ÷ 2] = 3,000 ÷ 500 = 6.00 times` → **Average days to sell** = `365 ÷ 6.00 = 60.8 days`
6. **Asset turnover** = `4,800 ÷ [(4,600 + 5,400) ÷ 2] = 4,800 ÷ 5,000 = 0.96 times`
7. **Profit margin on sales** = `600 ÷ 4,800 = 12.50%`
8. **ROA** = `600 ÷ 5,000 = 12.00%` *(Check DuPont: `12.50% × 0.96 = 12.00%` ✓)*
9. **ROE** = `(600 − 60) ÷ [(2,100 + 2,500) ÷ 2] = 540 ÷ 2,300 = 23.48%`
10. **EPS** = `(600 − 60) ÷ 500 = HK$1.08`
11. **Payout ratio (ordinary basis)** = `150 ÷ (600 − 60) = 150 ÷ 540 = 27.78%` *(Note: Total cash dividend payout = `210 ÷ 600 = 35.00%`; always follow W12 S43 ordinary basis when preference shares are present!)*
12. **Debt to assets ratio** (Ending) = `2,400 ÷ 5,400 = 44.44%`
13. **Times interest earned** = `(600 + 120 + 180) ÷ 120 = 900 ÷ 120 = 7.50 times`
14. **Cash debt coverage** = `780 ÷ [(2,000 + 2,400) ÷ 2] = 780 ÷ 2,200 = 0.35 times`
15. **Book value per share (BVPS)** (Ending) = `2,500 ÷ 500 = HK$5.00`
16. **Free cash flow (FCF)** = `780 − 350 − 210 = HK$220 thousand`

---

## 一分鐘總結 One-minute recap

- **17 Core Ratios (W3-4 S33–36)** 分四大類：Liquidity (3)、Activity (3)、Profitability (6)、Coverage (5)。
- **Flow ÷ Stock 用 Average**（ROA、ROE、Turnovers、Cash Debt Coverage）；**Stock ÷ Stock 用 Ending**（Current、Quick、Debt-to-Assets、BVPS）。
- **Quick Ratio** 只包 `Cash + Short-term investments + Net AR`；永遠剔除 Inventory 同 Prepaids。
- **Inventory Turnover** 分子必須係 `COGS`（唔係 Sales）；天數轉換永遠係 `365 ÷ Turnover`。
- **DuPont**：`ROA = Profit margin on sales × Asset turnover`；財務槓桿令 `ROE > ROA`（前提係資產回報高於借貸成本）。
- **Preference Shares 陷阱**：計 ROE 同 EPS 時，分子減 Preference Dividends，ROE 分母同 BVPS 分子減 Preference Equity；有 Preference Shares 時 Payout Ratio 用 Ordinary cash dividends ÷ Net income available to ordinary shareholders。
- **TIE 分子 = EBIT** = `Net income + Interest expense + Income tax expense`（千祈唔好漏加 Tax！）。
- **FCF** = `Operating cash flow − Capital expenditures − Cash dividends`（金額，唔係比率）。
- **Write-off under Allowance Method**：對 Current Ratio、Quick Ratio、Net AR、NI、AR Turnover 全部 **No effect**。
- **LCNRV write-down**：拉低 Current Ratio、ROA、ROE、BVPS，推高 Debt-to-Assets 同 Inv Turnover，對 **Quick Ratio 無影響**。
- **Cash dividend declaration vs. Share dividend**：Cash dividend 宣派即減 Equity、增 CL（拉低 CR/QR/BVPS）；Share dividend 對 Assets、Liabilities、Total Equity 無影響，但增加股數令 **BVPS 跌**。
- **Minicases 核心結論**：高 ROE 可能源自高負債與回購（DragonTech）；高 Payout 可能反映缺投資機會或借錢派息（Harbor）；BVPS 受歷史成本、無形資產未入賬、回購及缺乏前瞻性限制（Pearl）。

---

## 自我測試 Quick self-test

Q: Which two items are excluded from the numerator of the Quick (Acid-test) Ratio, and why?
A: Inventory and prepaid expenses. Inventory requires time and effort to sell before converting to cash, and prepaid expenses will be consumed in operations rather than converted into cash.

Q: Why does writing off an uncollectible account under the allowance method have NO effect on the Current Ratio or Accounts Receivable Turnover?
A: The journal entry (`Dr. Allowance for doubtful accounts, Cr. Accounts receivable`) reduces gross AR and the contra-asset allowance by the exact same amount, leaving Net Accounts Receivable, Total Current Assets, and Net Income completely unchanged.

Q: A company has a Current Ratio of 1.8. What happens to the Current Ratio if it pays HK$100,000 of Accounts Payable with cash? What if its Current Ratio was 0.8?
A: When Current Ratio > 1 (1.8), subtracting the same amount from numerator and denominator **increases** the Current Ratio. When Current Ratio < 1 (0.8), it **decreases** the Current Ratio.

Q: State the exact formula for Times Interest Earned (TIE). What is the most common mistake students make?
A: `(Net income + Interest expense + Income tax expense) ÷ Interest expense`. The most common mistake is forgetting to add back **Income tax expense** to Net Income (interest is paid before taxes, so EBIT must be used).

Q: How does an LCNRV inventory write-down affect the Current Ratio, Quick Ratio, and Inventory Turnover?
A: Current Ratio **decreases** (inventory falls), Quick Ratio has **no effect** (inventory is not in quick assets), and Inventory Turnover **increases** (inventory denominator falls and COGS/loss rises).

Q: Under what condition does a share repurchase (treasury shares) INCREASE Book Value Per Share (BVPS)?
A: When the repurchase price per share is **less than** the existing BVPS before the buyback. (If the repurchase price exceeds existing BVPS, BVPS decreases.)

Q: In the DragonTech minicase, ROE was 24.2% while ROA was only 8.8%. Name the two management actions that inflated ROE without proportionate operating improvement.
A: (1) Heavy debt financing (borrowing HK$800M — financial leverage), and (2) share repurchases (HK$300M), which shrank ordinary shareholders' equity in the denominator.

Q: List the four limitations of Book Value Per Share (BVPS) from the Pearl Innovation minicase.
A: (1) Historical cost accounting (assets like land may be severely understated), (2) unrecognized internally generated intangible assets (brands, customer relationships, skilled workforce), (3) distortion by share buybacks, and (4) ignores future earnings and growth prospects.
