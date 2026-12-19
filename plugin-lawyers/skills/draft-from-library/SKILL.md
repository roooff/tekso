---
name: draft-from-library
description: Make a DRAFT of a document for the lawyer from a ready blank in the TEKSO library, asking for every missing detail. Without a blank it writes no legal text. Use for "чернова от бланка", "попълни бланката", "draft from the library", "направи чернова на договор/пълномощно/искане".
---

# Draft from the library

Answer in the user's language. This is a DRAFT for the lawyer, not legal advice. The lawyer decides. Hard limits for this skill:

- **No blank, no legal text.** Wording comes only from a library blank or from a document the lawyer gives you. If nothing fits, say so and ask the lawyer what to do. Do not write clauses, grounds or citations from memory.
- Never invent or guess a name, number, date, amount or address. Ask.
- No quoted articles, laws or case law. If the lawyer wants a legal basis, they add it.

## Before you start

1. Call `list_documents` to see what is open. If the case folder has a parties and evidence table, open it with `open_workbook` and use it as a source for names, but still confirm each value with the lawyer.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. Tools beyond the main set come from `find_tools` (by name or a few words); run them with `call_tool`, or `call_read_tool` when they only read.

## Steps

1. Ask what document is needed and for which case. Find the blank with `library_search`. Show the matches and let the lawyer choose. If none fits, stop and say so.
2. Read the chosen blank with `library_get`: its fields and its text.
3. List every field the blank needs. Ask for each one that is missing, one short question per field, saying which source document it should come from. Leave a field empty only where the blank allows it and say so.
4. Check the data with `library_check`. It writes nothing. Fix what it reports with the lawyer.
5. Show the filled values as a short list and wait for a clear yes.
6. Create the document with `library_create`. Name it with "DRAFT" at the end, for example "Power of attorney DRAFT.docx". Never overwrite: if the name is taken, choose a new one and say so.
7. Report the exact path. Say that nothing was signed or sent.
8. Where the lawyer wants a change to the blank's wording, do not rewrite it yourself: offer it as a tracked-change suggestion and a comment (`text_changes`, `text_comments` from `find_tools`), for the lawyer to accept or reject.

## What a person must check

End every answer with this list:

- Every name, number, date and amount against the source documents.
- That this blank is the right one for the case and for the current law and court practice.
- Each empty field.
- The whole text by the lawyer before it is signed or sent.
- Signing is done by the people involved, not by Claude.

Close with: "DRAFT, not legal advice. The lawyer decides."
