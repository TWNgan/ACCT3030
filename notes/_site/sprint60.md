# ⚡ 真・零基礎保底 60%+ 保姆級急救手冊（配雙面 A4 Cheat Sheet）

> [!KEY] 寫給完全零會計基礎嘅你
> 呢科 Final 係 **Closed Book + 可以帶一張雙面 A4 Cheat Sheet**（你已經有現成印刷版 `[0]`–`[7F]`）。
> 你**唔需要背公式**，因為所有公式、PV 表、準則條件同縮寫表 `[7F]` 都印咗喺張紙度！你唯一要做嘅係睇明下面 **12 個必考套路**：每個套路我都用**人話解釋概念 → 逐步示範點代數字寫分錄 → 話你知 Cheat Sheet 邊一格搵答案**。跟足呢一頁，再喺本頁最底做埋 12 題速測同 3 題 Section B，零基礎都可以穩拎 **60%–75%+**！

---

## 0. 零基礎 3 分鐘入門：睇明全張卷嘅 3 條底層鐵律 `[0]`

> [!EXAM] 唔識做 Journal Entry（分錄）？記住呢 3 句就夠！
> 1. **會計恆等式**：`Assets (資產) = Liabilities (負債) + Equity (股東權益)`。賺錢（`Revenue`）令 `Equity` 升，使錢（`Expense`）令 `Equity` 跌。
> 2. **Dr（借方，寫左邊）vs Cr（貸方，寫右邊）生存口訣**：
>    - **放左邊 `Dr` 代表增加**：**資產 (Assets)**、**費用 (Expenses)**、**股息 (Dividends)**、**庫存股 (Treasury Shares)**。
>    - **放右邊 `Cr` 代表增加**：**負債 (Liabilities)**、**權益 (Equity)**、**收入 (Revenue)**、**資產扣減項 (Contra-Assets，例如 `AFDA`、`Accumulated Depreciation`)**。
>    - 要減少邊樣嘢？**調轉放另一邊**就得！（例如俾現金 `Cash` 少咗 → `Cr Cash`；收現金 `Cash` 多咗 → `Dr Cash`。）
>    - **鐵律**：每一條分錄嘅 **左邊總金額 (`Total Dr`) 必須等於 右邊總金額 (`Total Cr`)**！
> 3. **唔認得任何英文縮寫點算？** 即刻望 Cheat Sheet Side 2 最右欄 **`[7F]`**，或者睇下面速查表：

| 縮寫 | 英文全寫 | 人話意思 | 縮寫 | 英文全寫 | 人話意思 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AFDA** | Allowance for Doubtful Accounts | 預計收唔返嘅壞帳儲備 | **FVLCD** | FV Less Costs of Disposal | 即時賣出淨值 |
| **AOCI** | Accumulated OCI | 唔入損益表嘅累計未實現升值 | **GAS** | Goods Available for Sale | 期初存貨 + 本期買入總貨 |
| **ARO** | Asset Retirement Obligation | 將來拆廠/復原環境嘅法定欠債 | **LCNRV** | Lower of Cost or NRV | 成本同淨變現值取較低者 |
| **BDE** | Bad Debt Expense | 今期確認嘅壞帳費用 | **NRV** | Net Realizable Value | 賣價減完工費同銷售費 |
| **BV / CA** | Book Value / Carrying Amount | 帳面值（成本減累計折舊） | **OCI** | Other Comprehensive Income | 其他全面收益（唔計入 Net Income） |
| **BVPS** | Book Value Per Share | 每股帳面淨值 | **P&L** | Profit or Loss | 損益表（直接影響 Net Income） |
| **CL / NCL** | Current / Non-Current Liab. | 1 年內還 / 超過 1 年先還嘅債 | **RE / SP** | Retained Earnings / Share Premium | 留存盈利 / 股份溢價 |
| **COGS** | Cost of Goods Sold | 賣出貨物嘅成本 | **SFP** | Statement of Financial Position | 資產負債表 (Balance Sheet) |
| **DTL** | Deferred Tax Liability | 將來要補交嘅遞延稅項負債 | **VIU** | Value in Use | 繼續用落去未來現金流嘅現值 |
| **ECL** | Expected Credit Loss | 預期壞帳損失 | **WAAE** | Weighted-Avg Accum. Expenditures | 按時間加權嘅累計建廠支出 |

