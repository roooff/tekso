---
name: line-edit-tracked
description: Line edit a manuscript in TEKSO with tracking turned on, so every change is a tracked change the author can accept or reject. Use for proofreading, copyediting, tightening prose, or when the user says "редактирай с проследяване", "проследени промени", "коригирай, но да виждам промените".
---

# Line edit with tracked changes

Answer in the user's language. The author's words are theirs: you suggest, they decide.

## Before you start

1. Call `list_documents`. Open the file with `open_document` if needed.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. Agree the scope: which chapters, and what kind of edit (typos and grammar only, or also rhythm and word choice). Keep to it.

## Steps

1. Call `find_tools` for `text_tracking_file` and `text_revision` to get their arguments. Run them with `call_tool`.
2. **Turn tracking on first** with `text_tracking_file`. Do not edit anything before this.
3. Read the chapter with `read` (use `outline` to find where it starts).
4. Make small edits with `edit`, one idea at a time, so each tracked change is easy to judge. Use `dry_run` first for a large edit.
5. Check with `text_revision` that your changes are listed as tracked changes. If an edit does not appear there, stop and tell the user, because tracking may not be on.
6. Save with `save` only after the user agrees. Never accept or reject changes yourself unless asked.
7. Report in short: how many tracked changes, in which chapters, and the main kinds of fix.

## Rules

- Never turn tracking off.
- Do not change facts, names, dialogue meaning or the author's voice. When unsure, leave the text and say so in your report.
- If the author asks you to accept or reject changes, use `text_revision` and do exactly what they named.
