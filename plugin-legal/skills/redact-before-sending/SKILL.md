---
name: redact-before-sending
description: Remove sensitive text and images from a PDF before it is sent to someone else, after the user has reviewed every mark, into a new DRAFT file. Use for "замажи личните данни", "redact this PDF", "изчисти преди изпращане".
---

# Redact before sending

Answer in the user's language. This is not legal advice, and you never write legal text of your own: wording comes only from library forms and from the documents the user gives you. Redaction removes content for good in the new file, so the review comes first.

## Before you start

1. Call `list_documents` and open the PDF with `open_pdf` if needed.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. `pdf_redact` is not in the main set: call `find_tools` for its arguments, then `call_tool`.

## Steps

1. Ask the user what must go: for example names, ID numbers, addresses, account numbers, signatures, pictures. Use only what the user names; do not decide on your own what is sensitive.
2. Find every place with `pdf_search` and read the pages with `pdf_text`. Make a list: page, the text found, why it matches.
3. Show the list to the user and wait for a clear yes. They may remove or add items.
4. Run `pdf_redact` first as marks only, as far as the tool allows, and show the result. Only after a second yes write the cleaned copy. The original stays untouched.
5. Name the new file with "DRAFT" at the end, for example "Letter redacted DRAFT.pdf". Never overwrite.
6. Check the new file with `pdf_text` and `pdf_search`: the removed text must not be found. Report what you checked.
7. Say clearly that you did not send anything. Sending is for the user.

## What a person must check

End every answer with this list:

- Every page of the new file by eye, including headers, footers, pictures and scanned parts.
- That nothing sensitive remains in the document properties or in text you were not told about.
- That the original is kept safely and the redacted copy is the one that is sent.
- That the right people receive it.