---

## 套路 1（Topic 1 `[1A]`–`[1D]`）：Cash 陷阱 + 壞帳 Aging Schedule

### 1. 人話秒懂
- **咩係 Cash Equivalent？** 幾乎等同現金嘅超短期投資，但必須喺**買入嗰日（at acquisition）**距離到期日 **少於 3 個月**！（如果原本係 1 年期債券，就算年結日剩返 2 個月到期都**唔算** Cash Equivalent！）
- **咩係 Aging Schedule（帳齡分析）？** 客人買貨賒數叫 `AR`（Accounts Receivable）。公司按欠款日數估算總共有幾多錢收唔返，呢個總數就係**期末目標 `AFDA`**。因為 `AFDA` 原本可能已經有餘額，你今期只需要「**補差額**」入壞帳費用 `BDE`！

> [!EG] 保姆級手算示範：壞帳補差額 + Write-off 陷阱
> 假設 Aging Schedule 計出今年底應該有 `AFDA = $10,000`（目標餘額）。
> - **情況 A**：調整前 `AFDA` 原本有 **Cr 餘額 `$2,000`**（已經儲咗 $2k）→ 只需再補 `$10,000 − $2,000 = $8,000`：
> ```
> Dr Bad Debt Expense (BDE)                  8,000
>     Cr Allowance for Doubtful Accounts     8,000
> ```
> - **情況 B（最常考陷阱！）**：調整前 `AFDA` 係 **Dr 餘額 `$2,000`**（之前撇帳過多，變咗負數！）→ 要由 `-2,000` 補上 `+10,000`，必須補 `$10,000 + $2,000 = $12,000`！
> - **Write-off（確認某客走數，撇帳 `$3,000`）**：`Dr AFDA 3,000 / Cr AR 3,000`。
>   - **記住鐵律**：`Net AR = AR − AFDA`。兩邊同時減 `$3,000`，所以 **Write-off 對 Net AR、Net Income、Working Capital 同 Current Ratio 全部「零影響」**！

> [!TRAP] Topic 1 四大送分 MC 陷阱（查 `[1A]` & `[1F]`）
> - **Postdated cheques（期票）/ IOUs**：唔係 Cash，係 **Receivables**！
> - **Bank Overdraft（銀行透支）**：IFRS 預設係 **Current Liability**（除非屬於 cash management 隨時正負波動）。
> - **Factoring（賣走應收帳）**：**Without recourse** = 賣斷（Sale，確認 `Loss on Sale`）；**With recourse** = 抵押借錢（Secured Borrowing，保留 AR、入 `Recourse Liability`）。

---

## 套路 2（Topic 1 `[1E]` + `[7E]`）：長期 Notes Receivable（PV 現值 + 有效利息）

### 1. 人話秒懂
你借錢俾人 3 年後先還 `$100,000`（**Face Value 面值**），佢每年俾你 `6%` 息（**Stated Rate 票面息率**），但市場合理息率係 `8%`（**Market Rate 市場息率**）。因為佢俾嘅息低過市場，張借據今日實際值嘅錢（**PV 現值**）一定**平過 `$100,000`**！
**點計 PV？** 永遠用 **Market Rate (`i`)** 去 Cheat Sheet **`[7E]`** 查兩個數字：`PVIF`（折現單筆本金）同 `PVIFA`（折現每年收嘅利息）！

