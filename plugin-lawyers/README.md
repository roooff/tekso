# TEKSO for Lawyers

Eight skills that help a lawyer work through a case with the TEKSO office suite. They contain no program of their own: they teach Claude careful routines and use the TEKSO tools. Available in preview.

**This is not legal advice.** The skills do not decide anything about your case and never write legal text of their own. They work from the documents you give them and from blanks in your TEKSO library. Everything they save is named "... DRAFT" and ends with a list of what a person must check. The lawyer decides.

## What you need

The **TEKSO** plugin (the main one in the same marketplace) with TEKSO 0.9.12 or newer installed from https://tekso.app. In its settings, turn **Read only** off when you want Claude to save files. Folders outside **Allowed folders** stay out of reach.

## Skills

| Skill | What it does |
|---|---|
| `case-intake` | Makes an inventory of a case folder (number, date, type, parties, page), running OCR only where a scan needs it |
| `case-timeline` | Builds a chronology; every entry names the file, the page and a short quote |
| `parties-claims-evidence` | Tables the parties, the claims and defences you name, and the evidence for each, with file and page |
| `deadlines-check` | Collects possible deadlines from the documents and counts dates only from a rule you give |
| `risk-brief` | Writes a one-page note on strengths, weaknesses, contradictions, missing evidence and questions for the client. No odds, no cited law |
| `draft-from-library` | Fills a ready blank from the library and asks for every missing detail. Without a blank it writes no legal text |
| `contract-and-counterparty-review` | Reviews the other side's contract with tracked changes and comments. Nothing is accepted for you |
| `anonymize-for-sharing` | Prepares a copy for an outside expert by redaction or pseudonyms; the key is kept apart and never sent |

Claude answers in your language. You can also ask in Bulgarian, for example "направи опис на документите", "направи хронология" or "анонимизирай".

## Install in Claude Code

```bash
claude plugin marketplace add roooff/tekso
claude plugin install tekso-lawyers@tekso
```

## Privacy and confidentiality

Your documents stay on your computer, in your TEKSO folders. But the analysis is done by the AI you choose: whatever Claude reads from a document becomes part of your conversation with it and is processed by that service, like any file you share with it. TEKSO does not send documents anywhere on its own.

Whether a client's documents may be shared with an AI service at all, and whether you need the client's consent first, is for you to decide under your professional secrecy duties. Use `anonymize-for-sharing` when a copy has to leave your hands, and check what your chosen AI service does with the data.
