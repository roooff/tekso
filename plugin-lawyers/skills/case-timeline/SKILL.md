---
name: case-timeline
description: Build a chronology of a case from its documents, each entry with the file, page and a short quote. Use for "направи хронология", "timeline на казуса", "кога какво е станало", or when the user wants the events of a case put in date order.
---

# Case timeline

Answer in the user's language. Everything you produce is a **DRAFT** for a lawyer. This is not legal advice, and you never write legal text of your own. You report what the documents say, nothing else.

## Before you start

1. Call `list_documents`. Open the case files with `open_pdf` or `open_document` if needed. If there is an inventory from `case-intake`, use it.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. Tools beyond the main set (for example `pdf_search`, `pdf_text`, `document_find`, `pdf_ocr`) come from `find_tools`; run them with `call_read_tool` if they only read, or `call_tool` if they change a file.

## Steps

1. Read each document with `pdf_text` or `read`. Find dates and events with `pdf_search` or `document_find`. Scanned pages without text need OCR first (see `case-intake`); OCR was measured only on clean synthetic pages, so treat it as uncertain.
2. For each event make one row: date, what happened (one plain sentence, close to the document's own words), file name, page, and a **quote of at most 15 words** copied exactly from that place.
3. If the date is missing, disputed, written two ways in different documents, or hard to read, write **"unclear"** in the date column and say why in a note. Never fill a date from memory or guess it from context. If two documents disagree, make two rows and mark the conflict.
4. Sort by date. Rows with "unclear" go to the end in their own block.
5. Separate a fact in a document from a claim of one party: add a column "source says" with the author of the document.
6. Show the chronology in chat first. Save only after the user agrees: a table named like "Timeline DRAFT.xlsx" (`open_workbook` or `import_workbook`, `sheet_edit`, `save_workbook`) and, if wanted, a text version "Timeline DRAFT.docx". Never overwrite an existing file.

## What a person must check

End every answer with: **DRAFT, not legal advice, the lawyer decides.** and this list:

- Every quote and page against the real document.
- Every "unclear" date and every conflict between documents.
- That no event is missing and that the order is right.
- Rows that rest on OCR text.
- That nothing is a conclusion of yours: the chronology only reports the documents.
