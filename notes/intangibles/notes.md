# Topic 4: Intangible Assets（無形資產 — IAS 38 & IFRS 3）

> [!KEY] 一句總結
> **Intangible assets**（無形資產）係缺乏實體形態、可辨認嘅非貨幣資產；外購嘅以成本入賬，內部研發嘅則須嚴格區分 **Research phase**（研究階段，全數支銷）同 **Development phase**（開發階段，符合全部 6 項條件先可以資本化）。有期限資產要攤銷並於有減值跡象時測試減值，無限期資產同 **Goodwill**（商譽）唔攤銷但須每年進行減值測試，而且 **Goodwill 減值永遠唔可以回撥**。

## 考點地圖 Exam map

| Concept | 重要度 | 常見考法 (how it's tested) | Source |
| :--- | :---: | :--- | :--- |
| Definition & 3 characteristics of intangibles | ★★★ | MC 辨別邊啲項目屬於/唔屬於 intangible asset（non-monetary, lack physical substance, identifiable） | W10 S3, IAS 38 PNG |
| Purchased vs. Internally generated intangibles | ★★★ | 計算外購成本（含 legal/registration fees）；判斷邊啲內部項目唔准資本化（brands, customer lists, goodwill） | W10 S5–6, IAS 38 PNG |
| Research vs. Development & 6 criteria | ★★★ | Section B 案例分析（BrightLife SmartMeal 題型）：逐筆開支判斷 expense 定 capitalize、對 profit 影響、earnings management 討論 | W10 S7–9, IAS 38 case |
| Finite-life amortization & useful life revision | ★★★ | 計算直線法攤銷（shorter of legal life or useful life）、residual value、中途改 useful life 或成功辯護專利訴訟費 | W10 S10, S14–21 |
| Indefinite-life intangibles (e.g. Trademarks, Renewable licenses) | ★★★ | 判斷有冇攤銷（no amortization）＋每年必須做 impairment test | W10 S11–13, S18–19 |
| 5 Categories of identifiable intangibles | ★★ | 配對題 / MC（Market, Customer, Artistic, Contract, Technology-related） | W10 S4, S13–22 |
| Goodwill & Bargain Purchase (IFRS 3) | ★★★ | 計算 Goodwill 或 Gain on Acquisition（包括 unrecorded intangibles 及 Deferred Tax Liability 影響）＋寫收購分錄 | W10 S23–31, Goodwill case |
| Impairment & Reversal of limited-life intangibles | ★★★ | 比較 Carrying Amount 同 Recoverable Amount；寫減值分錄、減值後新攤銷額、回撥分錄（上限不可超原無減值賬面值） | W10 S32–38 |
| Goodwill impairment (CGU) & No reversal rule | ★★★ | 以 CGU 計算減值（先扣 Goodwill）；必考陷阱：Goodwill 減值**永遠不可回撥** | W10 S39–42 |
| Presentation & Disclosure | ★ | Statement of Financial Position（Goodwill 與其他 intangibles 分開列報）；Income Statement 列報位置 | W10 S43–44 |

---

## 1. Characteristics, Valuation & Amortization of Intangibles (W10 S3–12)

### 1.1 Definition & Characteristics（定義與特徵）★★★

根據 **IAS 38 Intangible Assets**，**intangible asset**（無形資產）係指符合以下特徵嘅資產（W10 S3; IAS 38 PNG）：

1. **Identifiable**（可辨認）：可以從企業分離出嚟單獨出售、轉讓、授權或出租（separable），或者源自合約或法定權利（arises from contractual or other legal rights），例如 trademarks、patents。
   - **Unidentifiable**（不可辨認）嘅例子係 **purchased goodwill**（外購商譽），佢只係喺企業合併（business combination）中出現，唔可以單獨拆出嚟賣。
2. **Lack physical existence**（缺乏實體形態）：睇唔到、摸唔到，價值嚟自佢賦予企業嘅法律或經濟權利。
3. **Not monetary assets**（非貨幣性資產）：唔係現金，亦唔係固定或可釐定金額嘅應收現金權利（所以 Cash、Accounts Receivable、Investments 都唔係 intangible assets）。
4. **Probable future economic benefits & Control**（課本補充）：企業對該資源有控制權，且預期帶嚟未來經濟利益。
5. **Classification**：一般於 Statement of Financial Position 列為 **Non-current asset**（非流動資產）。

> [!TRAP] 常見 MC 陷阱：Not everything valuable is an accounting asset!
> 員工專業知識（employee expertise）、良好聲譽（reputation）、內部建立嘅品牌（internally generated brands）或客戶名單（internally generated customer lists），雖然對公司好有經濟價值，但因為欠缺控制權、難以獨立辨認或成本無法可靠計量，**唔可以**確認為無形資產（IAS 38 PNG）。

### 1.2 Six Common Types of Intangibles（六大類別）★★

| Category | Common Examples | Usual Life & Accounting |
| :--- | :--- | :--- |
| 1. **Market-related**（市場相關） | Trademarks, trade names, brand equity, internet domain names | Usually indefinite life → **No amortization**, annual impairment test |
| 2. **Customer-related**（客戶相關） | Customer lists, loyalty programs, order/production backlogs, customer relationships | Finite life → **Amortize** over useful life |
| 3. **Artistic-related**（藝術相關） | Copyrights (music, literary works, designs, art, photos, movies) | Finite life → **Amortize** over useful life (usually shorter than legal life) |
| 4. **Contract-related**（合約相關） | Licensing agreements, franchise rights, broadcasting licenses | Finite life → Amortize; Indefinite/perpetual → **No amortization** |
| 5. **Technology-related**（技術相關） | Patents (product/process), proprietary software, algorithms | Finite life → **Amortize** over shorter of legal life or useful life |
| 6. **Goodwill**（商譽） | Unidentifiable synergies, reputation, employee expertise (acquired only) | Indefinite life → **No amortization**, annual CGU impairment test (never reversed) |

### 1.3 Initial Valuation: Purchased vs. Internally Generated（初始計量）★★★

#### (A) Purchased Intangibles（外購無形資產）(W10 S5)
- 以 **Cost**（成本）入賬。
- 成本包括所有購買價（purchase price）**加上**令該無形資產達到預定用途（ready for its intended use）嘅直接相關開支，例如 **legal fees**（律師費）、**registration fees**（註冊費）及其他 incidental expenses。
- 如果係透過 **business combination**（企業合併）取得，則按收購日嘅 **Fair Value**（公允價值）入賬（即使被收購方原本賬面係 $0，例如內部建立嘅 customer relationships 或 patents）（IFRS 3; Goodwill case）。

#### (B) Internally Generated Intangibles（內部研發無形資產）(W10 S6–9)
IAS 38 將內部項目嚴格分為兩個階段：

1. **Research Phase（研究階段）**：探索、調查、搜尋新知識或評估不同技術方案。因為高度不確定係咪會帶嚟未來經濟利益，**所有研究階段開支必須於產生時即時支銷（Always expense as incurred）**。
2. **Development Phase（開發階段）**：將研究成果應用於具體計劃或設計，以生產新或大幅改良嘅產品/系統。開發成本**只有喺同時滿足全部 6 項嚴格條件（ALL 6 criteria）之後**，先可以從達標日起資本化（capitalize）。

> [!KEY] 必背！IAS 38 開發成本資本化 6 大條件（PIRATE / 6 Criteria）(W10 S8)
> 公司必須證明以下**全部 6 項**條件同時成立，缺一不可：
> 1. **Technical feasibility**（技術可行性）：The project can be completed technically so that it will be available for use or sale.
> 2. **Intention to complete**（完成意圖）：Management intends to complete the intangible asset and use or sell it.
> 3. **Ability to use or sell**（使用或出售能力）：There is a clear plan and ability to use or sell the asset.
> 4. **Probable future economic benefits**（可能帶來未來經濟利益）：The asset will generate probable future economic benefits.
> 5. **Adequate resources available**（足夠資源）：Adequate technical, financial, and other resources exist to complete development and use/sell the asset.
> 6. **Reliable measurement**（可靠計量）：Expenditures attributable to the intangible asset during development can be measured reliably.

**點樣證明第 4 項「Probable future economic benefits」？**(W10 S9)
- **Existence of a market**：無形資產本身或其產出存在市場。
- **Market demand**：其產出（如軟件、產品）有明確市場需求。
- **Feasibility studies**：可行性研究顯示正 NPV 或正 ROI。
- **Binding orders or contracts**：有具約束力嘅訂單或合約支持未來現金流入。
- **Internal usefulness**：若屬內部使用，必須能提升效率或減低成本。

> [!TRAP] 內部研發 3 大必考陷阱
> 1. **唔可以追溯資本化（No retroactive capitalization）**：喺 6 項條件達標**之前**已經支銷咗嘅研究費或早期開發費，就算之後項目成功並達標，都**永遠唔可以**轉回資產（課本補充；IAS 38.71）。
> 2. **明確禁止資本化嘅內部項目**：Internally generated **goodwill**、**brands**（品牌）、**mastheads**（報頭）、**publishing titles**、**customer lists**（客戶名單）一律唔准資本化，因為其成本無法與整體業務發展成本區分（IAS 38 PNG）。
> 3. **達標後/完工後非開發成本**：培訓員工費（training costs）、廣告宣傳費（advertising & promotional costs）、開業費（start-up costs）及一般行政費一律 **expense as incurred**。

### 1.4 Amortization of Intangibles（攤銷）★★★ (W10 S10–12)

#### (A) Limited-Life (Finite-Life) Intangibles（有限使用年期無形資產）
- **Amortization**：喺資產嘅 **useful life**（可使用年期）內有系統地攤銷入賬（systematic charge to expense），攤銷由資產 **available for use**（達到可使用狀態）當日開始。
- **Pattern**：應反映企業消耗該資產經濟利益嘅模式；若無法可靠釐定，則採用 **straight-line method**（直線法）。
- **Amortizable base**：`Cost − Residual value`。
  - （課本補充）IAS 38 規定無形資產嘅 **residual value**（殘值）一般假設為 **zero**，除非：(1) 有第三方承諾於年期屆滿時購買該資產；或 (2) 該資產存在活躍市場（active market）且預期於年期屆滿時仍存在。
- **Credit account**：IAS 38 要求貸記獨立嘅備抵賬戶 **Accumulated Amortization**（累計攤銷），以提升可比性同透明度（W10 S10）。
- **Impairment**：每年評估有冇減值跡象（impairment indicators），若有跡象則做減值測試（W10 S10, S17）。

#### (B) Indefinite-Life Intangibles（無限期無形資產）
- **定義**：預期帶嚟淨現金流入嘅期間**沒有可預見嘅上限（no foreseeable limit）**（注意：**indefinite ≠ infinite**，只係暫時睇唔到終點）。
- **No amortization**：唔可以攤銷。
- **Annual impairment test**：無論有冇減值跡象，都**必須最少每年進行一次減值測試**（test for impairment at least annually），並每年覆核其年期係咪仍屬 indefinite（W10 S11）。

#### Summary of Accounting Treatment (W10 S12)

| Type of Intangible | Purchased | Internally Created | Amortization | Impairment Test |
| :--- | :--- | :--- | :--- | :--- |
| **Limited-life intangibles** | Capitalize | Expense* | Over useful life | When indicators exist: compare recoverable amount to carrying value |
| **Indefinite-life intangibles** | Capitalize | Expense* | Do not amortize | At least annually: compare recoverable amount to carrying value |

*\*Except for certain limited development costs that meet all 6 IAS 38 recognition criteria.*

---

## 2. Accounting Issues on Specific Types of Intangibles (W10 S13–22)

### 2.1 Market-Related — Trademarks & Trade Names（商標）(W10 S13)
- 喺普通法下，只要原使用者持續使用，商標使用權就專屬原使用者，而且可以低成本無限期續期。
- 外購商標成本予以資本化，通常視為 **indefinite life** → **No amortization**，每年做減值測試。
- 內部建立商標嘅品牌推廣/廣告費一律支銷（但直接嘅註冊費及成功維護商標嘅法律費用可資本化 — 課本補充）。

```text
Dr. Trademarks                    XXX
    Cr. Cash                          XXX
```

### 2.2 Customer-Related — Customer Lists（客戶名單）(W10 S14–15)
- 外購客戶名單：資本化購買成本，並於估計可使用年期內攤銷（內部建立嘅 customer list 唔准資本化）。

> [!EG] Worked Example: Green Market AG (W10 S14–15)
> Green Market AG acquires a newspaper's customer list for €6,000,000 on 1 Jan 2025, expecting to benefit evenly over 3 years.
>
> **Case A: Without residual value**
> `Annual amortization = €6,000,000 ÷ 3 = €2,000,000`
>
> ```text
> Jan 1, 2025:
> Dr. Customer List                                6,000,000
>     Cr. Cash                                                   6,000,000
>
> Dec 31, 2025, 2026, 2027:
> Dr. Amortization Expense (Customer List)         2,000,000
>     Cr. Accumulated Customer List Amortization                 2,000,000
> ```
>
> **Case B: With residual value of €60,000** (e.g., third-party commitment to buy the list after 3 years)
> `Amortization base = €6,000,000 − €60,000 = €5,940,000`
> `Annual amortization = €5,940,000 ÷ 3 = €1,980,000`

### 2.3 Artistic-Related — Copyrights（版權）(W10 S16–17)
- **Legal life**：一般為創作者終身加 70 年（US, UK, Australia）；**香港為創作者終身加 50 年**（W10 S16）。
- **Capitalize**：外購成本以及成功維護版權嘅法律費用（costs of acquiring and defending）。
- **Amortization**：由於經濟價值通常遠短於法定年期，應按**可使用年期（useful life）**攤銷（若短於 legal life）。

> [!EG] Worked Example: XYZ Co. (W10 S17)
> XYZ Co. purchases a copyright for $500,000 with a remaining legal life of 40 years, but estimated useful life is 25 years.
> - Initial entry: `Dr. Copyrights 500,000 / Cr. Cash 500,000`
> - Amortize over **25 years** (shorter of 40 and 25): `$500,000 ÷ 25 = $20,000/year`.
> - Subject to impairment test whenever impairment indicators exist.

### 2.4 Contract-Related — Franchises & Licenses（特許經營權與牌照）(W10 S18–19)
- **Limited life**（有固定期限且不可低成本續期）：按合約期限或估計年期（取較短者）攤銷為 operating expense。
- **Indefinite life**（可以極低成本無限期續期，並預期持續帶來現金流）：按成本列賬，**不攤銷**，每年測試減值。
- （課本補充）持續性嘅定期特許權費（periodic/annual franchise fees，例如按營業額抽成）應於發生時直接 **expense**。

> [!EG] Worked Example: Wise Limited (W10 S18–19)
> Wise Limited acquires an 8-year broadcasting license from the FCC for $400,000. It can be renewed indefinitely at a minimum cost, has been renewed 3 times, and is expected to continue generating cash flows.
> - Entry: `Dr. Licenses 400,000 / Cr. Cash 400,000`
> - **Treatment**: Indefinite life → **Do NOT amortize** (do NOT divide by 8 years!). Test for impairment **annually**.

### 2.5 Technology-Related — Patents（專利）(W10 S20–21)
- **Legal life**：一般為 **20 年**專有使用權。
- **Capitalize**：外購專利成本、申請註冊費及**成功辯護（successful legal defense）**專利權嘅訴訟費。
- **Expense**：所有研究費、達標前嘅開發費，以及**敗訴（unsuccessful legal defense）**嘅訴訟費（敗訴時除咗即時支銷訴訟費，原本專利賬面值若已無價值亦須撇銷！— 課本補充）。
- **Amortization**：按 **legal life 或 useful life 兩者較短者（whichever is shorter）** 攤銷。
- **Change in useful life（課本補充）**：屬於會計估計變更（change in accounting estimate），採 **prospective**（未來適用法），將剩餘賬面值除以新嘅剩餘可使用年期，唔追溯調整往年。

> [!EG] Worked Example: Hope Co. (W10 S21)
> Hope Co. incurs $180,000 in legal costs on 1 Jan 2025 to successfully secure a patent (useful life = 10 years, legal life = 20 years, straight-line).
>
> ```text
> Jan 1, 2025:
> Dr. Patents                           180,000
>     Cr. Cash                                     180,000
>
> Dec 31, 2025:
> Dr. Patent Amortization Expense        18,000
>     Cr. Accumulated Patent Amortization           18,000
> (* $180,000 ÷ 10 years = $18,000)
> ```

---

## 3. Goodwill & Bargain Purchase（商譽與廉價購買 — IFRS 3）★★★ (W10 S23–31)

### 3.1 Conceptual Core（核心概念）
- **Goodwill**（商譽）代表企業合併中取得、但未能個別辨認及單獨確認嘅其他資產所產生嘅未來經濟利益（W10 S23）。
- **Only recorded when an entire business is purchased**（只可於收購業務時確認）。
- **Internally created goodwill MUST NEVER be capitalized**（內部產生嘅商譽絕不可資本化）。
- **Formula**：
  - `Goodwill = Consideration transferred (Purchase price) − Fair value of identifiable net assets acquired`
  - 其中 `Fair value of identifiable net assets = Fair value of identifiable assets − Fair value of liabilities assumed (including any deferred tax liabilities arising from FV adjustments)`。
- **Subsequent accounting**：Goodwill 屬於 **indefinite life**，**唔攤銷（do not amortize）**，但必須**最少每年**連同其所屬嘅 **Cash-Generating Unit (CGU)** 測試減值。

> [!TRAP] 計算 Goodwill 必考 3 大伏位
> 1. **用 Fair Value 唔係 Book Value**：永遠用被收購方資產負債嘅 **Fair Value**，千祈唔好用原賬面值（carrying amount）相減！
> 2. **原本未入賬嘅可辨認無形資產要計入 FV**：例如被收購方內部建立嘅 patents、customer relationships、brand names，雖然佢原本賬面係 $0，但收購時若可辨認，**必須按 Fair Value 單獨確認**，從而減少 Goodwill。
> 3. **Deferred Tax Liability (DTL)**：若無形資產嘅 FV 上調引致未來攤銷唔可扣稅（tax base = 0），會產生 `DTL = Temporary difference × Tax rate`，呢個 DTL 會減少 identifiable net assets，從而**增加 Goodwill**（見下方 Hardbot Group 案例！）。

### 3.2 Worked Example: Recording Goodwill — Buyer Inc. & Tractorling SA (W10 S24–28)

Buyer Inc. 收購 Tractorling SA，成交價（Purchase price）= **$400,000**。

1. **Tractorling SA 原賬面值（Book Value）**：PPE (net) $153,000 + Inventory $42,000 + AR $35,000 + Cash $25,000 = Total Assets $255,000；Current Liabilities $55,000 → Book Net Assets = `$255,000 − $55,000 = $200,000`（Share capital $100,000 + Retained earnings $100,000）。
2. **收購日 Fair Values 評估**：

| Item | Book Value ($) | Fair Value ($) | Note |
| :--- | ---: | ---: | :--- |
| Property, plant, and equipment (net) | 153,000 | 205,000 | Revalued up by $52,000 |
| Patents | 0 | 18,000 | Previously unrecorded! |
| Inventory | 42,000 | 122,000 | Revalued up by $80,000 |
| Accounts receivable | 35,000 | 35,000 | Same |
| Cash | 25,000 | 25,000 | Same |
| Less: Liabilities | (55,000) | (55,000) | Same |
| **Identifiable Net Assets** | **200,000** | **350,000** | Use **Fair Value**! |

3. **計算 Goodwill**：
   `Goodwill = Purchase price $400,000 − Fair value of identifiable net assets $350,000 = $50,000`
4. **收購分錄（Buyer Inc.'s books）**：

```text
Dr. Property, Plant, and Equipment      205,000
Dr. Patents                              18,000
Dr. Inventory                           122,000
Dr. Accounts Receivable                  35,000
Dr. Cash                                 25,000
Dr. Goodwill                             50,000
    Cr. Liabilities                               55,000
    Cr. Cash                                     400,000
```
*(Check: Total Debits = $455,000 = Total Credits = $455,000.)*

### 3.3 Bargain Purchase（廉價購買 / 負商譽）★★★ (W10 S29–31)

- 當 `Purchase price < Fair value of identifiable net assets acquired` 時（例如賣家出現流動資金困難被迫平賣），差額稱為 **Bargain purchase**（以前俗稱 negative goodwill）。
- **會計處理**：IFRS 3 規定唔可以記錄負商譽，而係由買方於收購當日直接喺 Income Statement 確認為 **Gain on Acquisition**（列報於 **Other revenues and gains**，屬於 continuing operations 嘅一部分）。

> [!EG] Worked Example: Meltone Inc. & Crème Crust (W10 S30–31)
> Crème Crust has liquidity problems. Its tangible & intangible assets have FV = $900,000 and liabilities = $100,000. Meltone Inc. buys the business for $500,000.
>
> - `FV of identifiable net assets = $900,000 − $100,000 = $800,000`
> - `Gain on Acquisition = $800,000 − $500,000 = $300,000`
>
> ```text
> Dr. Assets (at Fair Value)              900,000
>     Cr. Liabilities                              100,000
>     Cr. Cash                                     500,000
>     Cr. Gain on Acquisition                      300,000
> ```
> *Presentation*: Assets and liabilities reported on B/S at fair values; Gain on Acquisition ($300,000) reported in "Other revenues and gains" on the Income Statement (part of continuing operations).

---

## 4. Impairment & Reversal of Intangible Assets（減值與回撥 — IAS 36）★★★ (W10 S32–42)

### 4.1 Core Impairment Principle（核心原則）
當企業無法透過使用或出售收回資產嘅賬面值（**Carrying Amount > Recoverable Amount**）時，資產即發生減值（impaired）：

- `Recoverable Amount = Higher of (Fair value less costs to sell, Value-in-use)`
  - **Fair value less costs to sell (FVLCTS)**：出售資產所得減去處置成本。
  - **Value-in-use (VIU)**：預期從持續使用及最終處置該資產所產生未來現金流嘅**現值（Present Value）**。
- `Impairment Loss = Carrying Amount − Recoverable Amount`（只當 Carrying Amount > Recoverable Amount 時確認）。

### 4.2 Impairment & Reversal of Limited-Life Intangibles (W10 S33–38)
- 程序與 PPE 減值完全相同（有減值跡象時測試）。
- 減值後，新賬面值（即 recoverable amount）應於剩餘可使用年期或法定年期（取較短者）內繼續攤銷。
- **Reversal of Impairment Loss（減值回撥）**：若日後市況改善令 recoverable amount 回升，**允許回撥（permitted）**。
  - 回撥計入 Income Statement 嘅 **Other Income and Expense**（Credit: `Recovery of Impairment Loss`）。
  - **回撥上限（Ceiling — 課本補充 / IAS 36.117）**：回撥後嘅新賬面值**不可超過「假設當初從未發生減值、按原計劃攤銷至當日應有嘅賬面值」**。

> [!EG] Worked Example: Lerch SE (W10 S34–38)
> **2024 年底（減值）**：Lerch SE holds a shale-oil patent with carrying value €5,000,000 (remaining useful life = 5 years). Non-shale discoveries trigger impairment. No active market exists; Value-in-use = €2,000,000.
> - `Impairment Loss = €5,000,000 − €2,000,000 = €3,000,000`
>
> ```text
> Dec 31, 2024:
> Dr. Loss on Impairment                  3,000,000
>     Cr. Patents (or Accum. Impairment)           3,000,000
> ```
>
> **2025 年（減值後攤銷）**：New carrying amount = €2,000,000 over 5 remaining years → `Amortization = €2,000,000 ÷ 5 = €400,000/yr`.
> End of 2025 carrying amount = `€2,000,000 − €400,000 = €1,600,000`.
>
> **2026 年初（減值回撥）**：Market improves; recoverable amount remeasured to €1,750,000.
> - Check ceiling: Carrying amount without prior impairment at end of 2025 would have been `€5,000,000 × (4/5) = €4,000,000`. Since `€1,750,000 ≤ €4,000,000`, full reversal up to €1,750,000 is allowed!
> - `Reversal = €1,750,000 − €1,600,000 = €150,000`
>
> ```text
> Early 2026:
> Dr. Patents                               150,000
>     Cr. Recovery of Impairment Loss                150,000
> ```
>
> **2026 年攤銷**：New carrying amount = `€1,600,000 + €150,000 = €1,750,000`（留意 Slide 38 原文寫 `$1.6M − 150,000` 係筆誤，正確係加！）。Remaining life = 4 years → `2026 Amortization = €1,750,000 ÷ 4 = €437,500`.

### 4.3 Impairment of Indefinite-Life Intangibles & Goodwill (W10 S39–42)
- **Indefinite-life intangibles (other than goodwill)**（例如 trademarks、renewable licenses）：最少每年測試一次減值；日後若 recoverable amount 回升，**可以回撥**（上限為原歷史成本）。
- **Goodwill（商譽）**：
  1. 必須**最少每年**測試減值（有跡象時更要即時測試）。
  2. 由於商譽唔會獨立產生現金流，測試必須喺商譽所分配嘅 **Cash-Generating Unit (CGU)**（現金產生單位：能獨立產生現金流入嘅最小可辨認資產組別）層面進行。
  3. Recoverable amount 通常以 **Value-in-use** 估計。
  4. 若 CGU 發生減值，減值損失**先全數扣減 Goodwill**；若損失超過 Goodwill 賬面值，餘額再按比例（pro rata）分配至 CGU 內其他非流動資產（課本補充）。
  5. **Goodwill impairment loss reversals are NEVER permitted!**（因為商譽回升本質上等同確認內部產生嘅商譽，IAS 36 嚴格禁止！）

> [!EG] Worked Example: Kohlbuy AG — Pritt Products CGU (W10 S40–42)
> Kohlbuy AG acquired Pritt Products 4 years ago. Current carrying amount of Pritt Division (CGU) net assets:
> - PPE (net) €800,000 + Goodwill €900,000 + Inventory €700,000 + Receivables €300,000 + Cash €200,000 − Accounts & notes payable €500,000 = **€2,400,000**.
>
> **Scenario A**: Recoverable amount (VIU) = **€2,800,000**.
> - Since €2,800,000 > €2,400,000 → **No impairment**.
>
> **Scenario B**: Recoverable amount (VIU) = **€1,900,000**.
> - `Impairment Loss = €2,400,000 − €1,900,000 = €500,000` (since €500,000 ≤ Goodwill €900,000, entire loss reduces Goodwill).
>
> ```text
> Dr. Loss on Impairment                    500,000
>     Cr. Goodwill                                   500,000
> ```
> - Post-impairment carrying amount of Goodwill = `€900,000 − €500,000 = €400,000`.
> - Even if Pritt Division's recoverable amount rises back to €2,800,000 next year, **the €500,000 goodwill impairment CANNOT be reversed**.

---

## 5. Presentation & Disclosure（財務報表列報與披露）★ (W10 S43–44)

- **Statement of Financial Position（資產負債表）**：
  - 須將 **Goodwill** 同 **all other intangible assets** 分開獨立列報（例如 Nestlé 報表將 `Goodwill` 同 `Intangible assets` 分兩行顯示）（W10 S43–44）。
  - 列報方式與 PPE 類似（扣減累計攤銷及累計減值後列示淨額）。
- **Income Statement（損益表）**：
  - 分開列報 **Amortization expense**，以及 **Impairment losses & reversals**（通常喺 operating section；減值回撥亦可見於 Other Income and Expense）。
- **Notes to Financial Statements（附註）**：須披露每類無形資產嘅攤銷費用、攤銷方法、可使用年期及賬面值變動表。

---

## 6. Class Minicase 1 Full Analysis: BrightLife Technologies Ltd. — SmartMeal App ★★★ (IAS 38 case)

### Case Facts（案情摘要）
BrightLife Technologies Ltd. 喺 2026 年開發 AI 應用程式 **SmartMeal**，共花費 $1,100,000：
- **Stage 1 (Jan–Mar)**：$300,000 探索不同技術方案及做實驗；管理層唔確定項目會唔會成功，亦未決定係咪推出。
- **Stage 2 (Apr–Sep)**：4 月 1 日技術團隊證實技術可行；管理層正式批准完成並撥款；市場研究顯示有足夠潛在需求。4–9 月花費 $600,000 喺程式員及直接相關開發活動。9 月 30 日完工並可供客戶使用。
- **Stage 3 (Oct)**：花費 $200,000 喺社交媒體賣廣告宣傳 SmartMeal。

管理層主張：「我哋使咗 $1.1M，SmartMeal 將來會賺好多錢，唔係應該將全部 $1.1M 資本化做資產咩？」

### Full Model Answers to All 5 Discussion Questions

#### Question 1: What is an intangible asset? Is "SmartMeal" an asset? Why and why not?
> [!EXAM] Model answer (Q1)
> Under **IAS 38**, an intangible asset is an **identifiable, non-monetary asset without physical substance** that is controlled by the entity and expected to generate **probable future economic benefits**, with a cost that can be **measured reliably**.
> - **SmartMeal as a completed/developing app (from 1 April onwards) IS an intangible asset**: It is identifiable (separable software protected by legal rights), lacks physical substance, is non-monetary, is controlled by BrightLife, has probable future economic benefits (supported by the market study), and its development costs ($600,000) can be reliably measured.
> - **However, an early "idea" alone (Stage 1) is NOT an accounting asset**: Before 1 April, technical feasibility was unproven and management had not decided to launch the app, so future economic benefits were not yet probable. Not everything that is potentially valuable qualifies as an accounting asset.

#### Question 2: Research versus development — How should BrightLife account for each amount?

| Stage | Period | Amount ($) | IAS 38 Classification | Accounting Treatment | Reason |
| :--- | :--- | ---: | :--- | :--- | :--- |
| Stage 1: Exploring the idea | Jan–Mar | 300,000 | **Research phase** | **Expense** ($300,000) as incurred | High uncertainty; technical feasibility & intention to launch not yet established. Cannot be retroactively capitalized later! |
| Stage 2: Developing SmartMeal | Apr–Sep | 600,000 | **Development phase** (all 6 criteria met on 1 Apr) | **Capitalize** ($600,000) as Intangible Asset | All 6 IAS 38 criteria met on 1 Apr (technical feasibility proven, formal approval/intention, ability to launch, market study showing demand, funding allocated, reliable cost tracking). Amortization begins on 1 Oct when ready for use. |
| Stage 3: Advertising | Oct | 200,000 | **Advertising / Selling expense** | **Expense** ($200,000) as incurred | IAS 38 explicitly prohibits capitalizing advertising/promotional costs; also incurred after the asset was ready for use (30 Sep). |
| **Total** | | **1,100,000** | | **Capitalize $600,000; Expense $500,000** | Management's $1.1M claim is **incorrect**. |

#### Question 3: The big conceptual question — Expense through P/L or Capitalize on B/S?
> [!EXAM] Model answer (Q3)
> This reflects the fundamental tension between **Relevance** and **Faithful Representation (Prudence)** in the Conceptual Framework:
> - **Capitalizing on the B/S** improves relevance when future benefits are probable by recognizing the economic resource and matching its cost (via amortization) against future revenues.
> - **Expensing through P/L** protects faithful representation and prudence when future economic benefits are highly uncertain, preventing companies from overstating assets and profits on speculative ideas.
> - IAS 38 balances these two qualities by mandating immediate expensing for all research costs and permitting capitalization of development costs **only** once all 6 objective criteria are demonstrated.

#### Question 4: Profit effect — Which treatment produces a higher profit in 2026?
> [!EXAM] Model answer (Q4)
> **Capitalizing** the $600,000 development cost produces a **higher profit in 2026** than expensing the entire $1,100,000 immediately (assuming SmartMeal's useful life exceeds 3 months).
> - If all $1,100,000 were expensed: 2026 profit decreases by **$1,100,000**.
> - Under IAS 38 (capitalizing $600,000): 2026 profit decreases by **$500,000** ($300,000 research + $200,000 advertising) **plus 3 months of amortization** (Oct–Dec 2026). Thus, 2026 profit is higher by `($600,000 − 3 months' amortization)`.
> - **Timing difference only**: Over SmartMeal's entire useful life, total cumulative profit is identical—capitalizing simply defers expenses to future periods via amortization.

#### Question 5: Managerial dilemma — Potential investor's response to Director's statement
Director's statement: *"If we classify more spending as development rather than research, we can report a higher profit this year."*

> [!EXAM] Model answer (Q5 — Investor Perspective)
> As a potential investor, I would treat this statement as a **major red flag for earnings management and weak corporate governance**, and respond with four key points:
> 1. **No real economic value or cash flow created**: Reclassifying research as development is purely a bookkeeping change—total cash outflow ($1.1M) is identical, so intrinsic value and free cash flow do not increase.
> 2. **Violation of IAS 38**: Capitalization is not a management election; it requires objective evidence that all 6 IAS 38 criteria are met. Aggressive classification breaches IFRS and misleads financial statement users.
> 3. **Future earnings drag and impairment risk**: Artificially inflating 2026 profit borrows from future earnings—higher capitalized costs lead to higher future amortization expenses and a heightened risk of sudden impairment write-downs if SmartMeal underperforms.
> 4. **Investment impact (loss of trust)**: Such an attitude signals low earnings quality and questionable management integrity. I would adjust reported profit by expensing aggressive capitalizations, rely more heavily on operating/free cash flows, demand transparent R&D disclosures, and either require a higher risk premium (lower valuation) or decline to invest.

---

## 7. Class Minicase 2 Full Analysis: Hardbot Group & Perplex Analytics Ltd. ★★★ (Goodwill case)

### Case Facts（案情摘要）
- **2025 年 1 月 1 日**：Hardbot Group 以 **HK$72M** 現金收購 Perplex Analytics Ltd. 100% 股權（無 NCI、無或然代價）。
- **Perplex 收購前資產負債表與公允價值差異（HK$ in millions）**：

| Asset / Item | Carrying Amount (HK$M) | Fair Value (HK$M) | FV Adjustment (HK$M) |
| :--- | ---: | ---: | ---: |
| Land | 20 | 24 | +4 |
| Customer relationships (not previously recognized) | 0 | 12 | +12 |
| Other identifiable net assets | 30 | 30 | 0 |
| **Pre-tax Identifiable Net Assets** | **50** | **66** | **+16** |

- Customer relationships 估計可使用年期 = 6 年，無殘值，直線法攤銷。
- **稅務資料**：Customer relationships 嘅 **tax base = nil**（香港稅例下，未來 6 年攤銷不可扣稅）；香港利得稅率 = **16.5%**；假設 Land 重估唔產生遞延稅項負債（no DTL on land）。
- Deal team 主張：超出 book net assets 嘅金額（$72M − $50M = $22M）就係 Goodwill。
- 一位董事認為：賣家有出售壓力，所以可能係 Bargain Purchase。

### Full Worked Solution

#### Question 1: Acquisition-date fair value of Perplex's identifiable net assets (including deferred tax effect)
1. **Pre-tax fair value of identifiable net assets** = `HK$24M (Land) + HK$12M (Customer relationships) + HK$30M (Other) = HK$66.00M`.
2. **Deferred Tax Liability (DTL)** on Customer relationships:
   - Carrying amount at acquisition (FV) = `HK$12.00M`
   - Tax base = `HK$0` (subsequent amortization is non-deductible in HK)
   - Taxable temporary difference = `HK$12.00M − HK$0 = HK$12.00M`
   - `DTL = HK$12.00M × 16.5% = HK$1.98M`
   - (Land revaluation: no DTL per case assumption.)
3. **Acquisition-date FV of identifiable net assets (after deferred tax)**:
   `HK$66.00M − HK$1.98M = HK$64.02M`

#### Question 2: Calculate and explain the goodwill or bargain purchase gain
- `Goodwill = Consideration transferred − FV of identifiable net assets acquired`
- `Goodwill = HK$72.00M − HK$64.02M = HK$7.98M`

> [!EXAM] Model answer (Q2 explanations)
> 1. **Why Customer Relationships (HK$12M) is recognized**: Although Perplex's customer relationships were internally generated and therefore prohibited from recognition under **IAS 38** on Perplex's standalone books (carrying amount = $0), **IFRS 3** requires the acquirer in a business combination to recognize all identifiable intangible assets separately from goodwill at acquisition-date fair value.
> 2. **Why the deal team is wrong**: Goodwill is NOT the excess over Perplex's *book* net assets (`$72M − $50M = $22M`). Under IFRS 3, identifiable assets and liabilities must first be remeasured to fair value (including newly recognized intangibles and related deferred tax liabilities) before computing goodwill.
> 3. **Why the director is wrong**: A bargain purchase arises only when consideration transferred is *less than* the acquisition-date fair value of identifiable net assets. Even if the sellers felt pressure to sell, Hardbot still paid HK$72.00M, which exceeds HK$64.02M by **HK$7.98M**—therefore it results in **Goodwill**, not a bargain purchase gain.

#### Question 3: Key consolidation entry at acquisition date (1 January 2025)

```text
(HK$ in millions)
Dr. Identifiable Net Assets Acquired*       66.00
Dr. Goodwill                                 7.98
    Cr. Deferred Tax Liability                        1.98
    Cr. Cash / Consideration Transferred             72.00

*Breakdown of Identifiable Net Assets Acquired:
  Land: HK$24.00M | Customer Relationships: HK$12.00M | Other Identifiable Net Assets: HK$30.00M
```
*(Check: Total Debits = 66.00 + 7.98 = 73.98M; Total Credits = 1.98 + 72.00 = 73.98M.)*
*(Extra note for subsequent years: Customer relationships are amortized at `HK$12M ÷ 6 = HK$2.00M/year`, and the DTL unwinds by `HK$2.00M × 16.5% = HK$0.33M/year`.)*

---

## 一分鐘總結 One-minute recap

- **Intangible asset 3 大特徵**：Identifiable、lack physical substance、non-monetary（一般為 non-current asset）。
- **外購無形資產**：按 cost（purchase price + legal/registration fees 等使資產達可使用狀態嘅直接成本）入賬；企業合併中按 **fair value** 入賬（連原本 $0 嘅內部無形資產都要單獨確認）。
- **內部研發（IAS 38）**：**Research phase** 一律即時支銷；**Development phase** 必須同時符合全部 **6 項條件**（Technical feasibility, Intention, Ability, Probable economic benefits, Adequate resources, Reliable measurement）先可以從達標日起資本化，以前支銷咗嘅唔可以追溯轉回。
- **永遠唔准內部資本化**：Internally generated goodwill、brands、customer lists、advertising costs、training costs。
- **Finite-life intangibles**：由 available for use 起按 **shorter of legal life or useful life** 攤銷，貸記 **Accumulated Amortization**，residual value 一般為 $0；有減值跡象時測試減值。
- **Indefinite-life intangibles**（如 trademarks、低成本無限續期 licenses）：**唔攤銷**，最少**每年**測試減值。
- **Goodwill（IFRS 3）**：`Purchase price − FV of identifiable net assets acquired`（留意要扣相關 DTL）；唔攤銷，最少每年按 **CGU** 測試減值。
- **Bargain Purchase**：當 `Purchase price < FV of identifiable net assets`，差額即時確認為 **Gain on Acquisition**（Other revenues and gains，屬 continuing operations）。
- **Impairment（IAS 36）**：`Loss = Carrying amount − Recoverable amount`，其中 `Recoverable amount = max(FVLCTS, VIU)`。
- **Reversal（回撥）**：有限期及一般無限期無形資產**可以回撥**（上限不可超過原無減值賬面值）；**Goodwill 減值永遠唔可以回撥！**
- **報表列報**：B/S 上 Goodwill 同其他 Intangible assets 必須分開列示。

---

## 自我測試 Quick self-test

Q: A company spent $200,000 on research in Q1 and $500,000 on development in Q2–Q3 after all 6 IAS 38 criteria were met on April 1. On October 1, it spent $80,000 on launch advertising. How much is capitalized?
A: **$500,000** only. Q1 research ($200,000) and Q4 advertising ($80,000) must be expensed as incurred; prior research costs cannot be retroactively capitalized.

Q: Wise Co. buys an 8-year broadcasting license for $400,000 that can be renewed indefinitely at minimal cost. What is the annual amortization expense?
A: **$0**. Because it can be renewed indefinitely at minimal cost and is expected to generate cash flows indefinitely, it has an indefinite useful life and is not amortized (tested for impairment annually instead).

Q: A patent has a remaining legal life of 15 years and an estimated useful life of 10 years. Over how many years is it amortized?
A: **10 years** (the shorter of legal life or useful life).

Q: Company A pays $900,000 for Company B. Company B's book net assets are $600,000, fair value of recorded net assets is $750,000, and Company B has an unrecorded internally developed patent with a fair value of $100,000 (ignore tax). Calculate Goodwill.
A: **$50,000** (`$900,000 − ($750,000 + $100,000) = $50,000`). Unrecorded identifiable intangibles are recognized at FV in a business combination.

Q: If Company A paid $800,000 instead of $900,000 in the previous question, what is recorded?
A: A **Gain on Acquisition (Bargain Purchase Gain) of $50,000** (`$850,000 − $800,000`), reported in Other revenues and gains (continuing operations) on the income statement.

Q: Lerch SE impaired a patent from €5M to €2M (5 years remaining). After 1 year of amortization (€400k), carrying amount is €1.6M. Recoverable amount rises to €1.75M. Can Lerch reverse the impairment, and by how much?
A: **Yes, by €150,000** (`Dr. Patents 150,000 / Cr. Recovery of Impairment Loss 150,000`), because €1.75M is below the €4.0M ceiling (carrying amount without impairment). New annual amortization = `€1.75M ÷ 4 = €437,500`.

Q: Kohlbuy AG recorded a €500,000 goodwill impairment on Pritt Division in 2025. In 2026, Pritt Division's recoverable amount increases by €800,000. How much impairment loss can Kohlbuy reverse?
A: **$0**. Goodwill impairment losses can **NEVER** be reversed under IAS 36.
