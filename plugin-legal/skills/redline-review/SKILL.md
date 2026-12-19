---
name: redline-review
description: Compare two versions of a contract and leave suggestions as tracked changes and comments for a person to accept or reject. Use for "сравни двете версии", "redline", "review this contract", "покажи какво е променено", or when the user wants edits suggested without changing the original.
---

# Redline review

Answer in the user's language. This is not legal advice, and you never write legal text of your own: wording comes only from library forms and from the documents the user gives you.

## Before you start

1. Call `list_documents`. Open the files with `open_document` if needed.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. Tools beyond the main set (for example `text_compare`, `text_changes`, `text_comments`) come from `find_tools`; run them with `call_tool`, or `call_read_tool` for reading only.
4. Agree what the user wants: only a comparison, or also suggestions.

## Steps

1. Open the old version first, then compare with `text_compare`, giving the path of the new version. Summarise the differences for the user in plain words.
2. For suggestions, work on a copy named with "DRAFT" at the end, never on the original. Turn tracking on first with `text_tracking_file`.
3. Make each suggestion as a tracked change with `text_changes` (insert, delete or replace). Keep each one small. Explain the reason in a comment with `text_comments`.
4. Where you only have a question or a concern, leave a comment and do not change the text.
5. Check the result with `text_revision` (action list): every suggestion must show as a tracked change.
6. **Never accept or reject a change yourself.** Do that only if the user names exactly which one.
7. Save with `save` under the DRAFT name only after the user agrees. Never overwrite.

## What a person must check

End every answer with this list:

- Each tracked change and each comment, accepted or rejected by a person.
- That no suggestion changes the meaning, an amount, a date or a party without the user knowing.
- Parts the comparison cannot show well (tables, pictures, scanned pages).
- The final text by the person responsible, ideally a lawyer.
