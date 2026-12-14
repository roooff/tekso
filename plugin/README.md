# TEKSO plugin for Claude

Lets Claude create, read and edit documents (.docx, .odt), spreadsheets (.xlsx, CSV), presentations (.pptx) and PDF files on your computer, using the TEKSO office suite.

## What you need

TEKSO 0.9.8 or newer, installed from https://tekso.app (macOS on Apple silicon, or Windows). This plugin contains no program of its own: it starts the TEKSO app you installed, without a window.

## Settings

- **Allowed folders**: TEKSO cannot touch files outside them. By default: Documents, Downloads and Desktop.
- **Read only**: on by default. Turn it off to let Claude save files.

## Privacy

The server runs on your computer and sends nothing over the network. What Claude reads through it becomes part of your conversation with Claude, like any other file you share. TEKSO cannot sign documents through this plugin, and passwords are never asked for in the chat.
