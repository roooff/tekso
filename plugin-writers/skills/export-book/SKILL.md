---
name: export-book
description: Export a manuscript from TEKSO to formats such as EPUB, PDF or .doc, and report what was lost in the conversion. Use when the user wants an ebook, a PDF copy, a file for an editor, or says "експортирай книгата", "направи EPUB", "изпрати като PDF".
---

# Export book

Answer in the user's language.

## Before you start

1. Call `list_documents`; open the manuscript with `open_document` if needed.
2. Exporting writes a new file, so "Read only" must be off in the TEKSO plugin settings, and the target folder must be inside "Allowed folders". If it is refused, tell the user and stop.
3. Ask which format and where the file should go if they have not said.

## Steps

1. **Check the formats first.** Call `find_tools` with `text_export` to see which formats it supports in this version. Never promise a format that is not in that answer.
2. Run `text_export` with `call_tool`, never overwriting an existing file unless the user said so.
3. Read the loss report that comes back. Tell the user in plain words what did not survive (for example a font, a form field or a layout detail).
4. Say exactly where the file was saved.

## Rules

- Do not change the manuscript to make an export look better. Report the loss and let the author decide.
- Do not say "done" until the tool has returned success. If it failed, say what failed.
- Exporting does not sign or publish anything.
