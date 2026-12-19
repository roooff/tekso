---
name: parties-claims-evidence
description: Build a table of the parties, the claims and defences the lawyer names, and the evidence for each, from the case documents, with a citation to file and page. Use for "кои са страните", "матрица на доказателствата", "какво доказва всяко твърдение", "parties and evidence", or when the lawyer wants to see what is proven and what is missing.
---

# Parties, claims and evidence

Answer in the user's language. This is a DRAFT working table for a lawyer. It is not legal advice, and the lawyer decides. You never state legal grounds, articles or case law from memory: claims and defences are the ones the lawyer names, and any legal basis is typed in by the lawyer.

## Before you start

1. Call `list_documents`, then open the case files with `open_document` (text) or `open_pdf` (PDF).
2. Scanned pages have no text yet. If `pdf_text` returns nothing, say so and ask whether to run OCR first (tools such as `pdf_ocr` come from `find_tools`). Text recognition was measured only on clean synthetic pages, so mark every OCR page as "to be checked by a person".
3. Tools beyond the main set (for example `pdf_ocr`, `document_find`) come from `find_tools`; run them with `call_tool`, or `call_read_tool` for reading only.
4. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
5. Ask the lawyer which claims and defences to track. If they have not named any, list only what the documents themselves assert, as "assertions in documents", not as claims.

## Steps

1. Read each document with `read`, `pdf_text` or `document_find`. Note who is named, in what role (as the document says it), and where.
2. Make the parties list: name as written, role as the document states it, document and page. Same person under two spellings is flagged as "possibly the same", never merged silently.
3. For each claim or defence the lawyer named, list the statements of fact it rests on. Each statement gets a short quote of at most 15 words and its place: file, page.
4. For each statement list the evidence found: document, page, short quote. Mark the link as one of: "supports", "contradicts", "only mentions", "nothing found".
5. Anything the lawyer would need but the folder does not contain goes in the "missing" list as a question, not as a conclusion.
6. Build the workbook as CSV text with three sheets worth of content (Parties, Claims and statements, Evidence matrix), load it with `import_workbook`, and check cells with `sheet_read`. Save with `save_workbook` as "Parties and evidence DRAFT.xlsx" (or in the user's language) only after the user agrees. Never overwrite an existing file.
7. Keep facts and assumptions apart: a column "from the document" (yes or no). If you infer something, write "assumption" and say why.

## What a person must check

End every answer with this list:

- Every citation, page number and quote against the original document.
- Every OCR page, which can contain misread names, dates and amounts.
- That the claims and defences are the ones the lawyer chose, and that any legal basis was added by the lawyer.
- Rows marked "nothing found": the evidence may exist outside the folder.
- Names that may be the same person.

Close with: "DRAFT, not legal advice. The lawyer decides."
