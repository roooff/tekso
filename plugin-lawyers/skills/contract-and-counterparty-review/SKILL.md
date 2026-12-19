---
name: contract-and-counterparty-review
description: Review a contract or draft sent by the other side: suggest changes as tracked changes and put questions for the lawyer in comments, without quoting any law. Use for "прегледай договора на насрещната страна", "какво да поискаме да се промени", "counterparty contract review", "redline their draft".
---

# Contract and counterparty review

Answer in the user's language. This is a DRAFT review for the lawyer, not legal advice. The lawyer decides. Hard limits for this skill:

- **No quoted articles, laws or case law**, and none from memory. Say "ask the lawyer to check the legal basis" instead.
- Wording of any change comes only from a library blank or from a document the lawyer gives you. Without such a source, do not write replacement text: leave a comment with a question.
- Never rate whether the contract is "good", "safe" or "fair". Describe what it says and what is unclear.
- Fact and assumption are shown apart.

## Before you start

1. Call `list_documents` and open the other side's file with `open_document`. Ask which party the lawyer represents and what matters (price, term, liability, termination, payment, jurisdiction, confidentiality). Do not guess.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, tell the user to switch it off and to check "Allowed folders".
3. `text_compare`, `text_tracking_file`, `text_changes`, `text_comments` and `text_revision` are not in the main set: call `find_tools` for their arguments, then run them with `call_tool` (`call_read_tool` for reading only).
4. Scanned contracts need OCR first and every statement based on OCR is "to be checked".

## Steps

1. Read the contract with `outline` and `read`. Make a short plain summary: parties, subject, price and payment, term, termination, liability, anything missing that the lawyer's priorities need. Each point with its place in the document.
2. If an earlier version or our own blank exists, compare with `text_compare` and summarise the differences in plain words. For our own blank use `library_search` and `library_get`.
3. Work on a copy named with "DRAFT review" at the end, never on the original. Turn tracking on first with `text_tracking_file`.
4. Where a source gives the wording (our blank or a document from the lawyer), make the suggestion as a small tracked change with `text_changes`. Explain the reason in a comment with `text_comments`.
5. Where you only have a doubt, leave a comment that starts with "Question for the lawyer:" and do not change the text. Typical questions: an unclear term, a missing date or amount, a duty only one side has, a deadline that is hard to read, two places that disagree.
6. Check with `text_revision` (action list): each suggestion must show as a tracked change.
7. **Never accept or reject a change yourself.** Do that only if the lawyer names exactly which one.
8. Save with `save` under the DRAFT name only after the lawyer agrees. Never overwrite.
9. In chat give a numbered list of the questions for the lawyer, each with its place in the document.

## What a person must check

End every answer with this list:

- Each tracked change and each comment, accepted or rejected by a person.
- That no suggestion changes the meaning, an amount, a date or a party without the lawyer knowing.
- The legal basis of every point: you gave none, the lawyer adds it.
- Parts the review cannot show well (tables, pictures, scanned pages, annexes that are separate files).
- That the whole text is read by the lawyer before anything goes to the other side. You send nothing.

Close with: "DRAFT, not legal advice. The lawyer decides."
