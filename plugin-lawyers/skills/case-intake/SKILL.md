---
name: case-intake
description: Make an inventory of the documents in a case folder: scan or OCR what needs it, read each file, and list number, date, type, parties and page. Use for "направи опис на документите", "прегледай папката на казуса", "intake", "what is in this case folder", or when the user hands over scans and photos of a case.
---

# Case intake

Answer in the user's language. Everything you produce is a **DRAFT** inventory for a lawyer. This is not legal advice, and you never write legal text of your own: you list what the documents say and where.

## Before you start

1. Call `list_documents` to see what is open. Ask the user for the folder or the files if none are named.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders". Without saving you can still read and answer in chat.
3. Tools beyond the main set (for example `pdf_ocr`, `ocr_image`, `pdf_scan_fix`, `pdf_from_images`, `pdf_info`) come from `find_tools`: ask it for the schema first, then run the tool with `call_tool` (it changes a file) or `call_read_tool` (it only reads).
4. Agree the scope: the whole folder or only some files.

## Steps

1. Open each file (`open_pdf` for PDF, `open_document` for Word and similar). For each PDF check with `pdf_info` how many pages it has, then read with `pdf_text`.
2. A page with no text is a scan. Run `pdf_ocr` on it (it works locally and adds an invisible text layer to a **copy**, never the original). For a single photo use `ocr_image`. If a page is skewed or dark, try `pdf_scan_fix` first. Photos of pages can be joined into one PDF with `pdf_from_images`.
3. Be honest about OCR. Its accuracy was measured only on clean synthetic pages. On real scans (stamps, handwriting, folds, faint print, mixed languages) it can be wrong, and it can be wrong without any sign. Never treat OCR text as certain.
4. For each document write one row: running number, file name, page count, date on the document, type (letter, contract, court paper, invoice, other), parties named, one short line about what it is, and the page where you found the date and the parties.
5. Mark a page or file **"unreadable"** when the text is missing, garbled or you are unsure. Do not guess names, numbers, dates or amounts. Write "unclear" instead.
6. Show the inventory to the user in chat first. Save it only after they agree: a table named like "Document inventory DRAFT.xlsx" (open a workbook the user names with `open_workbook`, or bring a CSV in with `import_workbook`, fill it with `sheet_edit`, save with `save_workbook`). Never overwrite an existing file.

## What a person must check

End every answer with: **DRAFT, not legal advice, the lawyer decides.** and this list:

- Every row against the real document: number, date, type, parties, page.
- Every page marked "unreadable" or "unclear": a person reads it by eye.
- All OCR text, which was measured only on clean synthetic pages.
- That no document is missing from the inventory and none is listed twice.
- Whether the files may be analysed by the AI the user has chosen: the lawyer decides about confidentiality and the client's consent.
