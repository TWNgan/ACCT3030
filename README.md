# ACCT3030 Midterm Study Kit

Personal study kit for the HKUST ACCT3030 (Intermediate Financial Accounting for Non-Accounting Majors) midterm, Fall 2026. It covers textbook Ch 1, 3 and 4, plus IFRS 18 and the Pop Mart real-life example.

## What's inside

| Path | Contents |
|---|---|
| `site/` | Study website. Open `site/index.html` in Chrome or Edge; it works offline. It has notes with a recall mode, spaced-repetition flashcards, MC practice with explanations, Section B questions revealed step by step, a timed 90-minute mock exam and search. Progress is saved in the browser. |
| `notes/<topic>/` | Notes in Traditional Chinese with English exam terms, plus `flashcards.json`, `mcq.json`, `short.json` and `cheatsheet.md`. Topics: `ch1-2`, `rev`, `ch3`, `ifrs18`, `ch4`, `popmart`. |
| `cheatsheet/` | The 2-sided A4 cheat sheet (`ACCT3030_Midterm_CheatSheet.pdf`) and its Markdown source. |
| `tools/` | Scripts that extract the course files, build the website data and print the cheat sheet. |

Totals: 323 flashcards, 230 MC questions and 31 Section B questions.

**Live site (phone-friendly):** https://twngan.github.io/ACCT3030/ — served by GitHub Pages from the `gh-pages` branch, which holds only the contents of `site/`. Progress on the live site is saved separately from a copy opened as a local file.

## Rebuild

```
python tools/build_site.py          # notes/<topic>/* -> site/data.js
python tools/build_cheatsheet.py    # cheatsheet/cheatsheet.md -> PDF via Edge headless (7.2 pt = 2 pages)
```

After committing a rebuilt site to `main`, publish it:

```
git subtree split --prefix site -b gh-pages
git push origin gh-pages
```

Needs Python 3 with `markdown` (and `PyMuPDF` for the cheat-sheet previews) and Microsoft Edge.

## Not included

The course materials from Canvas (slides, KPMG IFRS 18 guide, annual reports, seating plan) aren't in this repo, because the course asks students not to post slides publicly. To regenerate the extracted inputs, put the files in `materials/` and run `tools/extract.py` and `tools/convert_office.ps1`.

## Study method

The website applies retrieval practice, spaced repetition, interleaving, pretesting, feedback and faded worked examples. The 學習方法 page (`notes/_site/method.md`) gives the research and sources.
