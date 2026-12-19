# TEKSO

[Български по-долу](#bulgarian)

**One app for the documents you already have. Text, spreadsheets, presentations and PDF. No account, no cloud, no subscription pile.**

Office work should not mean a different app, a different bill and a different login for every file type. TEKSO opens the formats people already use (Word, Excel, PowerPoint, PDF and OpenDocument files, among others) in one small desktop app. Your files stay on your computer. If you want an AI assistant to help, it is optional, and you decide what it may do. Available in preview. A paid version is planned; its price is not set yet.

*Made by one person in Varna, Bulgaria.*

## Why TEKSO

- **One app, not a bundle of bills.** Text, spreadsheets, presentations and PDF live in one place, not in separate apps with separate prices.
- **Your formats, not ours.** Open and save `.docx`, `.xlsx` and `.pptx`. Open `.odt`, `.ods` and `.odp` too (an `.odt` is saved back as `.odt`). Nothing to convert, nobody to ask. The full list is under "File formats" below.
- **Your files stay yours.** No account. No cloud. No telemetry. Files leave your computer only if you hand them to an AI of your choice. The app asks GitHub for new versions, and you can turn that off.
- **AI on your terms.** AI is optional and off until you turn it on. A password or PIN you type into TEKSO's own window is not sent to the AI.
- **Serious PDF.** Edit, fill forms, produce PDF/A and accessible PDF/UA (both checked with veraPDF), and sign with a qualified electronic signature (QES/КЕП) on your smart card.

## File formats

What the app opens and saves, checked against the code of the current preview:

| Kind | Opens | Saves |
|---|---|---|
| Text | `.docx`, `.odt`, `.doc`, `.rtf`, `.md`, `.txt`, `.html` | `.docx`; an `.odt` is saved back as `.odt`. A `.doc`, `.rtf`, `.md`, `.txt` or `.html` file is imported and then saved as a new `.docx` |
| Spreadsheets | `.xlsx` (also `.xlsm`), `.xls`, `.xlsb`, `.ods`, `.csv`, `.tsv` | `.xlsx`. The other formats are imported and saved as `.xlsx` |
| Presentations | `.pptx`, `.odp` | `.pptx`. An `.odp` is converted to `.pptx` when opened |
| PDF | `.pdf` | `.pdf` |
| Publications | `.opub`, `.obook` | the same |

Export (a copy in another format):

- Text: `.txt`, `.md`, `.html`, `.rtf`, `.odt`, `.doc` (limited), `.epub` and PDF (also PDF/A and PDF/X-4).
- Spreadsheets: `.ods`, `.csv`, `.tsv`, `.html`, XML Spreadsheet 2003, DIF, SYLK, fixed-width text and PDF.
- Presentations: PDF, SVG, HTML, and an outline as Markdown or plain text. Saving as `.odp` is available to an AI assistant through the `presentation_save_as` tool, not from the File menu.

Not supported: opening `.epub` (export only). SYLK, DIF and XML 2003 are export only, and `.dbf` import is available only to an AI assistant, not from **Open**. Files from other programs can lose features when they are converted, and the app lists what was lost. Compatibility is best effort.

## What it does today

| You want to | TEKSO gives you |
|---|---|
| Write | Text documents: opens and saves `.docx` |
| Calculate | Spreadsheets: opens and saves `.xlsx`, with formulas, charts and pivot tables |
| Present | Presentations: opens and saves `.pptx`, with templates, elements, animations and a presenter view |
| Open other formats | OpenDocument (`.odt`, `.ods`, `.odp`), older Word and Excel files and plain text. See "File formats" |
| Publish | Publications and books in our own `.opub` and `.obook` formats |
| Work with PDF | Editing, forms and redaction |
| Archive and accessibility | PDF/A and accessibility tagging (PDF/UA), both validated with veraPDF |
| Sign | Qualified electronic signature (QES/КЕП) on a smart card |
| Get help from AI | An assistant such as Claude works with your documents through MCP (the Model Context Protocol) |

Runs on macOS 12+ and Windows 10+ (64-bit).

## Plugins for Claude

If you use Claude Desktop or Claude Code, this repository is also a plugin marketplace. The plugins add ready-made skills that work with your documents on your own computer. Everything they produce is a draft for a person to check.

| Plugin | For |
|---|---|
| `tekso` | The base plugin: documents, spreadsheets, presentations and PDF through TEKSO. Blanks, mail merge, tracked-changes review, PDF forms |
| `tekso-writers` | Writers: manuscript setup, tracked line edits, continuity checks, progress reports, book export |
| `tekso-legal` | Legal drafts: contracts from blank forms, redline review, clause checklists, redaction before sending |
| `tekso-lawyers` | Lawyers: case inventory, chronology, parties and evidence, deadlines, risk notes, drafts, anonymized copies. The lawyer decides; nothing here is legal advice |

The three skill plugins need the base `tekso` plugin. Install steps are in [plugin/README.md](plugin/README.md). Available in preview.

## Modules

Extra features are grouped in modules that you turn on and off in **Settings → Modules**. They are part of the app and work on your computer. Everything is open in the preview and there are no license keys; some modules may become paid later.

- **Forms:** contracts, property offers and protocols filled in from a form. The forms are drafts, not checked against official sources.
- **Brand style:** your logo, colors, fonts and company details applied in one action.
- **For writers:** a novel template (A5) and **Silent mode**, a calm full writing view with the current line held in place.
- **For teachers:** certificates, tests with an answer key, class lists with a roll call, and parents' meeting invitations, in English or Bulgarian. You check every name before anything is created.

## AI on your terms

Connect an AI assistant such as Claude and let it work on your documents through MCP. It reads, drafts and edits. AI is optional. In Claude Desktop, working on a folder, it starts read only: it can read your files but cannot save them. If you turn Read only off, or let it work in the open TEKSO window, it can change and save documents directly. In text documents you can ask for tracked changes and accept or reject them.

- TEKSO asks for passwords in its own window and does not send what you type there to the AI. Do not give passwords to the assistant.
- A standalone `tekso-mcp` server and a `.mcpb` package are available for Claude Desktop.
- AI can be wrong. Check what it changed.

## Your files stay yours

- No account.
- No cloud.
- No telemetry.
- The app asks GitHub whether there is a newer version (no documents or personal data are sent; GitHub sees your IP address). You can turn this off.
- Files stay on your computer unless you give them to an AI assistant of your choice. They are then processed by that provider under its own terms.
- Downloading from GitHub is subject to GitHub's terms (for example, your IP address is visible to GitHub). GitHub counts file downloads.

## Coming next

These are plans, not promises, and they have no dates.

- **People:** store people and companies locally and insert their details while you type, with `/` or `@`, like code autocomplete. ID numbers never go to the AI.
- **A deadline calendar.**
- **Helpers for Bulgarian institution filings:** TEKSO prepares the file, the human signs and submits.
- **A polished new interface** and the TEKSO visual identity.

## Preview and price, honestly

TEKSO is **available in preview**.

A paid version is planned; its price is not set yet. We will announce it at least **30 days** before it starts, and nothing will be charged without your explicit consent. An installed preview version, including the earliest ones, does not become paid retroactively. Details: [EULA](EULA.md), section 4.

As a preview, the app may contain bugs. Keep backups of your important files. Compatibility with Microsoft Office is best effort, and complex documents may look different. For QES, the legal effect of a signature depends on your certificate provider, your card and the validity of your certificate. TEKSO is a tool, not legal advice.

## Not in the preview yet

- No real-time collaboration. This is by design: TEKSO is local.
- No macros. They are preserved in files, but not run.
- No screen-reader support yet.
- Arabic text in PDF/A is limited.

## Download and install

Installers (Windows and macOS) are in the **Releases** section of this page.

- System requirements: Windows 10 or later (64-bit), macOS 12 or later.
- Checksums (SHA-256): published with each release.
- Preview installers are **not code-signed**. Windows SmartScreen and macOS Gatekeeper may show a warning on first launch.

### First launch of the unsigned preview

Code signing will come with the paid version. Until then, your system asks once:

- **macOS:** open TEKSO; when macOS says it cannot verify the developer, click **Done**. Then open **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to TEKSO. Confirm once more. From then on it opens normally.
- **Windows:** when the blue **Windows protected your PC** window appears, click **More info**, then **Run anyway**.

Download only from the **Releases** page of this repository and compare the SHA-256 checksum published with the release.

## Documentation

Install, first steps, AI setup, privacy and FAQ: [docs](docs/README.md).

## Feedback

Bugs and ideas: **Issues** tab. Do not post personal or confidential documents in public messages.

## Security

If you find a vulnerability, do not post it in Issues. Write to security@tekso.app.

## License

TEKSO is not open source software. Use is governed by the [EULA](EULA.md). The open-source components TEKSO uses, and their licenses, are listed in [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md). This repository contains only installers, documentation and license texts. The source code is not public.

## Contact

hello@tekso.app · https://tekso.app

---

<a id="bulgarian"></a>

# TEKSO на български

[English above](#tekso)

**Едно приложение за документите, които вече имаш. Текст, таблици, презентации и PDF. Без акаунт, без облак, без купчина абонаменти.**

Офис работата не бива да значи различно приложение, различна сметка и различен вход за всеки вид файл. TEKSO отваря формати, които хората вече ползват (файлове на Word, Excel, PowerPoint, PDF и OpenDocument, и други), в едно малко приложение за компютъра. Файловете остават на твоя компютър. Помощта от AI е по избор и ти решаваш какво му позволяваш. Налично в preview. Планираме платена версия; цената ѝ още не е определена.

*Направено от един човек във Варна.*

## Защо TEKSO

- **Едно приложение, не пакет от сметки.** Текст, таблици, презентации и PDF на едно място, а не в отделни приложения с отделни цени.
- **Твоите формати, не нашите.** Отваряй и записвай `.docx`, `.xlsx` и `.pptx`. Отваряй и `.odt`, `.ods` и `.odp` (`.odt` се записва обратно като `.odt`). Няма какво да се преобразува и никого не трябва да питаш. Пълният списък е в «Файлови формати» по-долу.
- **Файловете остават твои.** Без акаунт. Без облак. Без телеметрия. Файловете напускат компютъра само ако сам ги дадеш на AI по свой избор. Приложението пита GitHub за нови версии и това може да се изключи.
- **AI при твоите условия.** AI е по избор и е изключен, докато не го включиш. Парола или PIN, въведени в собствения прозорец на TEKSO, не се изпращат на AI.
- **Сериозен PDF.** Редактиране, формуляри, PDF/A и достъпен PDF/UA (и двата проверени с veraPDF), и подпис с квалифициран електронен подпис (КЕП) от смарт карта.

## Файлови формати

Какво приложението отваря и записва, сверено с кода на текущата предварителна версия:

| Вид | Отваря | Записва |
|---|---|---|
| Текст | `.docx`, `.odt`, `.doc`, `.rtf`, `.md`, `.txt`, `.html` | `.docx`; `.odt` се записва обратно като `.odt`. Файл `.doc`, `.rtf`, `.md`, `.txt` или `.html` се внася и после се записва като нов `.docx` |
| Таблици | `.xlsx` (и `.xlsm`), `.xls`, `.xlsb`, `.ods`, `.csv`, `.tsv` | `.xlsx`. Останалите формати се внасят и се записват като `.xlsx` |
| Презентации | `.pptx`, `.odp` | `.pptx`. Файл `.odp` се превръща в `.pptx` при отварянето |
| PDF | `.pdf` | `.pdf` |
| Публикации | `.opub`, `.obook` | същите |

Износ (копие в друг формат):

- Текст: `.txt`, `.md`, `.html`, `.rtf`, `.odt`, `.doc` (ограничен), `.epub` и PDF (също PDF/A и PDF/X-4).
- Таблици: `.ods`, `.csv`, `.tsv`, `.html`, XML таблица 2003, DIF, SYLK, текст с фиксирана ширина и PDF.
- Презентации: PDF, SVG, HTML и контур като Markdown или чист текст. Запис като `.odp` има за AI асистент през инструмента `presentation_save_as`, не от менюто «Файл».

Не се поддържа: отваряне на `.epub` (само износ). SYLK, DIF и XML 2003 са само износ, а внос на `.dbf` има само за AI асистент, не от **Open**. Файловете от други програми може да загубят възможности при превръщането, а приложението показва какво е загубено. Съвместимостта е по най-добро усилие.

## Какво прави днес

| Искаш да | TEKSO ти дава |
|---|---|
| Пишеш | Текстови документи: отваря и записва `.docx` |
| Смяташ | Таблици: отваря и записва `.xlsx`, с формули, диаграми и обобщени таблици |
| Представяш | Презентации: отваря и записва `.pptx`, с шаблони, елементи, анимации и изглед на докладчика |
| Отвориш други формати | OpenDocument (`.odt`, `.ods`, `.odp`), по-стари файлове на Word и Excel и чист текст. Виж «Файлови формати» |
| Издаваш | Публикации и книги в нашите формати `.opub` и `.obook` |
| Работиш с PDF | Редактиране, формуляри и заличаване |
| Архив и достъпност | PDF/A и тагване за достъпност (PDF/UA), и двете валидирани с veraPDF |
| Подпишеш | Квалифициран електронен подпис (КЕП) от смарт карта |
| Ползваш AI | Асистент като Claude работи с документите ти през MCP (Model Context Protocol) |

Работи на macOS 12+ и Windows 10+ (64-битов).

## Модули

Допълнителните функции са събрани в модули, които включваш и изключваш от **Настройки → Модули**. Те са част от приложението и работят на твоя компютър. В preview всичко е отворено и няма лицензни ключове; някои модули по-късно може да станат платени.

- **Бланки:** договори, оферти за имоти и протоколи, попълвани от формуляр. Бланките са чернови и не са сверени с официални източници.
- **Фирмен стил:** твоето лого, цветове, шрифтове и фирмени данни, приложени с едно действие.
- **За писатели:** шаблон за роман (A5) и **Тих режим**, спокоен изглед за писане, в който редът, на който пишеш, стои на едно място.
- **За учители:** грамоти, контролни с ключ, списъци на класа с проверка на отсъствията и покани за родителска среща, на английски или български. Проверяваш всяко име, преди да се създаде нещо.

## AI при твоите условия

Свържи AI асистент, например Claude, и му дай да работи по документите ти през MCP. Той чете, пише чернови и редактира. AI е по избор. В Claude Desktop, когато работи с папка, тръгва само за четене: чете файловете, но не може да ги записва. Ако изключиш „Read only“ или го пуснеш да работи в отворения прозорец на TEKSO, той може да променя и записва документите направо. В текстовите документи можеш да поискаш проследени промени и да ги приемеш или отхвърлиш.

- TEKSO иска паролите в собствен прозорец и не изпраща на AI въведеното там. Не давай пароли на асистента.
- Налични са самостоятелен сървър `tekso-mcp` и пакет `.mcpb` за Claude Desktop.
- AI може да греши. Проверявай какво е променил.

## Файловете остават твои

- Без акаунт.
- Без облак.
- Без телеметрия.
- Приложението пита GitHub има ли по-нова версия (не се пращат документи и лични данни; GitHub вижда IP адреса ти). Можеш да го изключиш.
- Файловете остават на компютъра ти, освен ако сам не ги дадеш на AI асистент по твой избор. Тогава те се обработват от доставчика му по неговите условия.
- Изтеглянето от GitHub подлежи на условията на GitHub (например IP адресът ти е видим за GitHub). GitHub брои изтеглянията на файловете.

## Предстои

Това са планове, не обещания, и нямат срокове.

- **Хора:** пази локално хора и фирми и вмъквай данните им, докато пишеш, с `/` или `@`, като автодописване в код. ЕГН и номера на документи никога не отиват към AI.
- **Календар на сроковете.**
- **Помощници за подаване към български институции:** TEKSO подготвя файла, човекът подписва и подава.
- **Изчистен нов интерфейс** и визуалната идентичност на TEKSO.

## Preview и цена, честно

TEKSO е **наличен в preview**.

Планираме платена версия; цената ѝ още не е определена. Ще я обявим най-малко **30 дни** преди да започне и няма да се таксува нищо без твоето изрично съгласие. Инсталирана предварителна версия, включително най-ранните, не става платена със задна дата. Подробности: [EULA](EULA.md), т. 4.

Като предварителна версия, приложението може да съдържа грешки. Прави си копия на важните файлове. Съвместимостта с Microsoft Office е по най-добро усилие и сложни документи може да изглеждат различно. При КЕП правната сила на подписа зависи от твоя удостоверител, картата и валидността на сертификата. TEKSO е инструмент, не правен съвет.

## Още го няма в preview

- Няма съвместна работа в реално време. Това е нарочно: TEKSO е локално.
- Няма макроси. Запазват се във файловете, но не се изпълняват.
- Още няма поддръжка за екранни четци.
- Арабският текст в PDF/A е ограничен.

## Изтегляне и инсталиране

Инсталаторите (Windows и macOS) са в раздела **Releases** на тази страница.

- Системни изисквания: Windows 10 или по-нов (64-битов), macOS 12 или по-нов.
- Контролни суми (SHA-256): публикуват се към всяко издание.
- Инсталаторите на предварителната версия **не са подписани** със сертификат. Windows SmartScreen и macOS Gatekeeper може да покажат предупреждение при първото отваряне.

### Първо отваряне на неподписаната предварителна версия

Подписът ще дойде с платената версия. Дотогава системата пита веднъж:

- **macOS:** отвори TEKSO; когато macOS каже, че не може да провери разработчика, натисни **Done**. После отвори **System Settings → Privacy & Security**, слез надолу и натисни **Open Anyway** до TEKSO. Потвърди още веднъж. След това се отваря нормално.
- **Windows:** когато се появи синият прозорец **Windows protected your PC**, натисни **More info**, после **Run anyway**.

Теглете само от раздела **Releases** на това хранилище и сравнете контролната сума SHA-256, публикувана към изданието.

## Документация

Инсталиране, първи стъпки, AI, поверителност и въпроси: [docs](docs/bg/README.md).

## Обратна връзка

Грешки и идеи: раздел **Issues**. Не публикувай лични или поверителни документи в публични съобщения.

## Сигурност

Откри ли уязвимост, не я публикувай в Issues. Пиши на security@tekso.app.

## Лиценз

TEKSO не е софтуер с отворен код. Ползването е по [EULA](EULA.md). Компонентите с отворен код, които TEKSO ползва, и техните лицензи са в [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md). Това хранилище съдържа само инсталатори, документация и лицензни текстове. Изходният код не е публичен.

## Контакт

hello@tekso.app · https://tekso.app
