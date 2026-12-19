---
name: mail-merge
description: Mail merge from a template and a table of records. Use for "циркулярно писмо", "слей данните", "пликове и етикети", "mail merge", "one letter per row", "merge a table into a PDF".
---

# Mail merge

Answer in the user's language.

## Tool access

Tools beyond the main set come from `find_tools`: ask it for the tool by name or by words (English or Bulgarian) and use the schema it returns. Do not fill arguments from memory. Run a tool that writes with `call_tool`, and one that only reads with `call_read_tool`. Anything that saves a file needs the "Read only" setting turned off in the TEKSO plugin settings; if a save is refused, tell the user to switch it off and to check "Allowed folders". Never overwrite an existing file; choose a new name.

## Steps

1. Call `list_documents`. Open the template document (or the PDF template) and, for data, the table or file the user names. Read both before you change anything.
2. Check that every field in the template has a matching column in the data. List mismatches and ask the user; never guess a column or fill a gap.
3. For one document per record use `text_merge`. For envelopes and labels use `text_merge_print`. For a PDF template with fields plus a table use `pdf_data_merge`. Get arguments for the one you need with `find_tools`.
4. Try on one record or a small sample first and show the result. Continue with all records only after the user agrees.
5. Never overwrite the template or the data file. Name outputs so they are clearly new and say where they were saved and how many were written.
6. Tell the user to check a few results by eye, especially names, amounts and dates, and rows with empty cells.
