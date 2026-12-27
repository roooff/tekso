# Privacy

[Български](bg/privacy.md) · [Docs index](README.md)

## What leaves your computer

Your documents do not leave it. There are four cases in which something goes over the network.

1. **What you give to an AI.** If you connect an AI assistant, the documents you let it read go to that provider and are handled under its terms. See [AI and MCP](ai-and-mcp.md).
2. **GitHub download logs.** When you download TEKSO from this page, GitHub sees your request (for example your IP address) and counts downloads, under GitHub's terms.
3. **Check for new versions.** At start the app asks GitHub for a small file with the latest version number (`https://github.com/roooff/tekso/releases/download/updates/latest.json`) and, if there is a newer version, downloads it in the background from the same releases and checks it against the TEKSO update signature. It is installed only when you choose **Restart and install**. No documents, file names, settings, account or identifier are sent, and the address carries no information about you. As with any web request, GitHub (and the file server it redirects to) sees your IP address, the time and the name and version of the update component, under GitHub's terms. GitHub counts these downloads.
4. **Tester access.** Only if you enter a tester code that we gave you: see [Tester access](#tester-access-only-with-a-tester-code). With a code that includes early builds, the check in point 3 goes to our tester server instead of GitHub.

**Turning the check off:** untick **Check for new versions automatically** on the **Getting started** card, or switch it off in **Settings → General**. On the very first start no check is made, so you can turn it off first. When off, TEKSO checks only if you choose **Check for updates** in the menu. Without a network the check fails silently. The version from the Microsoft Store does not make this check; the Store updates it.

TEKSO has no account, no cloud and no telemetry. We do not receive your documents and do not collect data about how you use TEKSO. The app sends us data only with tester access, described below. When you open a web link from TEKSO, TEKSO passes it to your web browser.

## Connection to an AI assistant

Connecting an AI assistant is optional. In the TEKSO app, access is off by default. The package for Claude Desktop and the standalone server work on the folder you set for them once you install or start them: the package starts read only, the standalone server can also save unless started read only. When you allow an assistant to work with the open TEKSO window, its software on your computer connects to TEKSO through a local connection on your own computer (address 127.0.0.1), protected with a key. TEKSO does not open this connection to other computers. What the assistant reads is sent by its software to its provider.

## Where your data lives

- **Your documents:** where you save them.
- **Version history:** files named `<document>.tekso-versions` next to your documents.
- **Recovery copies and TEKSO data:** the folder `~/.tekso` on macOS, and `%APPDATA%\TEKSO` on Windows.
- **Settings:** stored on your computer by the app (such as theme and language).
- **Your own forms:** documents you save under **My forms**, with everything written in them.
- **Text recognition and teacher documents:** pictures and scans are read on your computer and nothing is uploaded. In the **Documents** part of the Teacher window TEKSO does not save the names you enter and drops them when the window closes (class lists under **My classes** are saved, see below). The documents you create from it are ordinary documents, so recovery copies and version history apply to them.
- **Class lists and attendance (For teachers module, My classes):** class names, student names, numbers and absences are kept in the `teacher` subfolder of the TEKSO data folder until you delete them (**Delete all class data** removes them). They are not sent anywhere. You and your school are responsible for this data.
- **Template drafts:** in versions with form templates, what you type into a template is kept as a draft in the app folders listed below. It may contain personal data. A draft is removed when you create the document from it. From 0.9.3, fields for ID numbers and passport numbers are not written to disk with the draft.

TEKSO does not encrypt this data (recovery copies, version history, settings, drafts, class lists and attendance records), and it may contain personal data from your documents. Uninstalling does not necessarily remove it. Protect your device.

## Delete your data

1. Quit TEKSO.
2. Delete the data folder: `~/.tekso` (macOS) or `%APPDATA%\TEKSO` (Windows).
3. Delete `*.tekso-versions` files next to documents if you no longer want the history.
4. Uninstall the app: see [Install](install.md#uninstall).

The system also keeps a few app folders with interface settings (theme, language, window size) and any template drafts. Delete them too for a complete removal:

- **macOS:** `~/Library/WebKit/app.tekso`, `~/Library/Caches/app.tekso` and `~/Library/Preferences/app.tekso.plist`.
- **Windows:** `%LOCALAPPDATA%\app.tekso`.

Your documents are never deleted by uninstalling.

## Tester access (only with a tester code)

Without a code that we gave you, TEKSO sends nothing to the tester server `tester.tekso.app`.

**What is sent, and when**

- **Entering the code:** the code, your platform (Windows or macOS) and the TEKSO version. The server returns a key for this device.
- **Opening Settings while a code is active:** the device key, to check that the code is still valid.
- **Early builds** (codes that include them): the check for new versions and the download go to the tester server instead of GitHub and carry the device key. The automatic check follows the same switch as above.
- **Benchmark** (codes that include it): only after you choose **Allow** and start a run, TEKSO downloads test files from the server and uploads the result. It holds: timings on those test files; the TEKSO version and release channel; start and end times; the operating system, its version, processor architecture and model, number of cores and threads, amount of memory, mains or battery power; a random installation number in hashed form; names and checksums of the test files and facts measured on them; error messages with folder paths removed. It does not hold your documents. The result is stored under your tester code, so we know which tester it came from.
- **MSIX test** (Windows, codes that include it): a separate script asks before it makes changes, and again before it sends its result: Windows name, version, edition and architecture, whether Developer Mode is on, checksum and size of the test package, and the steps with their result, duration, error code and a short note.
- **Leaving:** the device key, so that the server stops accepting it.

If you choose **No thanks** later, no new benchmark runs. From version 0.9.16 a result measured earlier that could not be sent is deleted and is not sent. Leaving the tester channel deletes the whole benchmark folder from your computer. In 0.9.15 and older such a result stayed on the computer and was sent later while you had tester access.

**What the server stores**

- About the code: the label we gave it (which may be your name), a hash of the code, what it allows, the number of devices, and the dates it was made, expires and was revoked.
- About each device: a hash of its key, the platform, the date and time of activation, the day of the last check from Settings, and the date it was revoked.
- About each result: the result file and a short entry (tester code, kind, day received, TEKSO version, system, size).

The server does not store your IP address. It uses it, without writing it to our database, to limit the number of code attempts. Cloudflare hosts the server and processes the data on our behalf as our processor.

**How long**

- A code stops working on its expiry date, 60 days after it is made unless we set another term, or when we revoke it. The records of the code, its devices and the short result entries **are not deleted automatically**. You can ask us to delete them.
- Result files are deleted after 180 days.

On your computer, the TEKSO data folder holds the device key (`tester.json`) and, for the benchmark, the folder `bench`.

## Why we may process this data (legal basis)

Under the General Data Protection Regulation (EU) 2016/679:

| What | Legal basis |
|---|---|
| Check for new versions | Our legitimate interest in offering updates, including security fixes. You can turn the automatic check off. The request goes to GitHub, which acts under its own terms. |
| Your messages to us | Our legitimate interest in answering and supporting you. |
| Tester code, device keys, early builds | Providing the tester access you asked for (performance of an agreement). |
| Limiting code attempts by IP address | Our legitimate interest in protecting the server. |
| Benchmark and MSIX test results | Your consent. You can withdraw it at any time; this does not affect what was already processed. |

## When you contact us

TEKSO is made by Raffy Nikoghosyan, Varna, Bulgaria. If you write to us by email or through GitHub, we use your message and contact details only to reply and to support you, and we keep them only as long as needed for that. Messages on GitHub are public and also subject to GitHub's terms. Do not send confidential documents.

You have the rights the General Data Protection Regulation (EU) 2016/679 gives you, including access, correction and erasure. You may complain to a data protection supervisory authority. In Bulgaria this is the Commission for Personal Data Protection.

Questions: hello@tekso.app
