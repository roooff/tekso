# Getting started

[Български](bg/getting-started.md) · [Docs index](README.md)

TEKSO starts in English. To change the language, see [Language and themes](#language-and-themes).

## The start screen

When TEKSO opens you see **Welcome**. From here you can:

- Start a **New text document**, **New spreadsheet**, **New presentation** or **New publication**.
- Click **Open a file…** to open a text document, spreadsheet, presentation or PDF.
- Drag a file onto the window. TEKSO recognises the type by itself.
- Pick a file under **Recent**, or try one of the **Sample documents**.

To come back to this screen later, use **File → Home screen**.

## Open and create

| You want | Do this |
|---|---|
| A new document | **New text document**, **New spreadsheet** or **New presentation** |
| An existing file, PDF included | **Open a file…** |
| A file TEKSO cannot recognise | **File → Open as…** and pick a mode |

OpenDocument files (`.odt`, `.ods`, `.odp`) open too, and so do `.doc`, `.rtf`, `.md`, `.txt`, `.html`, `.xls`, `.xlsb`, `.csv` and `.tsv`. Each document opens in its own tab; the arrow next to the tabs lists all open documents.

## Find your way

- **Save**, **Undo**, **Redo** and **Print** are in the top bar. Text documents also have **As PDF** there.
- ⌘K (Ctrl+K on Windows) finds any command or file.
- The left sidebar is available in text and PDF. It opens by itself for documents of 3 pages or more.
- In presentations F5 starts the show and Shift+F5 starts from the current slide.

## Save

Press **Save** (**File → Save**, ⌘S on macOS, Ctrl+S on Windows). Text is saved as `.docx` (an `.odt` stays `.odt`), spreadsheets as `.xlsx` and presentations as `.pptx`; a file that was imported from another format is saved in the matching one of these. Other formats, such as `.ods`, `.csv`, `.rtf` and `.epub`, are copies made with **Export…**. Text can also be exported with **Export as PDF**.

- **Version history:** the **Versions…** command saves named versions of a text document. They are stored in a file called `<document>.tekso-versions` next to the document. If you move the document, move that file too.
- **Recovery:** TEKSO keeps a safety copy of changed documents a moment after you stop typing, and every few seconds while you keep typing. After an interruption, the start screen offers **Review and restore**. Your original files are not touched.

## PDF

Open a PDF to view it, edit it and fill in forms. The side panel has the sections **Form**, **Signatures** and **Check**.

- **Accessibility:** **Accessibility: figures without alt text** lists pictures that have no description. You write the alt text yourself. TEKSO does not invent it.
- **PDF/A:** **Check PDF/A** tests a file. **Save a copy as PDF/A…** creates an archive copy and tells you if anything is left to fix. **Check PDF/UA (accessibility)** tests accessibility. These are checks, not a legal guarantee.
- **Forms:** fill in the fields directly. If the document is already signed, TEKSO warns you that filling it will show the signature as modified.

## Sign with a qualified electronic signature (QES/КЕП)

You need a smart card, a card reader and the software of the card's maker installed.

1. Open the PDF.
2. Choose **Sign with a card or key file…**.
3. Choose **Card (PKCS#11)** and click **Find cards**. If TEKSO does not find your card, set the path to the card maker's library (**Smart-card module** in **Settings…**). It is a `.dylib` on macOS and a `.dll` on Windows.
4. Under **Certificates**, pick your signing certificate.
5. Enter the PIN. If the card has few attempts left, TEKSO warns you first. Switch your keyboard to English before typing the PIN.
6. Click **Sign**, then **Save**.

You can also sign with a key from a file instead of a card.

Use **Verify signatures** to see what was and what was not checked. The PIN is never saved. Whether a signature is legally "qualified" depends on your certificate provider, your card and the validity of your certificate. TEKSO is a tool, not legal advice.

## Language and themes

Open **Settings…** (⌘, on macOS).

- **Language:** choose English or Bulgarian. The change applies the next time you start the app.
- **Theme:** light, dark, or follow the system. The button in the top bar also cycles through these.
- **Palette:** **Pure Ink** (default), **System (Clear)**, **Saffron**, **Emerald & Brass**, **Midnight Coral**.

## Help from AI

See [AI and MCP](ai-and-mcp.md). It is off until you turn it on.
