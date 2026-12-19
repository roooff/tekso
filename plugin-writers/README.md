# TEKSO for Writers

Five skills that help you write and finish a book with the TEKSO office suite. They contain no program of their own: they teach Claude good routines and use the TEKSO tools.

## What you need

The **TEKSO** plugin (the main one in the same marketplace) with TEKSO 0.9.12 or newer installed from https://tekso.app. In its settings, turn **Read only** off when you want Claude to save changes. Folders outside **Allowed folders** stay out of reach.

## Skills

| Skill | What it does |
|---|---|
| `manuscript-setup` | Starts a manuscript from a template, sets chapter heading styles and chapter numbers |
| `line-edit-tracked` | Edits line by line with tracking on, so every change is a tracked change you can accept or reject |
| `continuity-check` | Reads the outline and searches the text for contradictions, and leaves them as comments. It never rewrites your prose |
| `progress-report` | Words, characters and pages per chapter, as a short report |
| `export-book` | Exports to formats such as EPUB and PDF, checking what is available first |

Claude answers in your language. You can also ask in Bulgarian, for example "подготви ръкописа" or "проследени промени".

## Install in Claude Code

```bash
claude plugin marketplace add roooff/tekso
claude plugin install tekso-writers@tekso
```

## Privacy

Everything runs on your computer. What Claude reads from your manuscript becomes part of your conversation with Claude, like any file you share.