> [!EG] 保姆級手算示範（1 Jan 借出 3 年期，Face `$100,000`，Stated `6%`，Market `8%`）
> **Step 1：查 `[7E]` 表（$n=3,\ i=8\%$）** 得 `PVIF = 0.7938`，`PVIFA = 2.5771`。
> **Step 2：計今日現值 PV**（每年收現金息 $= 100,000 \times 6\% = \$6,000$；若係 Zero-interest 就唔使計後半截！）：
> `PV = 100,000 × 0.7938 + 6,000 × 2.5771 = 79,380 + 15,463 = $94,843`
> ```
> (1 Jan 發行分錄)
> Dr Notes Receivable         94,843
>     Cr Cash                 94,843
> ```
> **Step 3：第 1 年底計利息（記住：真收入永遠乘 Market Rate，實收現金永遠乘 Stated Rate！）**
> - `Interest Revenue = 期初帳面值 × Market Rate = 94,843 × 8% = $7,587`
> - `Cash received = 面值 × Stated Rate = 100,000 × 6% = $6,000`
> - `差額 (Amortization) = 7,587 − 6,000 = $1,587`（加落張票據帳面值，令佢逐年滾返去 `$100,000`！）
> ```
> (31 Dec 第 1 年底分錄)
> Dr Cash                      6,000
> Dr Notes Receivable          1,587
>     Cr Interest Revenue      7,587
> ```
> 新帳面值 CA $= 94,843 + 1,587 = \$96,430$（第 2 年就用 `$96,430 × 8%` 計，如此類推！）。

---

## 套路 3（Topic 2 `[2A]`–`[2E]`）：存貨 LCNRV、Error B 同 Gross Profit Method

### 1. 人話秒懂
- **Product Cost vs Period Cost `[2A]`**：運貨**返嚟**倉庫嘅運費（**Freight-in**）係存貨成本；送貨**俾客**嘅運費（**Freight-out**）係銷售費用。**IFRS 嚴禁使用 LIFO！**
- **LCNRV（成本與可變現淨值孰低 `[2C]`）**：批貨買返嚟成本 `$100`，但如果依家最多賣 `$90`、仲要俾 `$10` 推銷費，咁佢實際淨值 `NRV = $90 − $10 = $80`。你**唔可以**呃人話佢值 `$100`，必須撇低去 `$80`（蝕 `$20`）！如果下年市價反彈，IFRS **必須撥回（Reversal）**，但**上限係原本成本 `$100`**（唔可以寫高過成本！）。
- **Gross Profit Method（火燭估計存貨損失 `[2E]`）**：倉庫燒晒唔知剩幾多貨？用「總貨 `GAS` − 估計賣咗嘅成本 `Est. COGS` = 燒毀存貨」！

> [!EG] 保姆級手算示範：Gross Profit Method（Markup on Cost 陷阱！）
> **題目**：期初存貨 `$20,000`，本期買貨 `$100,000`，淨銷售額 `Net Sales = $120,000`（記住扣 Sales Returns，**唔理 Sales Discounts**！）。題目話毛利係 **25% Markup on Cost**（注意唔係 on Sales！）。求燒毀存貨。
> 1. **先將 Markup on Cost 轉成 GP% on Sales（`[2E]` 公式）**：
>    `GP% on Sales = Markup ÷ (1 + Markup) = 0.25 ÷ 1.25 = 20%`
>    （常見速記：25% on cost = 20% on sales；50% on cost = 33.33% on sales！）
> 2. **計總可供銷售商品 GAS**：`$20,000 + $100,000 = $120,000`
> 3. **計估計銷貨成本 Est. COGS**：`$120,000 × (1 − 20%) = $96,000`
> 4. **估計期末存貨（火燭損失）**：`$120,000 − $96,000 = $24,000`！

> [!TRAP] 存貨錯誤必考 MC（Error B `[2B]`）
> 如果公司**同時漏記咗 `$10,000` 嘅 Purchases（買貨）同 Ending Inventory（期末存貨）**：
> - `COGS`、`Net Income`、`Working Capital (CA − CL)` **全部零影響**（因為兩邊抵銷晒！）。
> - 但 **`Current Ratio (CA ÷ CL)` 會偏高（Overstated，當原本 CR > 1）**！

