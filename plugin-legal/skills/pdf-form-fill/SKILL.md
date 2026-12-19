---
name: pdf-form-fill
description: Fill the fields of a PDF form after the user has reviewed the values, saving a new DRAFT copy. Use for "попълни формуляра", "fill this PDF form", "fill the form for each row of this table". Signing is done by the user in the TEKSO app.
---

# PDF form fill

Answer in the user's language. This is not legal advice, and you never write legal text of your own: wording comes only from library forms and from the documents the user gives you.

## Before you start

1. Call `list_documents` and open the PDF with `open_pdf` if needed.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. If the form has no fields, a tool such as `pdf_fields_from_layout` may help; get its arguments with `find_tools` and run it with `call_tool`.

## Steps

1. List the fields with `pdf_fields` (name, kind, current value). Read the page text with `pdf_text` when a label is unclear.
2. Ask the user for every value that is missing. **Never invent or guess a value.** Leave unknown fields empty and say which.
3. Show the user a table: field, value to be entered. Wait for a clear yes. This review comes before any save.
4. For one form, set the values and save a new file with `pdf_save`. For one copy per row of a table (CSV or JSON), use `pdf_batch_fill`.
5. Name every result with "DRAFT" at the end, for example "Application DRAFT.pdf". Never overwrite the original or an existing file; if the name is taken, choose a new one.
6. Read the result back with `pdf_fields` and compare it with what the user approved.
7. **Signing is not done by Claude.** Tell the user to sign in the TEKSO app. Never ask for a password or PIN in the chat.

## What a person must check

End every answer with this list:

- Each filled value against the source, especially names, numbers, dates and amounts.
- Fields left empty, and checkboxes and choices.
- That this is the right and current version of the form.
- The signature, made by the person in the TEKSO app.
