---
name: risk-brief
description: Write a one-page DRAFT note for the lawyer on strengths, weaknesses, contradictions, missing evidence and questions for the client, from the case documents. Use for "бележка за риска", "слабости по казуса", "какво да попитаме клиента", "risk brief", "case weaknesses".
---

# Risk brief

Answer in the user's language. This is a DRAFT note for the lawyer, not legal advice. The lawyer decides. Hard limits for this skill:

- No numbers or words that rate the chance of winning ("70 percent", "strong case", "will likely win"). Describe what the documents show, not the outcome.
- No quoted articles, laws or case law, and none from memory. If the lawyer wants a legal basis, they add it.
- Fact and assumption are always shown apart.

## Before you start

1. Call `list_documents` and open the case files with `open_document` or `open_pdf`. If a table such as the parties and evidence matrix already exists, open it with `open_workbook` and use it; otherwise offer to make it first with the `parties-claims-evidence` skill.
2. Scanned pages need OCR first (tools such as `pdf_ocr` come from `find_tools`, run with `call_tool`; `call_read_tool` for reading only). Text recognition was measured only on clean synthetic pages: mark OCR-based statements "to be checked".
3. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
4. Ask which side the lawyer represents and which claims matter. Do not guess.

## Steps

1. Read the documents with `read`, `pdf_text` or `document_find`.
2. Write the note on one page with these parts:
   - **Facts from the documents**: each with file, page and a quote of at most 15 words.
   - **Helps our side** and **Hurts our side**: only what the documents show, each with its place.
   - **Contradictions**: two places that disagree (dates, amounts, names, versions), both cited.
   - **Missing evidence**: what a statement needs and the folder does not contain.
   - **Deadlines close in time**: only those the lawyer confirmed; never state a deadline from memory.
   - **Assumptions**: anything you inferred, labelled "assumption" with the reason.
3. Make a second short document, "Questions for the client": plain, one question per line, each pointing at the gap it closes. No legal jargon, no hints about what to answer.
4. Create the documents with `text_import` (HTML) and save with `save` under names ending in "DRAFT". Save only after the user agrees, never overwrite.
5. In chat, say plainly what is a fact from a document and what is your assumption.

## What a person must check

End every answer with this list:

- Every fact, quote and page against the original.
- That nothing reads as a prediction of the result.
- Each assumption: confirm it, or delete it.
- That the contradictions are real and not a scan or reading error.
- That the client questions are fine to send, and that client confidentiality and consent for AI analysis are the lawyer's decision.

Close with: "DRAFT, not legal advice. The lawyer decides."