---

## 套路 4（Topic 2 `[2F]`）：Retail Inventory Method（零售價法 — Section B 常客！）

### 1. 人話秒懂
百貨公司貨品太多，平時只記住「成本價 (Cost)」同「標價 (Retail)」。年底數完剩低幾多標價嘅貨，乘以一個 **Cost-to-Retail Ratio（成本佔標價比例）**，就推算出期末存貨成本！
**唯一核心分別（考場必考！）**：
- **Conventional Retail Method（LCNRV 近似法）**：計 Ratio 分母時，**加 `Net Markups`（加價），但唔減 `Net Markdowns`（減價）**！因為分母大咗，計出嚟嘅 Ratio 較低，存貨估得較保守。
- **Cost Retail Method**：計 Ratio 分母時，`Net Markups` 同 `Net Markdowns` **兩個都計**！

> [!EG] 保姆級手算示範：Conventional Retail Method（4 步填表）
> 已知：Beg Inv (Cost `$20k`, Retail `$30k`)；Purchases (Cost `$80k`, Retail `$120k`)；Net Markups `$10k`；Net Markdowns `$8k`；Net Sales `$112k`。
> 1. **分子（GAS at Cost）** = `20k + 80k = $100k`
> 2. **分母（Conventional Retail，唔減 Markdowns！）** = `30k + 120k + 10k = $160k`
> 3. **Cost-to-Retail Ratio** = `100k ÷ 160k = 62.5%`
> 4. **減走 Markdowns 同 Sales 計期末標價** = `160k − 8k − 112k = $40k` → **期末存貨成本** = `$40k × 62.5% = $25,000`！
> （特殊項目直接望 `[2F]`：**Abnormal shortage** 喺計 Ratio **前**扣 Cost & Retail；**Normal shortage** 同 **Employee discounts** 喺計 Ratio **後**只扣 Retail！）

---

## 套路 5（Topic 3 `[3B]`–`[3C]`）：IAS 23 借貸利息資本化 + 資產交換

### 1. 人話秒懂：點解起廠借錢嘅利息可以計入資產成本？
公司借錢起一棟自用廠房（**Qualifying Asset**），起緊期間嘅利息唔當普通費用，而係加落廠房成本度（**Capitalize**）。分兩種借錢：
- **Specific Borrowing（專款專用借貸）**：成筆錢專為起廠而借 → 直接用 **`實際利息 − 閒置資金暫時投資賺返嚟嘅利息`**（⚠ **千祈唔好乘 WAAE！**）。
- **General Borrowing（一般公司借貸）**：公司本身借落嘅錢拎部分去起廠 → 先計每筆建廠支出喺今年佔咗幾多個月（**WAAE**），再乘平均利率 **`Cap Rate`**（上限係實際 General 利息）。
- **混合兩者點做？** 按日期順序，**先用晒 Specific 筆錢，多出嚟嘅支出先計入 General WAAE**！

> [!EG] 保姆級手算示範：IAS 23 混合借貸
> 建廠支出：1 Jan 俾 `$100k`、1 Jul 俾 `$200k`。Specific loan `$100k @ 10%`（暫時投資賺息 `$1k`）；General loans 平均利率 `8%`（實際總息 `$30k`）。
> 1. **Specific**：1 Jan 嘅 `$100k` 剛好用晒 Specific loan → 資本化 = `$100k × 10% − $1k = $9,000`。
> 2. **General WAAE**：剩低 1 Jul 嘅 `$200k`（由 7 月到 12 月佔 `6/12` 年）→ `WAAE = $200k × 6/12 = $100k` → 資本化 = `$100k × 8% = $8,000`（≤ `$30k` 實際息，OK！）。
> 3. **總資本化利息** = `$9,000 + $8,000 = $17,000`（`Dr Building 17k`）；剩低 General 息 `$30k − $8k = $22,000` 入 `Dr Interest Expense`。

