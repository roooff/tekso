---
name: clause-checklist
description: Check which usual parts a contract has and which seem to be missing, and leave the result as comments in a draft copy. Use for "провери договора", "какво липсва", "checklist of clauses", "has this contract got ...". Not legal advice.
---

# Clause checklist

Answer in the user's language. This is not legal advice, and you never write legal text of your own: wording comes only from library forms and from the documents the user gives you.

## Before you start

1. Call `list_documents`. Open the contract with `open_document` if needed.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. For `text_comments` and `text_tracking_file` use `find_tools` to get the arguments, then `call_tool`.

## Steps

1. Say at the start: this is a checklist for orientation, not legal advice.
2. Read the structure with `outline`, then the text with `read`. Use `search` to look for a specific term.
3. Ask the user what kind of contract it is and which parts they expect (for example parties, subject, price and payment, term, termination, liability, confidentiality, notices, governing law, signatures). Use the user's own list when they give one. Do not add parts the user did not ask about, except to mention that a standard part may be worth asking a lawyer about.
4. For each expected part write one line: present (and where), missing, or unclear. Quote only a few words of the text, never reproduce it at length.
5. Work on a copy ending in "DRAFT". Leave one comment with `text_comments` at each present part ("present: ...") and one at the top or the closest place for each missing part ("missing: ..."). Do not change the contract text. Never write clause wording yourself; if a part is missing, say that and suggest asking the person responsible or using a library form.
6. Save with `save` under the DRAFT name only after the user agrees. Never overwrite.

## What a person must check

End every answer with this list:

- That the list of expected parts fits this kind of contract and the current law.
- Each "present" mark: the part really covers what is needed, not only the heading.
- Each "missing" or "unclear" mark.
- That this checklist is not legal advice; a lawyer should read the whole contract before it is signed.
