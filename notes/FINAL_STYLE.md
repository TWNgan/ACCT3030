# ACCT3030 Final Exam Notes — Shared Brief & Output Spec

Every Final Exam topic folder under `C:\Code\UST\ACCT3030\notes\<topic-id>\` must contain exactly these 5 files:
`notes.md`, `flashcards.json`, `mcq.json`, `short.json`, `cheatsheet.md` (all UTF-8).
A build script (`tools/build_site.py`) turns them into the interactive study website and `tools/build_cheatsheet.py` builds the 2-sided A4 cheat sheet, so **follow the formats exactly**.

## 1. Final Exam facts (aim every output at these)

- Course: HKUST ACCT3030 (Intermediate Financial Accounting for Non-Accounting Majors), Fall 2026, Instructor: Dr. Kelvin P. MAK.
- Final Exam: **8 December 2026** (non-cumulative, worth 50% of course grade). Closed book + **one A4 cheat sheet (both sides, typed or written)**.
- **Format**:
  - **Section A: 50 Multiple Choice Questions (50%)** — Kieso test-bank style (WileyPLUS IFRS 5th ed. 2024).
  - **Section B: 4 Short Questions (unequal marks, total 50%)** — multi-step calculations, journal entries, IFRS application, and analytical/conceptual discussions (like the Canvas minicases!).
- **Scope**:
  1. `cash`: Cash & Receivables (Wk 5–6, Kieso Ch 6)
  2. `inv`: Inventories — Additional Valuation Issues (Wk 6–7, Kieso Ch 8)
  3. `ppe`: PPE and Impairments (Wk 8–9, Kieso Ch 9 & 10)
  4. `intangibles`: Intangible Assets (Wk 10, Kieso Ch 11)
  5. `liab`: Liabilities (Wk 11, Kieso Ch 12 & 13)
  6. `equity`: Equities (Wk 12, Kieso Ch 14)
  7. `ratios`: Financial Ratios Master Pack (Wk 3–4 PPT #33–36 + all Topic 1–6 specific ratios e.g., AR Turnover, Inventory Turnover, Asset Turnover, ROE, Payout Ratio, Book Value Per Share).

## 2. Language rules (HKUST Hong Kong university student)

- Explanations in **Traditional Chinese (Hong Kong)** — 書面語為主; a little HK colloquial is fine for exam tips (e.g. 「呢個位最易中伏」).
- Keep **in English**: every technical term, definition, IFRS/IAS standard name, principle, statement line item, formula, journal entry, ratio, and **any sentence the student might write in the exam**.
  Pattern on first use: **English term**（中文）, afterwards English only.
- Give exam-ready wording as English `Model answer:` lines; don't translate them.
- Never use Simplified Chinese.

## 3. Priority & sources

- Mark importance with stars in headings or table cells: ★★★ = heavily tested on slides/cases AND classic exam question; ★★ = on slides; ★ = textbook supplement.
- Content not on slides/docs but standard Kieso IFRS 5th ed. knowledge likely in the MC test bank: allowed, label 「（課本補充）」.
- Cite sources compactly: e.g. `(W5-6 S22)`, `(W6-7 S15)`, `(W8-9 S30)`, `(W10 S18)`, `(W11 S24)`, `(W12 S19)`, `(Par/Disc xlsx)`, `(Env Liab xlsx)`, `(IAS 38 case)`, `(ROE/BVPS sol)`.
- Accuracy first: double-check EVERY calculation twice. Use IFRS terminology (ordinary shares, preference shares, share capital, share premium, profit or loss, statement of financial position, allowance for doubtful accounts / ECL, provision, revaluation surplus).

## 4. `notes.md` format (Python-Markdown + tables)

- Exactly one `# Title` line. Then `##` sections and `###` subsections. No raw HTML, no LaTeX, no images.
- Start with:
  1. `> [!KEY] 一句總結` blockquote — what this topic is about in 1–2 sentences.
  2. `## 考點地圖 Exam map` — a table: `| Concept | 重要度 | 常見考法 (how it's tested) | Source |`.
- Follow the slide order + integrate ALL supplementary docs, Excel workbooks, PNG diagrams, and minicases completely.
- Callouts = blockquotes whose first line is `> [!TYPE] optional title` and every following line starts with `> `:
  - `[!KEY]` 必背 key rule/definition · `[!TRAP]` 陷阱 common mistakes & MC distractors · `[!EXAM]` 考試技巧 / model answer wording · `[!EG]` worked example.
  Leave a blank line before and after each callout. No nested blockquotes.
- Tables: GitHub pipe tables with a header row (blank line before the table).
- Formulas: inline code, e.g. `Receivables turnover = Net credit sales ÷ Average net trade receivables`.
- Journal entries: fenced code blocks.
- Worked examples: numbered steps with tables; show every working.
- End with `## 一分鐘總結 One-minute recap` (8–15 bullets) and `## 自我測試 Quick self-test` (6–8 questions in plain format: `Q: ...` then `A: ...` on the next line).
- Be comprehensive: a student who only reads this file must be able to score full marks on this topic.

## 5. `flashcards.json`

JSON array, 35–55 items, atomic (one fact per card):
```json
[{"id": "cash-f001", "front": "Bank overdrafts under IFRS: how are they reported?", "back": "Usually reported as a current liability; may be offset against cash only if part of cash management (repayable on demand and fluctuates between positive and overdrawn).", "tags": ["classification"], "star": 3}]
```
- `tags` from: `definition`, `formula`, `classification`, `journal-entry`, `concept`, `trap`, `list`, `example`.
- Use cloze-style fronts for lists/definitions. Backs ≤ 65 words, keep English exam wording.

## 6. `mcq.json`

JSON array, 30–35 items:
```json
[{"id": "cash-q001", "stem": "...", "options": ["...", "...", "...", "..."], "answer": 2, "explanation": "繁中解釋 + English terms; say why the answer is right and why distractors are wrong.", "difficulty": 2, "source": "W5-6 S12", "tags": ["cash"]}]
```
- Stem and options in **English, Kieso test-bank style**.
- Exactly 4 options, one best answer, `answer` is 0-based index (0–3). Spread answers evenly across 0, 1, 2, 3.
- Mix ≈ 40% concept, 25% classification/presentation, 35% calculation. Recompute EVERY calculation twice!
- `difficulty`: 1 easy, 2 medium, 3 hard (≥ 35% should be 3).

## 7. `short.json` (Section B style)

JSON array, 4–5 items (total marks per question: 10–15 marks):
```json
[{"id": "cash-s01", "marks": 12, "question": "English exam-style question (data may be a Markdown table)", "answer": "Markdown model answer in English with full workings; short 中文 notes allowed in brackets", "marking": ["Step 1 ... (3 marks)", "..."], "source": "W5-6 S30-35"}]
```
Include calculation + journal entry + conceptual/analytical discussion questions matching Kelvin's Canvas minicases and lecture emphasis.

## 8. `cheatsheet.md`

- Content for a 2-sided A4 sheet printed at ~6.5–7.2pt in 4 columns, so be **ruthlessly dense**: English fragments, formulas, lists, classification tables, journal entries, tiny worked templates. 中文 only for short trap warnings (⚠).
- `##` heading per sub-topic (short, searchable keywords). Bullets `-`. Small pipe tables are OK.
- Budget: ≤ 550 words per topic. Include every formula, rule, JE, and trap needed in the exam room.

## 9. Validation

- Validate every JSON file parses with Python (`json.load`) before finishing.