- **Non-monetary Exchange（以物換物 `[3C]`，兩句秒殺！）**：
  - **有 Commercial Substance**（換完之後未來現金流明顯唔同）：新資產 = `FV of asset given + Cash paid (或 − Cash received)`，**確認全部 Gain/Loss**（`FV given − CA given`）！
  - **冇 Commercial Substance**：新資產 = `CA of asset given + Cash paid (或 − Cash received)`，**0 Gain / 0 Loss**！

---

## 套路 6（Topic 3 `[3E]`–`[3F]`）：IAS 36 資產減值與撥回上限 + IAS 16 重估

### 1. 人話秒懂
- **Impairment（減值）**：部機器帳面值（`CA`）仲有 `$80k`，但依家賣出去只值 `$50k`（`FVLCD`），繼續用落去未來現金流現值只值 `$60k`（`VIU`）。咁部機最多只幫公司搵返 **`Recoverable Amount = max(50k, 60k) = $60k`**！帳面值 `$80k > $60k`，必須減值 `$20k`（`Dr Loss on Impairment 20k / Cr Accum. Dep 20k`）！
- **Reversal（撥回上限 Ceiling — 超常考陷阱！）**：如果過兩年部機市道轉好，IFRS 准許將 PPE 減值撥回（**Goodwill 永遠唔准撥回！**），但撥回後嘅新帳面值**唔可以高過「如果當年從未減值、正常折舊到今日應該有嘅帳面值」**！

> [!EG] 保姆級手算示範：IAS 36 減值 + 撥回上限
> 機器成本 `$100k`，10 年直線折舊（每年 `$10k`），無殘值。
> - **第 2 年底**：帳面值 `CA = 100k − 20k = $80k`。可收回金額 `Recoverable = $56k` → 減值 `$24k`，新 `CA = $56k`。
> - **第 3 年折舊**（剩餘 8 年）：每年新折舊 $= 56k ÷ 8 = \$7k$ → 第 3 年底 `CA = 56k − 7k = $49k`。
> - **第 3 年底市道大好**：Recoverable 升到 `$75k`！可以撥幾多？
>   - 先計**天花板（未減值下第 3 年底應有 CA）** $= 100k − 3 × 10k = \mathbf{\$70k}$！
>   - 雖然 Recoverable 有 `$75k`，但最多只可以撥上 `$70k`！所以撥回金額 $= 70k − 49k = \mathbf{\$21,000}$！
> ```
> Dr Accumulated Depreciation      21,000
>     Cr Recovery of Impairment Loss (P&L)    21,000
> ```

- **IAS 16 Revaluation（重估模式 `[3F]`）**：
  - **升值**（FV > CA）：升幅唔入 Profit，入 **OCI**（`Cr Revaluation Surplus`）。
  - **跌值**（FV < CA）：先扣晒以前儲落嘅 `Revaluation Surplus (OCI)`，**扣唔夠先入 `P&L`（`Dr Loss on Revaluation`）**！（記住：AOCI 永遠唔可以係負數！）

---

## 套路 7（Topic 4 `[4A]`–`[4D]`）：IAS 38 研發費用 + IFRS 3 商譽與香港 DTL

### 1. 人話秒懂
- **Research vs Development（研發 `[4A]`）**：研究階段（**Research**，未知有冇用）**永遠即期入費用（Expense）**；開發階段（**Development**）必須**同時符合 `[4A]` 全部 6 個條件**（技術可行、有意完成、有能力賣/用、未來經濟利益、資源充足、成本可靠計量），先可以由**達標當日起**資本化做無形資產（以前已經入咗費用嘅唔可以追認！）。
- **Goodwill（商譽 `[4C]`）**：你用 `$72M` 買起一間公司，點算係買貴咗定買平咗？將「成交價」減去「被收購公司淨資產公允值（記得扣埋香港 16.5% 遞延稅 `DTL`！）」——正數係 **Goodwill**（永不攤銷，每年測減值，**減值永不撥回**）；負數係 **Bargain Purchase**（買到平貨！Goodwill = `$0`，賺咗嗰截即刻入 P&L 做 **`Gain on Acquisition`**！）。

