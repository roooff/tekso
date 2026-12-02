# Privacy

[Български](bg/privacy.md) · [Docs index](README.md)

## What leaves your computer

Your documents do not leave it. There are three cases in which something goes over the network.

1. **What you give to an AI.** If you connect an AI assistant, the documents you let it read go to that provider and are handled under its terms. See [AI and MCP](ai-and-mcp.md).
2. **GitHub download logs.** When you download TEKSO from this page, GitHub sees your request (for example your IP address) and counts downloads, under GitHub's terms.
3. **Check for new versions.** At start the app asks GitHub for a small file with the latest version number (`https://github.com/roooff/tekso/releases/download/updates/latest.json`) and, if there is a newer version, downloads it in the background from the same releases and checks it against the TEKSO update signature. It is installed only when you choose **Restart and install**. No documents, file names, settings, account or identifier are sent, and the address carries no information about you. As with any web request, GitHub (and the file server it redirects to) sees your IP address, the time and the name and version of the update component, under GitHub's terms. GitHub counts these downloads.

**Turning the check off:** untick **Check for new versions automatically** on the **Getting started** card, or switch it off in **Settings → General**. On the very first start no check is made, so you can turn it off first. When off, TEKSO checks only if you choose **Check for updates** in the menu. Without a network the check fails silently.

TEKSO has no account, no cloud and no telemetry. We do not receive your documents and do not collect data about how you use TEKSO. When you open a web link from TEKSO, TEKSO passes it to your web browser.

## Connection to an AI assistant

Connecting an AI assistant is optional and access is off by default. When you allow an assistant to work with the open TEKSO window, its software on your computer connects to TEKSO through a local connection on your own computer (address 127.0.0.1), protected with a key. TEKSO does not open this connection to other computers. What the assistant reads is sent by its software to its provider.

## Where your data lives

- **Your documents:** where you save them.
- **Version history:** files named `<document>.tekso-versions` next to your documents.
- **Recovery copies and TEKSO data:** the folder `~/.tekso` on macOS, and `%APPDATA%\TEKSO` on Windows.
- **Settings:** stored on your computer by the app (such as theme and language).
- **Template drafts:** in versions with form templates, what you type into a template is kept as a draft in the app folders listed below. It may contain personal data. A draft is removed when you create the document from it. From 0.9.3, fields for ID numbers and passport numbers are not written to disk with the draft.

TEKSO does not encrypt this data (recovery copies, version history, settings, drafts), and it may contain personal data from your documents. Uninstalling does not necessarily remove it. Protect your device.

## Delete your data

1. Quit TEKSO.
2. Delete the data folder: `~/.tekso` (macOS) or `%APPDATA%\TEKSO` (Windows).
3. Delete `*.tekso-versions` files next to documents if you no longer want the history.
4. Uninstall the app: see [Install](install.md#uninstall).

The system also keeps a few app folders with interface settings (theme, language, window size) and any template drafts. Delete them too for a complete removal:

- **macOS:** `~/Library/WebKit/app.tekso`, `~/Library/Caches/app.tekso` and `~/Library/Preferences/app.tekso.plist`.
- **Windows:** `%LOCALAPPDATA%\app.tekso`.

Your documents are never deleted by uninstalling.

## When you contact us

TEKSO is made by Raffy Nikoghosyan, Varna, Bulgaria. If you write to us by email or through GitHub, we use your message and contact details only to reply and to support you, and we keep them only as long as needed for that. Messages on GitHub are public and also subject to GitHub's terms. Do not send confidential documents.

You have the rights the General Data Protection Regulation (EU) 2016/679 gives you, including access, correction and erasure. You may complain to a data protection supervisory authority. In Bulgaria this is the Commission for Personal Data Protection.

Questions: hello@tekso.app
