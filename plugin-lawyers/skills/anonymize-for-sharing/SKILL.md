---
name: anonymize-for-sharing
description: Prepare a copy of case documents for sharing outside the firm by blacking out data or replacing names with pseudonyms, with the key kept separate and never sent. Use for "анонимизирай", "замажи и сложи псевдоними", "подготви за споделяне", "anonymize for sharing".
---

# Anonymize for sharing

Answer in the user's language. This is a DRAFT preparation for the lawyer, not legal advice. The lawyer decides what may leave the firm and whether the client agreed. Hard limits for this skill:

- Use only what the lawyer names as sensitive. Do not decide alone what is sensitive, and say that indirect details (a rare job, a small village, an unusual amount) can still identify a person.
- The originals stay untouched. Work only on new copies.
- **The pseudonym key is kept apart and is never sent.** It is not attached, not pasted into the shared copy, not put in a message, mail or comment.

## Before you start

1. Call `list_documents` and open the files with `open_document` or `open_pdf` if needed.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. `pdf_redact`, `text_replace`, `text_properties` and `pdf_metadata` are not all in the main set: call `find_tools` for their arguments, then run them with `call_tool` (`call_read_tool` for reading only).
4. Ask how it will be shared (a mail, a shared folder, an expert, a colleague) and which items must go: names, personal numbers, addresses, accounts, phone numbers, signatures, pictures.

## Steps

1. Make the list of what to remove. For a text document use `search`; for a PDF use `pdf_search` and `pdf_text`. Note the file, the page, the text found and why it matches. Scanned pages need OCR first and are only to be checked.
2. Propose the replacements for the lawyer to confirm: black out, or a pseudonym such as "Party A", "Person 1", "Address 1". The same real value always gets the same pseudonym.
3. Show the list and wait for a clear yes. The lawyer may remove or add items.
4. Make the copies. Word documents: work on a copy and use `text_replace` for each confirmed value. PDF: use `pdf_redact`, first as marks only, show the result, and write the cleaned file only after a second yes. Name every new file with "DRAFT shared" at the end. Never overwrite.
5. Build the key as a **separate** document or table: pseudonym, real value, files where it was used. Save it in a different folder from the shared copies, with a name ending in "KEY DRAFT, do not send". Tell the lawyer the folder. Do not put the key in any file that is to be shared.
6. Check the shared copies: search them for every real value (`search`, `pdf_search`, `pdf_text`); none may be found. Also look at the document properties (`text_properties`, `pdf_metadata`) for author and title and report what is there. Report what you checked.
7. Say clearly that you sent nothing. Sending is for the lawyer.

## What a person must check

End every answer with this list:

- Every page of each shared copy by eye, including headers, footers, pictures, stamps and scanned parts.
- That no real value is left in the text, the properties, the file name or a comment.
- That the key file is not in the shared folder, not attached and not sent.
- That pseudonyms do not give the person away through context.
- That the right people receive it, and that the client agreed.

Close with: "DRAFT, not legal advice. The lawyer decides."
