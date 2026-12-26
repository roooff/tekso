# FAQ

[Български](bg/faq.md) · [Docs index](README.md)

**Is the app signed?**
The Mac app is signed and notarized by Apple from version 0.9.15.

**Why is the Windows installer unsigned?**
Code signing certificates cost money. Signing will come with the paid version. Until then Windows asks once on first launch. See [Install](install.md#4-first-launch) and verify the SHA-256 of your download.

**Does TEKSO update itself?**
It checks GitHub for a newer version at start, downloads it and installs it only when you click. You can turn the check off. See [Install](install.md#update).

**How much will it cost?**
TEKSO is available in preview. A paid version is planned; its price is not set yet. It will be announced at least 30 days before it starts, nothing is charged without your consent, and an installed preview version, including the earliest ones, does not become paid retroactively. See [EULA](../EULA.md), section 4.

**Does it work with Microsoft Office files?**
It opens and saves `.docx`, `.xlsx` and `.pptx`. It also opens `.odt` (saved back as `.odt`), `.ods`, `.odp`, `.doc`, `.rtf`, `.md`, `.txt`, `.html`, `.xls`, `.xlsb`, `.csv` and `.tsv`; those other formats are imported and saved as `.docx`, `.xlsx` or `.pptx`. It cannot open `.epub`. Compatibility is best effort. Complex documents may look different in other programs. Keep backups of important files.

**Is my QES signature legally valid?**
It depends on your certificate provider, your card and the validity of your certificate. TEKSO is a tool, not legal advice.

**Is my data sent anywhere?**
Your documents are not. The app asks GitHub whether there is a newer version, which you can turn off. See [Privacy](privacy.md).

**Known limits of the preview**
- No real-time collaboration. This is by design: TEKSO is local.
- No macros. They are not run. Saving a `.docm`, `.xlsm` or `.pptm` file keeps them; saving it as `.docx`, `.xlsx` or `.pptx` removes them, and TEKSO warns you first.
- Presenter view has not been tried with two real screens yet.
- No screen-reader support yet.
- Arabic text in PDF/A is limited.
- OCR was measured on synthetic pages only, not on real scans. See [OCR accuracy and limits](ocr.md).
- macOS: Apple Silicon only for now.

**I found a bug.**
Open an issue in the **Issues** tab. Do not post personal or confidential documents. For security problems write to security@tekso.app instead.
