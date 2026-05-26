# Zotero AI Referencing Plugin

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![Status](https://img.shields.io/badge/status-beta-orange)
![License](https://img.shields.io/badge/license-MIT-green)

Public release repository for the Zotero AI Referencing Plugin.

A Zotero plugin for extracting AI conversation metadata and prompts from saved AI chat snapshots.

## Features

- Detect AI conversation snapshots saved in Zotero
- Extract canonical AI conversation URLs
- Extract user prompts from HTML snapshots
- Scan Zotero collections/subcollections
- Generate AI usage disclosure metadata
- Prepare structured prompt summaries for academic referencing

## Supported Platforms

- ChatGPT
- Claude
- Gemini
- Grammarly (planned)
- Microsoft Copilot (planned)

## Current Capabilities

- Zotero 9 plugin integration
- Collection scanning
- HTML attachment detection
- Prompt extraction
- Canonical URL extraction

## Development

### Install Dependencies

```bash
npm install
```

### Start Development Mode

## Development Setup

Development mode requires a local Zotero installation.

Create a `.env` file:

```env
ZOTERO_PLUGIN_ZOTERO_BIN_PATH=C:\Program Files\Zotero\zotero.exe
```

Then run:

```bash
npm run start
```

### Build Plugin

```bash
npm run build
```

## Development Environment

The plugin uses:

- TypeScript
- Zotero Plugin Template
- Zotero 9
- Local HTML parsing

### User Guide

Installation:

1. Open Zotero
2. Go to:
   ```text
   Tools → Plugins
   ```
3. Click the gear icon
4. Select:
   ```text
   Install Plugin From File...
   ```
5. Choose the `.xpi`
6. Restart Zotero

Plugin usage in Zotero:

- Right-click a single item
- OR right-click a collection

Then select:

```text
Process AI references
```

The plugin will:

- Extract prompts
- Update metadata
- Add AI reference information
- Create prompt notes

If a mismatch is detected:

- The item is skipped
- A warning note is added
- Existing metadata is preserved

## Disclaimer

This plugin was developed with assistance from ChatGPT during design, coding and documentation.

The plugin performs local snapshot parsing and metadata extraction, and significant effort has been taken to support reliable and transparent operation across supported AI platforms.

However, AI platforms and browser snapshots can change over time. Users should review extracted prompts, metadata and generated references, and apply their own judgement before use in research or publications.

## Versions

This plugin is currently in beta development (`0.x` release series).

Features and workflows may continue to evolve as additional AI platforms and citation workflows are supported.


## License

MIT License
