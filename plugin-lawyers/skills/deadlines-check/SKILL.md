---
name: deadlines-check
description: Collect possible deadlines from a case's documents and calculate dates only from a rule the lawyer gives. Use for "провери сроковете", "колко остава до", "deadlines", "сроковете по казуса", or when the user wants dates counted from a start date.
---

# Deadlines check

Answer in the user's language. Everything you produce is a **DRAFT** for a lawyer. This is not legal advice.

## The hard rule

**A deadline is taken only from the lawyer: where it starts and how long it is.** The plugin does not quote articles of any law and does not write legal text. You never state a deadline from memory, never say which deadline "applies", and never fill a start date or a length yourself. If the lawyer has not said them, you ask.

## Before you start

1. Call `list_documents`. Open the case files with `open_pdf` or `open_document` if needed.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. Tools beyond the main set (for example `pdf_search`, `pdf_text`, `document_find`) come from `find_tools`; run them with `call_read_tool` if they only read, or `call_tool` if they change a file.
4. TEKSO has no calendar of non-working days. Ask the lawyer for the list of holidays and non-working days and put it in its own sheet.

## Steps

1. Search the documents with `pdf_search` or `document_find` for dates and phrases that look like a time limit ("within 14 days", "by 30 June", "no later than"). List each with file, page and a quote of at most 15 words. These are only **candidates**. Scanned text comes from OCR, which was measured only on clean synthetic pages: mark such candidates.
2. For each candidate ask the lawyer two things: **which deadline it is, and where it starts** (the start date and the event), and **how long it is** (number and unit, calendar or working days). Do not suggest answers.
3. Only after the lawyer answers, calculate in a workbook with `sheet_edit` using the spreadsheet functions `EDATE` (months), `WORKDAY` (working days) and `NETWORKDAYS` (counting working days), with the holiday list the lawyer gave. For calendar days use plain date addition. Show the formula next to the result.
4. The table "Deadlines DRAFT.xlsx" has columns: deadline name (lawyer's words), start date, source (file, page), length, unit, result date, days left, **confirmed by the lawyer: yes/no** (always "no" until the lawyer says yes), notes. Mark red every row with fewer than 14 days left and every row that is already past.
5. If the lawyer says nothing about the start or length, the row stays empty with the note "waiting for the lawyer". Never leave a calculated date in a row that is not confirmed without that label.
6. Make a calendar file (.ics) only if the lawyer asks for it. Save only after the user agrees, with `save_workbook`; never overwrite an existing file.

## What a person must check

End every answer with: **DRAFT, not legal advice, the lawyer decides.** and this list:

- Every deadline: its name, start, length and unit, confirmed by the lawyer and no one else.
- The list of non-working days, which the lawyer entered.
- Every calculated date, counted again by a person, especially around holidays and weekends.
- That no deadline in the case is missing from the table.
- Candidates that rest on OCR text.
