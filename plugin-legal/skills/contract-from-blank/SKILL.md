---
name: contract-from-blank
description: Make a contract or other legal document from a ready blank form in the TEKSO library, asking the user for every missing detail. Use when the user wants a contract, agreement, power of attorney or other form filled in, or says "направи договор", "попълни бланката", "договор от бланка".
---

# Contract from a blank form

Answer in the user's language. This is not legal advice, and you never write legal text of your own: wording comes only from library forms and from the documents the user gives you.

## Before you start

1. Call `list_documents` to see what is open.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. If a tool you need is not in the main set, call `find_tools` with its name or a few words, then run it with `call_tool` (or `call_read_tool` when it only reads).

## Steps

1. Find the form with `library_search`. Show the user the matching forms and let them choose. If nothing fits, say so. Do not write a contract from scratch.
2. Read the chosen form with `library_get`: its fields and its text.
3. Collect the data. List every field the form needs and ask the user for each one that is missing. **Never invent, guess or fill in a name, number, date, amount or address.** Leave a field out of the fill only when the form allows it, and say so.
4. Check the data with `library_check`. It writes nothing. Fix what it reports with the user.
5. Show the user the filled values as a short list and wait for a clear yes.
6. Create the document with `library_create`. Give it a name ending in "DRAFT", for example "Rental agreement DRAFT.docx". Never overwrite an existing file: if the name is taken, choose a new one and tell the user.
7. Report the exact path where it was saved.

## What a person must check

End every answer with this list, adapted to the document:

- Every name, number, date and amount against the source documents.
- That this form is the right one for the case and the current law.
- Any field left empty.
- The whole text by the person responsible, ideally a lawyer, before it is signed or sent.
- Signing is done by the people involved, not by Claude.
