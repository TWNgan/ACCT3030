# Topic 2: Inventories — Additional Valuation Issues (IAS 2)

> [!KEY] 一句總結
> 本章重點在於存貨計價的進階問題：由 **Product Costs vs. Period Costs** 及 **Inventory Errors** 入手，核心考核 **Lower-of-Cost-or-Net-Realizable-Value (LCNRV)** 規則（含 COGS Method vs. Loss Method 及 IFRS 獨有的 Reversal 轉回）、**Purchase Commitments**、**Gross Profit Method**（特別是 Markup on Cost 與 Gross Profit on Sales 的換算），以及 **Retail Inventory Method (RIM)**（Conventional vs. Cost Method 及各項 Special Items 的處理）與 **Inventory Turnover** 分析。

## 考點地圖 Exam map

| Concept | 重要度 | 常見考法 (how it's tested) | Source |
| :--- | :--- | :--- | :--- |
| Product Costs vs. Period Costs & Purchase Discounts | ★★ | 分辨項目應資本化入 Inventory 還是即期列作 Expense；Gross vs. Net Method 分錄 | (W6-7 S5–8, Product costs doc) |
| Perpetual vs. Periodic & Cost Flow Methods (FIFO / Average / Specific ID) | ★★ | 比較 Perpetual 與 Periodic 下 FIFO（結果相同）及 Average Cost（結果不同）；IFRS 禁止 LIFO | (W6-7 S9–18) |
| Effect of Inventory Errors | ★★★ | 計算 Ending Inventory 錯報（兩年 Counterbalancing 效應）及 Purchases + EI 同時錯報對 Working Capital 與 Current Ratio 的影響 | (W6-7 S19–21) |
| LCNRV Rule (NRV Formula, Item vs. Group, COGS vs. Loss Method, Reversal) | ★★★ | 計算 NRV 與 Write-down；比較 Item-by-Item vs. Category vs. Total；寫出 Loss Method 分錄、Allowance 帳戶及後續 NRV 回升之 Reversal（上限為原成本） | (W6-7 S22–28) |
| Other Valuation Issues & Purchase Commitments | ★★ | NRV 例外情況（Agricultural Assets、Broker-Traders）；Non-cancellable Purchase Commitments 跌價確認負債及回升轉回 | (W6-7 S29, 課本補充) |
| Gross Profit Method & Markup/Margin Conversion | ★★★ | 由 Markup on Cost 換算為 Gross Profit on Sales，估算期末存貨及火災/失竊損失（Fire Loss） | (W6-7 S30–35, GP doc) |
| Retail Inventory Method (Conventional vs. Cost & Special Items) | ★★★ | 計算 Conventional (LCNRV) 及 Cost Method 的 Cost-to-Retail Ratio 與期末存貨；判斷 Freight-in、Normal vs. Abnormal Shortage、Employee Discounts 等對 Ratio 及 EI 的影響 | (W6-7 S36–48, RIM doc) |
| Presentation, IFRS Disclosures & Inventory Turnover | ★★ | 背誦 IAS 2 七項必要披露；長週期存貨分類；計算 Inventory Turnover 與 Average Days to Sell | (W6-7 S49–52, 課本補充) |

---

## 1. 存貨控制核心概念 Revision of Inventory Control

### 1.1 Merchandisers vs. Manufacturers & Cost Flow (W6-7 S3–4)

- **Merchandising Company**（買賣業）：只有單一 `Inventory` 帳戶，由 Cost of goods purchased 轉入，賣出時轉為 `Cost of Goods Sold (COGS)`。
- **Manufacturing Company**（製造業）：分為三個存貨帳戶——**Raw Materials**（原材料）、**Work in Process (WIP)**（在製品）及 **Finished Goods**（製成品）。Direct materials、Direct labor 及 Manufacturing overhead 歸集至 WIP，完工後轉入 Finished Goods，售出時轉為 COGS。
- 成本流轉公式：`Beginning Inventory + Cost of Goods Purchased (or Manufactured) = Cost of Goods Available for Sale (GAS)`；`GAS − Ending Inventory = Cost of Goods Sold`。

### 1.2 Product Costs vs. Period Costs (W6-7 S5–6, Product costs doc) ★★

- **Product Costs**（產品成本 / Inventoriable costs）：與將貨品運抵買方營業地點及轉化為可售狀態直接相關的成本，先資本化（capitalized）計入 Inventory，待貨品售出時才透過 COGS 轉作費用。
- **Period Costs**（期間成本）：非生產或非直接採購相關的開支，發生時即期入賬為費用（expensed immediately when incurred），**不得**計入存貨成本。

| Cost Type | Manufacturers（製造業） | Merchandisers（買賣業） | Accounting Treatment |
| :--- | :--- | :--- | :--- |
| **Product Costs** | Direct materials, Direct labor, Manufacturing overhead | Purchase price, Import duties & other taxes (e.g., tariff), Transportation-in (freight-in), Handling charges directly related to acquisition (e.g., packaging, warehousing charges for acquisition) | Capitalized as `Inventory`; expensed as `COGS` when sold |
| **Period Costs** | Administrative expenses (office rent, legal fees), Selling & marketing, General expenses not related to production (corporate insurance, office utilities), Finance costs | Store salaries, Advertising, Corporate insurance & utilities, Finance costs (interest expense) | Expensed immediately in the period incurred |

> [!TRAP] Slide 6 字眼筆誤與常見 MC 陷阱
> 1. 講義 S6 寫 Period costs 為「Costs that are directly related...」屬明顯筆誤，正確定義見補充文件：Period costs 是 **non-production / indirectly related** 成本。
> 2. **Freight-in**（運入運費）是 Product cost（入 Inventory）；**Freight-out / Delivery expense**（運出運費）是 Selling expense（Period cost）。
> 3. **Interest / Finance costs** 一般屬 Period cost，不可計入存貨成本（除非屬需要極長時間達致可售狀態的 qualifying assets，如陳年威士忌，見 IAS 23）。

### 1.3 Treatment of Purchase Discounts (W6-7 S7–8) ★★

IASB（IAS 2）規定 **Purchase or trade discounts**（購貨折扣／商業折扣）必須作為存貨成本的扣減（reduction from the cost of inventories）。會計處理分 **Gross Method** 與 **Net Method**：

> [!EG] Gross Method vs. Net Method（W6-7 S8）
> 假設購貨成本 $10,000，付款條件 `2/10, net 30`。其中 $4,000 於折扣期內付款，$6,000 於折扣期後付款。
>
> **1. 購貨時（Purchase of $10,000, terms 2/10, n/30）**
> ```text
> [Gross Method]
> Dr. Purchases                         10,000
>     Cr. Accounts Payable                      10,000
>
> [Net Method] ($10,000 × 98% = $9,800)
> Dr. Purchases                          9,800
>     Cr. Accounts Payable                       9,800
> ```
>
> **2. 折扣期內支付 $4,000 發票（$4,000 × 2% = $80 折扣）**
> ```text
> [Gross Method]
> Dr. Accounts Payable                   4,000
>     Cr. Purchase Discounts                        80
>     Cr. Cash                                   3,920
>
> [Net Method]
> Dr. Accounts Payable                   3,920
>     Cr. Cash                                   3,920
> ```
>
> **3. 折扣期後支付 $6,000 發票（喪失 $6,000 × 2% = $120 折扣）**
> ```text
> [Gross Method]
> Dr. Accounts Payable                   6,000
>     Cr. Cash                                   6,000
>
> [Net Method]
> Dr. Accounts Payable                   5,880
> Dr. Purchase Discounts Lost              120
>     Cr. Cash                                   6,000
> ```

> [!KEY] Net Method 的理論優勢（課本補充）
> Net Method 在理論上更優越，因為它直接以淨現金價格記錄存貨成本，並將未享折扣單獨列為 `Purchase Discounts Lost`（Financing expense / Other expense），有助管理層監察付款效率。

### 1.4 Perpetual vs. Periodic Inventory System (W6-7 S9)

| Feature | Perpetual Inventory System（永續盤存制） | Periodic Inventory System（定期盤存制） |
| :--- | :--- | :--- |
| Purchase entry | `Dr. Inventory / Cr. Accounts Payable` | `Dr. Purchases / Cr. Accounts Payable` |
| Sale entry | 同時做兩筆分錄：記錄 Revenue 及 `Dr. COGS / Cr. Inventory` | 只記錄 Revenue，銷貨時**不記錄** COGS |
| Ending Inventory & COGS | 帳面持續更新 Inventory 與 COGS 餘額；年終實地盤點差異計入 `Inventory Over and Short`（列作 COGS 調整） | 期末透過實地盤點（physical count）決定 Ending Inventory；COGS 為「倒算差額」（Balancing Figure） |

### 1.5 Inventory Cost Flow Methods (W6-7 S10–18) ★★

以講義 S11–18 三月份數據為例：Beginning inventory (Mar 2) 2,000 @ €4.00 = €8,000；Mar 15 Purchase 6,000 @ €4.40 = €26,400；Mar 19 Sale 4,000 units；Mar 30 Purchase 2,000 @ €4.75 = €9,500。總計 `Goods Available for Sale = 10,000 units = €43,900`；`Ending Inventory = 6,000 units`。

| Method | System | Key Rule & Calculation (March Example) | Ending Inventory | COGS |
| :--- | :--- | :--- | :--- | :--- |
| **Specific Identification** | Either | 適用於低銷量、高單價、異質商品（heterogeneous goods，如 property, jewels, antiques）；成本流與實物流一致。例：剩餘 Mar 2 (1,000) + Mar 15 (3,000) + Mar 30 (2,000) | €26,700 | €17,200 |
| **Weighted-Average** | Periodic | 適用於低價、高銷量、同質商品（homogeneous products）。`Avg cost = €43,900 ÷ 10,000 = €4.39`；`EI = 6,000 × €4.39` | €26,340 | €17,560 |
| **Moving-Average** | Perpetual | **每次購貨後**重新計算平均單位成本。Mar 15: `€34,400 ÷ 8,000 = €4.30`；Mar 19 售出 `4,000 × €4.30 = €17,200`，餘 `4,000 @ €4.30 = €17,200`；Mar 30: `(€17,200 + €9,500) ÷ 6,000 = €4.45` | €26,700 | €17,200 |
| **FIFO** | Periodic | 假設先買先賣，期末存貨由最近期購貨往前推算：`2,000 @ €4.75 + 4,000 @ €4.40` | **€27,100** | **€16,800** |
| **FIFO** | Perpetual | Mar 19 售出 `2,000 @ €4.00 + 2,000 @ €4.40 = €16,800`；期末剩餘 `4,000 @ €4.40 + 2,000 @ €4.75` | **€27,100** | **€16,800** |

> [!KEY] 兩個必背結論
> 1. **FIFO Periodic 與 FIFO Perpetual 在任何情況下得出的 Ending Inventory 及 COGS 必定完全相同！**（W6-7 S18）但 Weighted-Average (Periodic) 與 Moving-Average (Perpetual) 的結果通常**不同**。
> 2. **IFRS (IAS 2) 禁止使用 LIFO (Last-In, First-Out)**（課本補充）。在物價上漲（rising prices）時期，FIFO 得出較高 Ending Inventory、較低 COGS 及較高 Net Income，期末存貨最貼近現行重置成本（current cost）。

---

## 2. 存貨錯誤的影響 Effect of Inventory Errors (W6-7 S19–21) ★★★

### 2.1 Case A: 僅期末存貨低估 Ending Inventory Understated (W6-7 S19–20)

假設 2025 年 Ending Inventory 低估（Understated）HK$10,000，而 Purchases 正確無誤：

| Financial Statement Item | Year 1 (2025) Effect | Year 2 (2026) Effect | End of Year 2 Cumulative |
| :--- | :--- | :--- | :--- |
| **Beginning Inventory** | No effect | Understated | — |
| **Ending Inventory** | **Understated** | No effect | Correct |
| **Cost of Goods Sold** | **Overstated** | **Understated** | 2-year total Correct |
| **Net Income** | **Understated** | **Overstated** | 2-year total Correct |
| **Retained Earnings** | **Understated** | **No effect (Counterbalanced)** | Correct |
| **Working Capital & Current Ratio** | **Understated** | No effect | Correct |

> [!KEY] Counterbalancing Error（自動抵銷錯誤）
> 單純的期末存貨錯誤會在兩年內自動抵銷（counterbalance），第二年末的 Retained Earnings 及兩年累計 Net Income 均會回復正確；**但兩年的 Income Statement 各自依然是錯的**（Year 1 低估、Year 2 高估），故若於 Year 2 發現仍須作前期調整（prior-period adjustment）。（例：W6-7 S20 Yei Chen Ltd. 2025 NI 少報 HK$10,000、2026 NI 多報 HK$10,000，兩年總和同為 HK$30,000。）

### 2.2 Case B: 購貨與期末存貨同時低估 Purchases & Ending Inventory Understated by Same Amount (W6-7 S21)

典型情境：年終有一批 **FOB Shipping Point** 的在途貨品（goods in transit），既沒有記入 Purchases（及 Accounts Payable），也沒有計入期末盤點存貨。

| Statement of Financial Position | Effect | Income Statement | Effect |
| :--- | :--- | :--- | :--- |
| Inventory | **Understated** | Purchases | **Understated** |
| Accounts Payable | **Understated** | Ending Inventory | **Understated** |
| Retained Earnings | **No effect** | Cost of Goods Sold | **No effect** |
| Working Capital (`CA − CL`) | **No effect** | Net Income | **No effect** |
| **Current Ratio (`CA ÷ CL`)** | **Overstated** (assuming CR > 1) | | |

> [!TRAP] 呢個位最易中伏！Current Ratio 點解會 Overstated？
> 當原本 Current Ratio > 1（例如 `CA = 200, CL = 100`，正確 `CR = 2.0`），若 Purchases 與 Inventory 同時漏記 50，帳面變為 `CA = 150, CL = 50`，`CR = 3.0`（**Overstated**）！相反，Working Capital = `150 − 50 = 100` 與正確的 `200 − 100 = 100` 完全不變（**No effect**）。

---

## 3. 成本與可變現淨值孰低法 Lower-of-Cost-or-Net-Realizable-Value (LCNRV) (W6-7 S22–28) ★★★

### 3.1 定義與 NRV 計算公式 (W6-7 S22–23)

根據 **IAS 2**，當存貨的未來經濟效用（future utility）跌至低於原始歷史成本（如損毀、過時、市價下跌），須放棄歷史成本原則，將存貨減記至 **Net Realizable Value (NRV)**（可變現淨值）：

`NRV = Estimated selling price in the ordinary course of business − Estimated costs of completion − Estimated costs necessary to make the sale`

> [!EG] Mander AG（W6-7 S23）
> Unfinished inventory 成本 €950，預計售價 €1,000，預計完工成本 €50，預計銷售費用 €200。
> - `NRV = €1,000 − €50 − €200 = €750`
> - `LCNRV = min(€950, €750) = €750`（列報於 Statement of Financial Position）
> - `Loss on inventory write-down = €950 − €750 = €200`（列報於 Income Statement）

### 3.2 應用層級：Item-by-Item vs. Major Groups vs. Total Inventory (W6-7 S24–25)

以講義 S24–25 **Jinn-Feng Foods**（單位：¥ 千元）為例：

| Food Category / Item | Cost | NRV | Individual Items | Major Groups | Total Inventory |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Frozen**: Spinach | ¥80,000 | ¥120,000 | ¥80,000 | | |
| **Frozen**: Carrots | 100,000 | 110,000 | 100,000 | | |
| **Frozen**: Cut beans | 50,000 | 40,000 | 40,000 | | |
| *Total Frozen* | *230,000* | *270,000* | | *¥230,000* | |
| **Canned**: Peas | 90,000 | 72,000 | 72,000 | | |
| **Canned**: Mixed vegetables | 95,000 | 92,000 | 92,000 | | |
| *Total Canned* | *185,000* | *164,000* | | *164,000* | |
| **Total Inventory** | **¥415,000** | **¥434,000** | **¥384,000** | **¥394,000** | **¥415,000** |

> [!KEY] IAS 2 應用原則
> - **Individual-item basis**（逐項比較）永遠得出**最低**（最保守）的存貨金額（¥384,000），因為個別項目的跌價不會被其他項目的增值抵銷。
> - IAS 2 規定通常應採用 **item-by-item basis**；只有在產品屬同一產品線、用途類似、在同一地區生產及銷售且難以單獨評估時，才可按 **group/category** 合併評估，但**不可**按總存貨（total inventory）或整個營運分部合併。選定方法須貫徹執行（consistency）。

### 3.3 減記的會計處理：COGS Method vs. Loss Method (W6-7 S26–27) ★★★

假設調整前 COGS = €108,000，Sales = €200,000，Ending Inventory (Cost) = €82,000，Ending Inventory (NRV) = €70,000，減記金額 = €12,000：

```text
[Cost-of-Goods-Sold Method — 直接記入 COGS]
Dr. Cost of Goods Sold                                 12,000
    Cr. Inventory (or Allowance to Reduce Inventory)           12,000

[Loss Method — 單獨列示減記損失 (較佳)]
Dr. Loss Due to Decline of Inventory to NRV            12,000
    Cr. Inventory (or Allowance to Reduce Inventory)           12,000
```

**損益表列報比較（W6-7 S27）**：

| Line Item | COGS Method | Loss Method |
| :--- | ---: | ---: |
| Sales revenue | €200,000 | €200,000 |
| Cost of goods sold | (120,000) | (108,000) |
| **Gross profit** | **€80,000** | **€92,000** |
| Loss due to decline of inventory to NRV | — | (12,000) |
| **Profit before other expenses** | **€80,000** | **€80,000** |

- 兩種方法對 **Net Income** 及 **Ending Inventory** 的最終影響**完全相同**，但 **Loss Method** 更具資訊價值，因為它不會扭曲正常的 COGS 與 Gross Profit Margin。

### 3.4 使用備抵帳戶與後續減記轉回 Allowance & Reversal of Write-Down (IAS 2, 課本補充) ★★★

實務上多使用備抵帳戶 `Allowance to Reduce Inventory to NRV`（contra-asset），以保留 `Inventory` 帳戶的原始歷史成本。

- **IFRS (IAS 2) 規定**：若後續期間導致存貨跌價的情況不復存在，或有明確證據顯示 NRV 回升，企業**必須轉回（reverse）**先前的減記，惟**轉回金額不得超過原始減記金額**（即存貨帳面值不可高於原始成本 Original Cost）。
- **轉回分錄**：
```text
Dr. Allowance to Reduce Inventory to NRV                X
    Cr. Recovery of Inventory Loss (or Cost of Goods Sold)      X
```

> [!TRAP] IFRS vs. US GAAP 必考陷阱
> - **IFRS (IAS 2)**：**允許並要求**在 NRV 回升時轉回減記（capped at original cost）。
> - **US GAAP**：**禁止**轉回存貨減記（寫低後的新價值即成為新成本基礎）。

### 3.5 LCNRV 的三大概念缺陷 Conceptual Deficiencies (W6-7 S28) ★★

1. **Asymmetry in timing**：在效用下跌當期即確認資產減少及損失（非在銷售期確認），但存貨增值卻要等到售出時才確認。
2. **Inconsistency**：企業可能第一年以 Cost 計價、第二年以 NRV 計價，導致年度間計價基礎不一致。
3. **Questionable income-statement conservatism**：LCNRV 令資產負債表存貨較保守，但對損益表未必保守——當期減記令今年 Net Income 偏低，但**下一年**售出該批低帳面值存貨時，COGS 變低反而令下一年 Net Income **偏高**。

---

## 4. 其他存貨計價議題 Other Valuation Issues & Purchase Commitments

### 4.1 偏離 LCNRV 直接按 NRV 計價 Valuation at NRV (W6-7 S29) ★★

當滿足以下三個條件時，可合理偏離 LCNRV（即使 NRV 高於成本亦按 NRV / Fair value less costs to sell 計價）：
1. Cost is difficult to determine（成本難以確定）；
2. Items are readily marketable at quoted market prices（有活躍市場報價、易於變現）；
3. Units of product are interchangeable（產品單位可互換）。

IFRS 容許的兩大類別：
- **Agricultural assets**（農業資產：生物資產及收穫時點的農產品，IAS 41，按 Fair value less costs to sell 計量）。
- **Commodities held by broker-traders**（大宗商品經紀商持有的商品，IAS 2，按 Fair value less costs to sell 計量，變動計入損益）。

### 4.2 不可撤銷購貨承諾 Purchase Commitments (Onerous Contracts, 課本補充) ★★★

若企業簽訂**不可撤銷的固定價格購貨合約（non-cancellable purchase commitment）**：
- 若期末合約價格（Contract Price）**低於或等於**市價：不作分錄（僅於附註披露重大承諾）。
- 若期末市價**跌破**合約價格且預期產生虧損：須立即確認未實現損失及負債（IAS 37 Onerous Contract 原則）：

```text
[Year 1 End: Market price drops below contract price]
Dr. Unrealized Holding Gain or Loss—Income               Loss
    Cr. Estimated Liability on Purchase Commitments            Loss

[Year 2: Actual purchase when market price remains at or below Year 1 end]
Dr. Purchases (or Inventory)                        [Market Price]
Dr. Estimated Liability on Purchase Commitments     [Accrued Loss]
Dr. Unrealized Holding Gain or Loss—Income          [Any Further Drop]
    Cr. Cash / Accounts Payable                     [Contract Price]

[Year 2: If market price RECOVERS before delivery (capped at prior loss!)]
Dr. Estimated Liability on Purchase Commitments     [Recovery]
    Cr. Unrealized Holding Gain or Loss—Income          [Recovery]
```

> [!EXAM] Model answer wording (Purchase Commitments)
> `Under IAS 37 and Kieso IFRS, a non-cancellable purchase commitment becomes an onerous contract when the contract price exceeds the current market price. The expected loss must be recognized immediately in profit or loss with a corresponding Estimated Liability on Purchase Commitments. If market prices subsequently recover before delivery, the previously recognized loss may be reversed up to, but not exceeding, the original loss accrued.`

---

## 5. 毛利法 Gross Profit Method of Estimating Inventory (W6-7 S30–35, GP doc) ★★★

### 5.1 三大假設與基本步驟 (W6-7 S30–31)

毛利法用來在沒有實地盤點時估算存貨（如中期報告、火災或失竊保險索償、核數師合理性測試），依賴三個假設：
1. `Beginning Inventory + Net Purchases = Goods Available for Sale (GAS)`；
2. Goods not sold must be on hand；
3. Sales reduced to cost (Estimated COGS) deducted from GAS equals Estimated Ending Inventory。

> [!EG] Cetus SE（W6-7 S31）
> Beginning inventory €60,000，Purchases €200,000，Sales €280,000，Gross profit on selling price = 30%。
> 1. `Goods available for sale = €60,000 + €200,000 = €260,000`
> 2. `Estimated gross profit = €280,000 × 30% = €84,000`
> 3. `Estimated COGS (Sales at cost) = €280,000 − €84,000 = €196,000`（或 `€280,000 × 70%`）
> 4. `Approximate ending inventory (at cost) = €260,000 − €196,000 = €64,000`

### 5.2 Markup on Cost 與 Gross Profit on Selling Price 換算 (W6-7 S32–34, GP doc) ★★★

設 `A = Gross Profit / Sales`（Gross Profit Margin / GP on Selling Price），`B = Gross Profit / Cost`（Percentage Markup on Cost），由 `S = C + P` 推導出兩條必背換算公式：

- `Gross Profit on Selling Price (A) = % Markup on Cost (B) ÷ (1 + % Markup on Cost (B))`
- `% Markup on Cost (B) = Gross Profit on Selling Price (A) ÷ (1 − Gross Profit on Selling Price (A))`

| Gross Profit on Selling Price (`GP / Sales`) | Percentage Markup on Cost (`GP / Cost`) |
| :---: | :---: |
| 20% | 25% |
| 25% | 33⅓% |
| 33⅓% | 50% |
| 40% | 66⅔% |
| 50% | 100% |

> [!TRAP] 毛利法計數五大陷阱
> 1. **看清基數**：題目給「25% markup on cost」切忌直接乘 Sales！必須先換算成 `25% ÷ 1.25 = 20%` on sales（或直接用 `Estimated COGS = Net Sales ÷ (1 + Markup%)`）。
> 2. **Sales Discounts 不扣減**：計算 Net Sales 時只減 `Sales Returns & Allowances`，**不減** `Sales Discounts`（現金折扣不影響實際售出貨量）。
> 3. **Net Purchases** 要加 `Freight-in`，減 `Purchase Returns & Allowances` 及 `Purchase Discounts`。
> 4. **Fire / Casualty Loss（火災損失）**：`Fire Loss = Estimated Ending Inventory − Undamaged Goods (at cost) − Salvage Value of Damaged Goods − Goods in Transit (FOB Shipping Point)`。注意若題目給的是「售價」的完好貨品，要先乘 `(1 − GP%)` 轉回成本！
> 5. **不可用於年度財務報告**：IFRS **不接受**單純用毛利法編製年度財務報表（必須年度實地盤點）。

### 5.3 毛利法的三大缺點 (W6-7 S35)

1. **Estimated value**：只屬估算，無法偵測損毀或失竊（damaged or stolen goods），每年仍須實地盤點。
2. **Generally relies on past percentages**：過往毛利率未必反映本期實際情況，遇重大價格波動須調整。
3. **Varying gross profits require caution**：不同部門／產品毛利率差異大時，須分部門或產品線分別套用毛利法。

---

## 6. 零售價法 Retail Inventory Method (RIM) (W6-7 S36–48, RIM doc) ★★★

### 6.1 核心術語 (W6-7 S36)

| Term | Definition | Key Constraint |
| :--- | :--- | :--- |
| **Markup** | Additional increase above original retail price（原零售價之上加價） | — |
| **Markup cancellations** | Decreases in prices of goods previously marked up（取消部分加價） | Cannot exceed original markup |
| **Markdowns** | Decreases below original retail price（低於原零售價之減價） | — |
| **Markdown cancellations** | Subsequent price increases of goods previously marked down（取消部分減價） | Cannot exceed original markdown |

### 6.2 Conventional Retail (LCNRV) vs. Cost Method (W6-7 S38–45) ★★★

核心差別在於計算 **Cost-to-Retail Ratio** 的分母是否扣除 **Net Markdowns**：

- **Conventional Retail Method（Assumption A / LCNRV 近似法）**：
  - 計算 Ratio **包含 Net Markups，但排除 Net Markdowns**（Net Markdowns 在計算 Ratio **之後**才從 Retail 減去）。
  - 公式：`Cost-to-Retail Ratio = Cost of GAS ÷ (Original Retail of GAS + Net Markups)`
  - 結果：分母較大 → Ratio **較低** → Ending Inventory **較低**（近似 LCNRV，因減價視為存貨價值下跌）。
- **Cost Method（Assumption B）**：
  - 計算 Ratio **同時包含 Net Markups 及 Net Markdowns**。
  - 公式：`Cost-to-Retail Ratio = Cost of GAS ÷ (Original Retail of GAS + Net Markups − Net Markdowns)`
  - 結果：分母較小 → Ratio **較高** → Ending Inventory **較高**（近似平均成本）。

> [!EG] In-Fusion SA（W6-7 S39–41, S45）
> | Line Item | Cost (€) | Retail (€) |
> | :--- | ---: | ---: |
> | Beginning inventory | 500 | 1,000 |
> | Purchases (net) | 20,000 | 35,000 |
> | **Goods available (before markups)** | **20,500** | **36,000** |
> | Add: Net markups (`3,000 − 1,000`) | | 2,000 |
> | **Totals for Conventional Ratio (A)** | **20,500** | **38,000** |
> | Deduct: Net markdowns (`2,500 − 2,000`) | | (500) |
> | **Totals for Cost Ratio (B)** | **20,500** | **37,500** |
> | Deduct: Sales (net) | | (25,000) |
> | **Ending inventory, at retail** | | **12,500** |
>
> - **Conventional (LCNRV) Ratio (A)** = `€20,500 ÷ €38,000 = 53.9%` → `EI = €12,500 × 53.9% = €6,737.50`
> - **Cost Method Ratio (B)** = `€20,500 ÷ €37,500 = 54.7%` → `EI = €12,500 × 54.7% = €6,837.50`

### 6.3 特殊項目處理全表 Special Items in Comprehensive Conventional Retail (CCR) (W6-7 S46–47, RIM doc) ★★★

| Special Item | Cost Column | Retail Column | Before or After Ratio? | Effect on Cost-to-Retail Ratio | Effect on Ending Inventory at Cost |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Freight-in** | **Add** | No effect | **Before** | **Increases** | **Increases** |
| **Purchase returns** | **Deduct** | **Deduct** | **Before** | No significant effect | **Decreases** (in absolute $) |
| **Purchase discounts & allowances** | **Deduct** | No effect | **Before** | **Decreases** | **Decreases** |
| **Transfers-in** | **Add** | **Add** | **Before** | No significant effect | **Increases** (in absolute $) |
| **Abnormal shortages** (fire, flood, unusual theft) | **Deduct** | **Deduct** | **Before** (excluded from ratio to avoid distortion) | No significant effect | **Decreases** (in absolute $) |
| **Normal shortages** (spoilage, breakage, shrinkage) | No effect | **Deduct** | **After** (deducted alongside sales) | No effect (not in ratio) | **Decreases** |
| **Employee discounts** | No effect | **Deduct** | **After** (deducted alongside sales, S47) | No effect (not in ratio) | **Decreases** (reduces EI at retail on S47; note RIM doc treats as sales adjustment, not markdown) |
| **Sales returns** | No effect | Deduct from Gross Sales | **After** | No effect | Increases EI at retail (reduces net sales) |
| **Sales discounts** | **Ignored** | **Ignored** | N/A | No effect | No effect |

> [!EG] Extreme Sport Apparel — CCR 完整示範（W6-7 S47）
> | Line Item | Cost (€) | Retail (€) |
> | :--- | ---: | ---: |
> | Beginning inventory | 1,000 | 1,800 |
> | Purchases | 30,000 | 60,000 |
> | Freight-in | 600 | — |
> | Purchase returns | (1,500) | (3,000) |
> | *Subtotal* | *30,100* | *58,800* |
> | Net markups | | 9,000 |
> | Abnormal shortage | (1,200) | (2,000) |
> | **Totals for Cost-to-Retail Ratio** | **€28,900** | **€65,800** |
> | Deduct: Net markdowns | | (1,400) |
> | Deduct: Net sales (`36,000 − 900`) | | (35,100) |
> | Deduct: Employee discounts | | (800) |
> | Deduct: Normal shortage | | (1,300) |
> | **Ending inventory, at retail** | | **€27,200** |
>
> - `Cost-to-Retail Ratio = €28,900 ÷ €65,800 = 43.9%`
> - `Ending Inventory at LCNRV = 43.9% × €27,200 = €11,940.80`

> [!TRAP] Normal Shortage vs. Abnormal Shortage 最常考對比！
> - **Abnormal shortage**：同時從 Cost 和 Retail **在計算 Ratio 之前**扣除（避免扭曲正常成本率）。
> - **Normal shortage**：視為正常營運損耗，**只在計算 Ratio 之後**從 Retail 扣除（與 Sales、Employee Discounts 一同減去）。

### 6.4 採用零售價法的四大原因 (W6-7 S48)

1. Permit computation of net income without a physical count of inventory；
2. Control measure in determining inventory changes（監控存貨變動及盤虧）；
3. Regulating quantities of merchandise on hand；
4. Insurance information（保險投保及索償依據）。

---

## 7. 列報、披露與財務分析 Presentation, Disclosures & Analysis (W6-7 S49–52, 課本補充) ★★

### 7.1 IAS 2 七項必要披露 (W6-7 S49–50)

1. **Accounting policies** adopted in measuring inventories, including the **cost formula** used (weighted-average, FIFO).
2. **Total carrying amount** of inventories and carrying amount in **classifications** (merchandise, production supplies, raw materials, WIP, finished goods).
3. Carrying amount of inventories carried at **fair value less costs to sell**.
4. Amount of inventories **recognized as an expense** during the period (COGS).
5. Amount of any **write-down** recognized as an expense and any **reversal of write-downs** recognized as a reduction of expense in the period.
6. **Circumstances or events** that led to the reversal of a write-down.
7. Carrying amount of inventories **pledged as security for liabilities**, if any.

> [!KEY] 長週期存貨的分類（W6-7 S52 Pernod Ricard）
> 威士忌、干邑等需陳釀超過一年的存貨（long-cycle maturing inventories），由於屬於正常營業週期（normal operating cycle）的一部分，在資產負債表上**依然分類為 Current Assets**，並於附註披露行業慣例（trade practice）。

### 7.2 存貨分析比率 Inventory Analysis Ratios (課本補充) ★★

- `Inventory Turnover = Cost of Goods Sold ÷ Average Inventory`
  - 其中 `Average Inventory = (Beginning Inventory + Ending Inventory) ÷ 2`
  - 意義：衡量企業期內平均售出存貨的次數。比率越高，通常代表存貨流動性越強、積壓風險越低（但過高亦可能意味庫存不足導致缺貨 lost sales）。
- `Average Days to Sell Inventory = 365 ÷ Inventory Turnover`
  - 意義：平均需要多少天將存貨售出。

---

## 一分鐘總結 One-minute recap

- **Product vs. Period Costs**：運入運費（Freight-in）、關稅及採購處理費入 Inventory；銷售費（Freight-out）、行政費及一般利息屬 Period costs。
- **Purchase Discounts**：IAS 2 要求扣減存貨成本；Net Method 將未享折扣計入 `Purchase Discounts Lost`（融資費用）。
- **Cost Flow**：FIFO 下 Periodic 與 Perpetual 結果**必定相同**；Average Cost 則不同；IFRS **禁止 LIFO**。
- **Inventory Errors**：單獨 Ending Inventory 錯報兩年自動抵銷（counterbalance），但兩年損益表均錯；Purchases 與 EI 同額低估對 NI 及 Working Capital 無影響，但 **Current Ratio 高估**（假設 CR > 1）。
- **LCNRV**：`NRV = Selling price − Costs to complete − Costs to sell`。逐項法（Item-by-item）最保守且為 IAS 2 預設。
- **Write-down & Reversal**：Loss Method 比 COGS Method 更透明；IFRS **允許且要求**在 NRV 回升時轉回減記，上限為原始成本（US GAAP 禁止）。
- **Purchase Commitments**：不可撤銷合約市價跌破合約價時，立即確認 `Unrealized Holding Loss` 及 `Estimated Liability`；市價回升可轉回（以原虧損為上限）。
- **Gross Profit Method**：務必分清 `GP on Sales = Markup ÷ (1 + Markup)` 及 `Markup = GP ÷ (1 − GP)`；不減 Sales Discounts；不可用於年度財報。
- **Retail Inventory Method**：Conventional (LCNRV) 計算 Ratio 時**包 Net Markups、不包 Net Markdowns**；Cost Method 兩者皆包。
- **RIM Special Items**：Freight-in (+Cost)、Purchase discounts (-Cost)、Purchase returns (-Both)、Transfers-in (+Both)、Abnormal shortage (-Both, Before Ratio)、Normal shortage & Employee discounts (-Retail, After Ratio)。
- **Ratios**：`Inventory Turnover = COGS ÷ Average Inventory`；`Average Days to Sell = 365 ÷ Inventory Turnover`。

---

## 自我測試 Quick self-test

Q: Under IFRS, if a company uses FIFO, will Perpetual and Periodic systems produce different ending inventory amounts?
A: No. Under FIFO, ending inventory and COGS are always identical under both perpetual and periodic systems. (In contrast, Moving-Average and Weighted-Average produce different results.)

Q: A company omits a $20,000 FOB shipping point purchase from both Purchases and Ending Inventory at year-end. Assuming the current ratio is 2.0 before the error, what is the effect on Net Income, Working Capital, and Current Ratio?
A: Net Income: No effect; Working Capital: No effect; Current Ratio: Overstated.

Q: An item has Cost $100, Estimated Selling Price $115, Estimated Cost to Complete $10, and Estimated Cost to Sell $15. What is its LCNRV carrying amount and write-down?
A: NRV = $115 − $10 − $15 = $90. LCNRV = $90; Write-down = $100 − $90 = $10.

Q: If a company's inventory NRV recovers in the next year above its original historical cost, how much write-down can be reversed under IAS 2?
A: Reversal is required under IAS 2, but capped at the amount of the original write-down so that the carrying amount never exceeds original historical cost.

Q: Convert a 25% markup on cost to gross profit percentage on selling price.
A: `0.25 ÷ (1 + 0.25) = 20%` gross profit on selling price.

Q: Why does the Conventional Retail Inventory Method approximate LCNRV?
A: Because it includes net markups but excludes net markdowns from the denominator of the cost-to-retail ratio, yielding a lower cost-to-retail ratio and therefore a lower (more conservative) ending inventory valuation.

Q: In the Comprehensive Conventional Retail method, how are Abnormal Shortages treated differently from Normal Shortages?
A: Abnormal shortages are deducted from BOTH the Cost and Retail columns BEFORE computing the cost-to-retail ratio (so they do not distort the ratio), whereas Normal shortages are deducted from the Retail column ONLY AFTER computing the ratio.
