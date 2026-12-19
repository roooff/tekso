---
name: manuscript-setup
description: Start or tidy a book manuscript in TEKSO, with a template, chapter heading styles and chapter numbers. Use when the user wants to begin a novel or book, set up chapters, format headings, or says "подготви ръкописа", "нов роман", "номерация на главите".
---

# Manuscript setup

Answer in the user's language. This skill needs the TEKSO tools. If they are missing, tell the user to install the TEKSO plugin and stop.

## Before you start

1. Call `list_documents` to see what is open. If the manuscript is already open, work in it; otherwise ask for the file or open it with `open_document`.
2. Saving needs the "Read only" setting turned off in the TEKSO plugin settings. If a save is refused, say so plainly and tell the user to switch it off, and that the folder must be inside "Allowed folders". Do not retry in a loop.
3. Ask what they want in one short message: title, chapter style (numbers, names, or both), and whether to start from a template.

## Steps

1. **Template.** Use `text_template` to look at the templates and gallery before you pick one. If you are unsure of its arguments, call `find_tools` with the name `text_template` first, then run it with `call_tool` (or `call_read_tool` when you only list).
2. **Heading styles.** Use `text_style` to set the chapter heading style (size, spacing, page break before). Ask first if the book already has a style the user likes.
3. **Chapter numbers.** Use `text_heading_numbers` so chapters are numbered automatically. Do not type numbers into the headings by hand.
4. **Check.** Call `outline` and show the user the chapter list as it now reads. Fix anything that looks wrong.
5. **Save** with `save`, only after the user agrees. Use overwrite only when they said so. Say exactly what changed and where it was saved.

## Rules

- Never change the wording of the user's text in this skill. Only structure and formatting.
- `find_tools` gives the exact arguments. Use it before a tool you have not used in this conversation, then run the tool with `call_tool`.
- Do not invent numbers such as page counts. Read them with `text_stats` when you need them.
