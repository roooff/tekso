---
name: pdf-forms
description: Work with PDF forms: read fields, find fields in a flat scan, fill one form or many from a table. Use for "попълни PDF формуляр", "намери полетата", "fill this PDF form", "one PDF per row", "flat PDF without fields".
---

# PDF forms

Answer in the user's language.

## Tool access

Tools beyond the main set come from `find_tools`: ask it for the tool by name or by words (English or Bulgarian) and use the schema it returns. Do not fill arguments from memory. Run a tool that writes with `call_tool`, and one that only reads with `call_read_tool`. Anything that saves a file needs the "Read only" setting turned off in the TEKSO plugin settings; if a save is refused, tell the user to switch it off and to check "Allowed folders". Never overwrite an existing file; choose a new name.

## Steps

1. Call `list_documents`; open the PDF with `open_pdf` if needed.
2. List the fields with `pdf_fields`. If the PDF is flat and has none, use `pdf_detect_fields` to find where fields belong, then `pdf_fields_from_layout` to create them. Show the user what was found before you rely on it.
3. Ask the user for every missing value. **Never invent or guess a value.** Leave unknown fields empty and say which.
4. Show a table: field, value. Wait for a clear yes before saving.
5. For one form, set the values and save a new file with `pdf_save`. For one copy per row of a table (CSV or JSON) use `pdf_batch_fill`; get its arguments from `find_tools`.
6. Name results with "DRAFT" at the end. Never overwrite the original.
7. Read the result back with `pdf_fields` and compare it with what the user approved.
8. TEKSO cannot sign. The user signs in the TEKSO app; never ask for a password or PIN in the chat.
