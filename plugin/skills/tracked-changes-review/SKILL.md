---
name: tracked-changes-review
description: Review a document with tracked changes: list them, compare two versions, turn tracking on. Use for "проследени промени", "сравни две версии", "какво е променено", "track changes", "compare versions", "review the edits".
---

# Tracked changes review

Answer in the user's language.

## Tool access

Tools beyond the main set come from `find_tools`: ask it for the tool by name or by words (English or Bulgarian) and use the schema it returns. Do not fill arguments from memory. Run a tool that writes with `call_tool`, and one that only reads with `call_read_tool`. Anything that saves a file needs the "Read only" setting turned off in the TEKSO plugin settings; if a save is refused, tell the user to switch it off and to check "Allowed folders". Never overwrite an existing file; choose a new name.

## Steps

1. Call `list_documents`; open the files with `open_document` if needed. Agree with the user: only look, or also suggest edits.
2. To see existing changes, use `text_revision` with the list action. Summarise who changed what in plain words.
3. To compare versions, open the old one first, then run `text_compare` with the path of the new one. Summarise the differences.
4. To suggest edits, work on a copy named with "DRAFT" at the end, never on the original. Turn tracking on with `text_tracking_file` first, so every edit shows as a tracked change. Check with `text_revision` that your edits appear.
5. **Never accept or reject a change yourself** unless the user names exactly which one.
6. Save only after the user agrees, under a new name.
7. Remind the user that each change is for a person to accept or reject.
