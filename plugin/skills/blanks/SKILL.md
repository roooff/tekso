---
name: blanks
description: Fill a ready blank (contract, application, declaration) from the TEKSO library. Use for "бланка", "попълни бланка", "направи договор от библиотеката", "make a contract from a template", "fill a library form". Missing data is asked for, never invented.
---

# Library blanks

Answer in the user's language. Wording comes only from the library blank; never write your own text for it.

## Tool access

Tools beyond the main set come from `find_tools`: ask it for the tool by name or by words (English or Bulgarian) and use the schema it returns. Do not fill arguments from memory. Run a tool that writes with `call_tool`, and one that only reads with `call_read_tool`. Anything that saves a file needs the "Read only" setting turned off in the TEKSO plugin settings; if a save is refused, tell the user to switch it off and to check "Allowed folders". Never overwrite an existing file; choose a new name.

## Steps

1. Find the blank with `library_search` (words from the request). If several fit, show the short list and let the user choose.
2. Read its fields and text with `library_get`.
3. Ask the user for every value that is missing. **Never invent or guess a value** (names, numbers, dates, amounts, addresses). Leave nothing filled that the user did not give.
4. Run `library_check` with the values. It writes nothing and lists what is still missing. Repeat steps 3 and 4 until nothing is missing.
5. Show the user a table: field, value. Wait for a clear yes.
6. Only then run `library_create` and name the file with "DRAFT" at the end. Say exactly where it was saved.
7. Say plainly that this is a draft for a person to check. TEKSO cannot sign; the user signs in the TEKSO app.
