# TEKSO Legal Drafts

Five skills that help you prepare and review legal documents with the TEKSO office suite. They contain no program of their own: they teach Claude careful routines and use the TEKSO tools.

**This is not legal advice.** The skills never write legal text of their own. They work from forms (blanks) in your TEKSO library and from the documents you give them. Everything they save is named "... DRAFT" and must be checked by a person before use.

## What you need

The **TEKSO** plugin (the main one in the same marketplace) with TEKSO 0.9.12 or newer installed from https://tekso.app. In its settings, turn **Read only** off when you want Claude to save files. Folders outside **Allowed folders** stay out of reach.

## Skills

| Skill | What it does |
|---|---|
| `contract-from-blank` | Finds a blank form in the library, asks you for every missing detail and fills it in. Never invents data |
| `redline-review` | Compares two versions and leaves suggestions as tracked changes and comments. Nothing is accepted for you |
| `clause-checklist` | Marks which parts a contract has and which are missing, as comments. Not legal advice |
| `pdf-form-fill` | Fills PDF form fields after you review the values. Signing is done by you in the TEKSO app |
| `redact-before-sending` | Marks sensitive text for removal, shows you the result, and writes a new redacted copy |

Every skill saves under a new name ending in "DRAFT", never over the original, and ends with a list called "what a person must check".

Claude answers in your language. You can also ask in Bulgarian, for example "направи договор от бланка", "сравни версиите" or "замажи личните данни".

## Install in Claude Code

```bash
claude plugin marketplace add roooff/tekso
claude plugin install tekso-legal@tekso
```

## Privacy

Everything runs on your computer. What Claude reads from your documents becomes part of your conversation with Claude, like any file you share.
