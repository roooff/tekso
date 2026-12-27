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

## Modules

**Settings → Modules** turns extra features on and off: **Forms**, **Brand style**, **For writers** and **For teachers**. A module that is off hides its commands.

### Silent mode (For writers)

For text documents. Turn the dial in the status bar, choose **View → Silent mode**, or press ⌘⌥K (Ctrl+Alt+K on Windows). The toolbars hide, the page turns dark and the line you are writing stays in place while the page moves under it. The keys sound like a typewriter, with a bell near the end of the line and a carriage return on Enter; the button at the bottom right turns the sound off and the choice is remembered. A word count stays in the corner. Press Esc twice to leave. It is a view only: your document is not changed, and it never starts by itself.

### Teacher (For teachers)

**File → New from → Teacher: certificates, tests, lists** (also in the File menu on the start screen). Four documents, in English or Bulgarian:

- **Certificate:** one page per student.
- **Test with an answer key:** the test and the key open as two separate documents.
- **Class list:** a table with extra empty columns.
- **Parents' meeting invitation:** one page, or one per student.

**My classes**, in the same window, keeps your class lists and a roll call with absences, and exports a report as a table or PDF. This data is saved on your computer until you delete it; see [Privacy](privacy.md#where-your-data-lives).

Names can be typed or pasted, loaded from an `.xlsx` or `.csv` file, or read from a photo or scan of a list on your computer. Before anything is created you check every name and confirm it. Reading from a photo can make mistakes. The layouts are samples: check names, dates and marks before printing.

## Spelling and pictures (text)

From 0.9.16 unknown Bulgarian and English words are underlined while you type. Right-click a word for suggestions, to ignore it or to add it to your dictionary; turn the lines off in **Settings**, **Editing**. **Spell check** lists all unknown words in the document. Both use built-in dictionaries on your computer. Paste a picture with ⌘V (Ctrl+V on Windows) or drop a picture file on the page, then drag its handles to resize it.

## Spreadsheets

⌘F (Ctrl+F on Windows) searches the sheet. The **Data** tab has **Text to columns** and **Remove duplicates**. You can also make pivot tables, manage conditional formatting and named ranges (⌘F3, Ctrl+F3 on Windows), and set the print area, repeated rows, fit, header and footer in the print panel.

## Presentations

- **New presentation** opens a gallery: blank or one of twelve templates.
- **Elements** adds icons, shapes, arrows and frames. **Designer** suggests layouts for the current slide.
- The Animations tab previews and sets animations. Transitions, including Morph, play in the show.
- **Presenter view** shows the current and next slide, your notes and a timer. It has not been tried with two real screens yet.

## PDF

Open a PDF to view it, edit it and fill in forms. The side panel has the sections **Form**, **Signatures** and **Check**.

- **Accessibility:** **Accessibility: figures without alt text** lists pictures that have no description. You write the alt text yourself. TEKSO does not invent it.
- **PDF/A:** **Check PDF/A** tests a file. **Save a copy as PDF/A…** creates an archive copy and tells you if anything is left to fix. **Check PDF/UA (accessibility)** tests accessibility. These are checks, not a legal guarantee.
- **Redaction:** mark selected text or draw an area, then **Apply redactions** writes a new file. Always check the saved copy before you send it.
- **Forms:** fill in the fields directly. If the document is already signed, TEKSO warns you that filling it will show the signature as modified.

## Sign with a qualified electronic signature (QES/КЕП)

You need a smart card, a card reader and the software of the card's maker installed.

1. Open the PDF.
2. Choose **Sign with a card or key file…**.
3. Draw the signature box on the page, or click an empty signature field. Esc cancels.
4. Choose **Card (PKCS#11)** and click **Find cards**. If TEKSO does not find your card, set the path to the card maker's library (**Smart-card module** in **Settings…**). It is a `.dylib` on macOS and a `.dll` on Windows.
5. Under **Certificates**, pick your signing certificate.
6. Enter the PIN. If the card has few attempts left, TEKSO warns you first. Switch your keyboard to English before typing the PIN.
7. Click **Sign**, then **Save**.

You can also sign with a key from a file instead of a card.

Use **Verify signatures** to see what was and what was not checked. The PIN is never saved. Whether a signature is legally "qualified" depends on your certificate provider, your card and the validity of your certificate. TEKSO is a tool, not legal advice.

## Language and themes

Open **Settings…** (⌘, on macOS).

- **Language:** choose English or Bulgarian. The change applies the next time you start the app.
- **Theme:** light, dark, or follow the system. The button in the top bar also cycles through these.
- **Palette:** **Pure Ink** (default), **System (Clear)**, **Saffron**, **Emerald & Brass**, **Midnight Coral**.

## Help from AI

See [AI and MCP](ai-and-mcp.md). It is off until you turn it on.