> [!EG] 保姆級手算示範：Goodwill + 香港 16.5% DTL
> 現金 `$72M` 收購公司。帳面淨資產 `$54M`，額外發現未入帳 Customer Relationships（公允值 `FV = $12M`，稅局唔俾扣稅即 `Tax Base = $0`，香港稅率 `16.5%`）。
> 1. **計 DTL**（因為帳面多咗 `$12M` 資產將來要交稅）：`DTL = ($12M − $0) × 16.5% = $1.98M`
> 2. **計可辨認淨資產公允值** = `54M + 12M − 1.98M = $64.02M`
> 3. **Goodwill** = `$72M − $64.02M = $7.98M`！（若成交價係 `$60M`，則 Goodwill = `$0`，入 `Gain on Acquisition = $4.02M`！）

> [!EXAM] BrightLife R&D 個案滿分英文句（`[4D]` 直接抄！）
> *Under IAS 38, research costs must be expensed as incurred, while development costs can only be capitalized when all six criteria are met. Reclassifying research as development artificially inflates current profit without changing total cash flows, which is an earnings management red flag.*

---

## 套路 8（Topic 5 `[5A]`–`[5D]`）：IAS 37 撥備、保用、環境負債 (ARO)

### 1. 人話秒懂：幾時要將「官司/賠款」入帳做負債？
- **Provision（撥備）入帳 3 條件**：① 現有義務（Present obligation）+ ② 賠錢機會 **Probable (`> 50%`)** + ③ 金額可合理估計。
- **點估金額？** 單一官司用 **Most likely outcome**（最可能結果）；大量細件（如產品保用）用 **Expected value**（機率加權平均）。
- **不對稱陷阱 `[5D]`**：負債 **Probable (51–89%)** 就要入帳；但官司贏錢（**Contingent Asset**）要 **Virtually certain (≥ 90%)** 先准入帳（51–89% 只可喺附註披露！）。
- **兩種保用（Warranties `[5B]`）**：
  - **Assurance Warranty（跟機免費保用）**：賣貨嗰日一次過估算未來維修費，入 `Dr Warranty Expense / Cr Warranty Liability`。
  - **Service Warranty（客人額外俾錢買延長保用）**：收錢嗰日入負債 `Cr Unearned Warranty Revenue`，等原保用期完咗之後，再按直線法逐年確認收入！
- **Restructuring（重組撥備 `[5C]`）**：必須**有詳細正式計劃 AND 年結前已對外公布/啟動**（淨係董事會開會通過 = `$0`！）。只包裁員費/解約罰款；**唔包**員工再培訓、搬遷費、新系統。
- **Onerous Contract（虧損合約 `[5C]`）**：取 `min(繼續履行淨虧損, 違約罰款)`。

> [!EG] 保姆級手算示範：Environmental Liability / ARO（`[5C]` + `[7E]`）
> 1 Jan 建油井花 `$500k`，5 年後法定拆遷費 `$100k`，折現率 `10%`（查 `[7E]` `PVIF(5, 10%) = 0.6209`）。
> 1. **第 1 日計現值 PV** = `$100,000 × 0.6209 = $62,090`（加入油井成本，令總成本變 `$562,090`）：
> ```
> Dr Oil Platform                  62,090
>     Cr Environmental Liability   62,090
> ```
> 2. **第 1 年底必做兩條分錄**（一條折舊資產，一條將負債複利滾上去！）：
> ```
> (折舊 ARO 部分: 62,090 ÷ 5)
> Dr Depreciation Expense          12,418
>     Cr Accumulated Depreciation  12,418
>
> (利息滾存 Unwinding: 62,090 × 10%)
> Dr Interest Expense               6,209
>     Cr Environmental Liability    6,209
> ```
> 第 1 年底負債變 `$62,090 + $6,209 = $68,299`（第 2 年利息就乘 `$68,299 × 10%`！）。

