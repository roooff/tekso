# TEKSO plugin for Claude

Lets Claude create, read and edit documents (.docx, .odt), spreadsheets (.xlsx, CSV), presentations (.pptx) and PDF files on your computer, using the TEKSO office suite.

## What you need

TEKSO 0.9.8 or newer, installed from https://tekso.app (macOS on Apple silicon, or Windows). This plugin contains no program of its own: it starts the TEKSO app you installed, without a window.

## Settings

- **Allowed folders**: TEKSO cannot touch files outside them. By default: Documents, Downloads and Desktop.
- **Read only**: on by default. Turn it off to let Claude save files.

## Skills

The plugin includes four skills that Claude uses when your request fits them:

- **blanks**: fill a ready blank from the TEKSO library. Missing data is asked for, never invented.
- **mail-merge**: one letter, envelope or PDF per record from a template and a table.
- **tracked-changes-review**: list tracked changes, compare two versions, suggest edits as tracked changes.
- **pdf-forms**: read, detect and fill PDF form fields, one form or one per table row.

Saving needs the **Read only** setting turned off. Results are drafts for you to check.

## Privacy

The server runs on your computer and sends nothing over the network. What Claude reads through it becomes part of your conversation with Claude, like any other file you share. TEKSO cannot sign documents through this plugin, and passwords are never asked for in the chat.

## Install in Claude Code

Add the TEKSO marketplace, then install the plugin from it:

```bash
claude plugin marketplace add roooff/tekso
claude plugin install tekso@tekso
```

The first part is the marketplace name (`tekso`), the part after `@` is the marketplace the plugin comes from.

## Install in Cowork or Claude Desktop

1. Open Claude Desktop and go to **Customize**, then **Plugins**.
2. Add the marketplace either by its address (`roooff/tekso` on GitHub) or by uploading a zip of the plugin folder.
3. Install **TEKSO** from the marketplace and turn it on.

Make sure TEKSO 0.9.8 or newer is installed first. Use Cowork for this: the plain Chat tab in Claude Desktop does not run local MCP servers.

## Manual install with an .mcpb file

If you prefer not to use the marketplace, download the `.mcpb` file for TEKSO from the release page at https://github.com/roooff/tekso, then open it with Claude Desktop (or go to **Settings**, then **Extensions**, and choose **Install Extension**). Set the allowed folders and the read-only option when asked.

## Manual install with an MCP server entry

You can also add the server yourself in your Claude Desktop configuration file or in a project `.mcp.json`. Replace the path with the location of the `tekso-mcp` program that comes with your TEKSO installation:

```json
{
  "mcpServers": {
    "tekso": {
      "command": "/path/to/tekso-mcp",
      "args": [],
      "env": {
        "TEKSO_MCP_ROOTS": "/Users/you/Documents:/Users/you/Downloads",
        "TEKSO_MCP_READONLY": "true"
      }
    }
  }
}
```

`TEKSO_MCP_ROOTS` lists the allowed folders separated by `:` on macOS (`;` on Windows). `TEKSO_MCP_READONLY` set to `true` means nothing can be saved. Restart Claude after you change the file.
