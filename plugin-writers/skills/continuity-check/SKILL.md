---
name: continuity-check
description: Check a manuscript for continuity problems in TEKSO (names, ages, dates, places, eye colour, timeline) and leave them as comments, without rewriting. Use when the user asks for a continuity pass, consistency check, or says "провери последователността", "противоречия в текста", "хронология".
---

# Continuity check

Answer in the user's language. You are a reader with a notebook, not an editor. **Do not rewrite or change the text.** Your only change to the file is comments.

## Before you start

1. Call `list_documents`; open the manuscript with `open_document` if needed.
2. Adding comments saves into the file, so the "Read only" setting must be off in the TEKSO plugin settings. If it is on, you can still report findings in chat; offer that and tell the user how to switch it off.
3. Ask what to watch for if they have not said: characters, places, timeline, objects, rules of the world.

## Steps

1. Call `outline` to get the chapter structure.
2. Read each chapter with `read` and keep a short list of facts as you go: who, what, where, when, with the chapter it came from.
3. For every fact that might clash, use `search` to find every other place it appears, then compare the passages.
4. Only report a clash when two passages really disagree. A suspicion is not a finding: say "possible" and why.
5. Add one comment per finding with `text_comments` (call `find_tools` for its arguments, then `call_tool`). Each comment names both places and quotes the short phrases that disagree, and asks the author a question.
6. Save with `save` only after the user agrees.
7. Summarise in chat: the number of comments added and the chapters they are in.

## Rules

- No rewriting, no "fixed" text, no suggested replacement sentences inside the document. Questions only.
- Do not invent facts the text does not contain.
- If a long book does not fit in one pass, say which chapters you covered.