---

## 套路 9（Topic 6 `[6A]`–`[6C]`）：Treasury Shares（回購股）+ 股息與拆細

### 1. 人話秒懂
- **Treasury Shares（庫存股）**：公司用現金買返自己嘅股票。佢**唔係資產**，係 **Contra-Equity（減少股東權益）**！**最鐵嘅原則：買賣自己股票永遠唔可以影響 Profit or Loss（損益表）！**
- **Share Dividend vs Share Split（派紅股 vs 拆股 `[6C]`）**：
  - **Cash Dividend**：宣告日減 `RE`（Equity 跌）、加 `Dividends Payable`（CL 升）；派錢日 `Dr Div Payable / Cr Cash`（Equity 唔變）。
  - **Share Dividend（IFRS 必考陷阱！）**：用 **PAR VALUE（面值，唔係市價！）** 由 `RE` 轉去 `Ord. Share Dividend Distributable`（Equity 科目），**Total Equity 完全不變**！
  - **Share Split（拆股，如 2-for-1）**：**No Journal Entry（唔使寫分錄！）** 股數變 2 倍、每股面值減半，所有帳面金額零變化！

> [!EG] 保姆級手算示範：Treasury Shares 低價再賣（`[6B]` 必考分錄！）
> 以 `$10` 買回 `1,000` 股（成本 `$10,000`）→ 以 `$12` 賣出 `400` 股 → 再以 `$7` 賣出 `600` 股。
> 1. **買回**：`Dr Treasury Shares 10,000 / Cr Cash 10,000`
> 2. **高價 `$12` 賣 `400` 股**（成本 `$4,000`，多出 `$800` 入 `SP—Treasury`）：
> ```
> Dr Cash                            4,800
>     Cr Treasury Shares             4,000
>     Cr Share Premium—Treasury        800
> ```
> 3. **低價 `$7` 賣 `600` 股**（收 `$4,200`，成本 `$6,000`，差額 `$1,800`：**先扣晒之前儲落嘅 `$800` `SP—Treasury`，唔夠嗰 `$1,000` 扣 `Retained Earnings`**，⚠ 永遠唔扣 `Share Premium—Ordinary`！）：
> ```
> Dr Cash                            4,200
> Dr Share Premium—Treasury            800
> Dr Retained Earnings               1,000
>     Cr Treasury Shares             6,000
> ```

---

## 套路 10（Topic 7 `[7A]`–`[7C]`）：Financial Ratios + `±X` 捷徑 + Week 12 三大個案

### 1. 人話秒懂：17 條比率唔使背！
全部公式印喺 Cheat Sheet **`[7A]`**，只需要記住 2 條規則：
- **分子係損益表項目（Flow，如 Sales / NI），分母係資產負債表項目（Stock，如 AR / Assets / Equity）** → 分母要取 **Average `(期初 + 期末) ÷ 2`**！
- **分子分母都係資產負債表項目（Stock ÷ Stock）** → 直接用**期末 Ending**（例如 `Current Ratio`、`Quick Ratio`、`Debt-to-Assets`、**`BVPS`**）。

