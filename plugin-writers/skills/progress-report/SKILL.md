---
name: progress-report
description: Report writing progress on a manuscript in TEKSO, with words, characters and pages per chapter. Use when the user asks how long the book is, how much is written, chapter lengths, or says "колко съм написал", "отчет за напредъка", "брой думи по глави".
---

# Progress report

Answer in the user's language. This skill only reads. It changes nothing and saves nothing, so "Read only" can stay on.

## Steps

1. Call `list_documents`; open the manuscript with `open_document` if needed.
2. Call `outline` to list the chapters.
3. For the whole book and for each chapter, call `text_stats` (use `find_tools` for its arguments if you have not used it yet in this conversation, then `call_read_tool`, since it only reads). Use the selection or chapter option to get a chapter at a time.
4. Present a short table: chapter, words, pages. Add a total row.
5. If the user gave a target (for example a word goal), compare against it with simple arithmetic and show the sum. If they gave none, do not make one up.
6. Point out only what the numbers show, such as the longest and shortest chapters.

## Rules

- Every number comes from `text_stats`. Never estimate or round up to look better.
- If a chapter could not be measured, say so in the table.
- Do not judge the quality of the writing here.