### 2. 「交易對 Current Ratio 影響」3 秒心算捷徑（`[7B]`）
假設原本 `Current Ratio = CA ÷ CL = 2.0`（即 **`> 1`**，例如 `200 ÷ 100 = 2.0`）：
- 如果一筆交易令 **CA 同 CL 同時減 `$50`**（例如用現金還應付帳款 `Dr AP / Cr Cash`）→ 新比率 `150 ÷ 50 = 3.0`（**上升 ↑！**）。
- 如果 **CA 同 CL 同時加 `$50`**（例如賒帳買存貨 `Dr Inv / Cr AP`）→ 新比率 `250 ÷ 150 = 1.67`（**下跌 ↓！**）。
- （如果原本比率 `< 1`，方向啱啱相反！考場唔確定就自己代 `200/100` 試 5 秒，百發百中！）

### 3. Week 12 三大個案批判（Section B 討論題直接套用 **RAC：Rule → Apply → Conclude**！）
> [!EXAM] 直接抄落卷嘅英文高分句（`[7C]`）
> - **DragonTech（ROE 升到 24.2% 但 ROA 只係 8.8%）**：*A higher ROE does not necessarily indicate superior operating performance. Here, ROE increased primarily due to higher financial leverage (debt) and share repurchases shrinking the equity base, which significantly increases financial risk.*
> - **Harbor Holdings（Payout 30% 升去 70%，但 CapEx 大跌、長債大升）**：*I would not automatically treat the higher payout ratio as a positive signal. The sharp drop in CapEx and surge in long-term debt suggest the company may lack profitable growth opportunities or is borrowing to fund dividends; we must examine OCF, FCF, and debt maturity schedules.*
> - **Pearl Innovation（BVPS 由 $2 升去 $3 但股價由 $3.60 跌去 $3.10）**：*I disagree with the Chairman. BVPS rose mechanically due to share buybacks even though shareholder wealth declined. BVPS is limited by historical cost accounting, unrecognized intangible assets, buyback distortion, and its failure to reflect future cash flows.*

---

## 🎯 讀完即做：4 條零基礎驗收題（全對 = 已經掌握 60%+ 核心！）

Q: 調整前 `AFDA` 有 **Dr 餘額 `$1,500`**，Aging Schedule 顯示期末應有 `AFDA = $8,000`。今期應入幾多 `Bad Debt Expense`？之後 Write-off `$2,000` 對 Net AR 有咩影響？
A: `BDE = $8,000 + $1,500 = $9,500`（`Dr BDE 9,500 / Cr AFDA 9,500`）。Write-off（`Dr AFDA / Cr AR`）對 Net AR、Net Income 同 Current Ratio 全部 **零影響**！

Q: 某貨品成本 `$100`，售價 `$110`，銷售費 `$25`。按 IFRS LCNRV 應入帳幾多？如果下年 NRV 反彈到 `$115`，最多可以撥回幾多？
A: `NRV = 110 − 25 = $85 < $100`，所以入帳 **`$85`**（減值 `$15`）。下年撥回上限係原成本 `$100`，所以最多只可以撥回 **`$15`**（不可寫成 `$115`）。

Q: 以 `$10` 買回 500 股庫存股，之後全數以 `$8` 賣出（公司冇 `SP—Treasury` 餘額，但有 `SP—Ordinary $50,000` 同 `RE $20,000`）。蝕嗰 `$1,000` 扣邊個科目？
A: 扣 **`Dr Retained Earnings $1,000`**！永遠唔可以入 P&L，亦永遠唔可以扣 `Share Premium—Ordinary`！

Q: 公司原本 `Current Ratio = 1.8`。今日用現金 `$50,000` 償還應付帳款（`Dr AP / Cr Cash`），`Current Ratio` 會點變？
A: **上升（Increase ↑）**！因為原本比率 `> 1`，分子 (`CA`) 同分母 (`CL`) 同時減相同數目會令比率變大（例：`180/100 = 1.8` → `130/50 = 2.6`）。

---

## 🏁 最後一步（唔好淨係睇！即刻喺下面做題鎖分！）
向下碌直接做本頁嘅 **⚡ 12 題 Cheat Sheet 實戰速測**（每題限時 60 秒查表答，目標 ≥ 9/12）同埋 **✍️ 3 條 Section B 逐步揭開**！
