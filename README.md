<img
    src="https://raw.githubusercontent.com/VoceCertificado/txtcolor/main/images/icon.png"
    alt="TXT Color"
    width="120"
    height="120"
  />

# TXT Color

  [![Open VSX](https://img.shields.io/badge/Open%20VSX-TXT%20Color-blue)](https://open-vsx.org/extension/VoceCertificado/txt-color)
  [![Visual Studio Marketplace](https://img.shields.io/badge/VS%20Marketplace-TXT%20Color-blue)](https://marketplace.visualstudio.com/items?itemName=VoceCertificado.txt-color)

  A beautiful color highlighting extension for plain text and configuration-style files, compatible with VS Code, Kiro, and other VS Code-based IDEs.

## Features

- Highlights headings, uppercase titles and `[section]` blocks.
- Highlights comments, list-style lines and key/value pairs.
- Highlights URLs, emails, numbers, dates, timestamps and boolean values.
- Highlights log severity lines (`ERROR`, `WARN`, `SUCCESS`, etc.) with distinct colors for the whole line.
- Highlights inline keywords: `TODO`, `FIXME`, `NOTE`, `INFO`, `DEBUG`.
- Highlights boolean constants: `true`, `false`, `yes`, `no`, `on`, `off` (case-insensitive).
- Adds basic folding support — see [Folding](#folding) section below.
- Adds basic auto-closing pairs for brackets, quotes, backticks and guillemets.

## Supported file extensions

TXT Color is useful for notes, logs, environment files, configuration files, and simple structured text.

`.txt`, `.log`, `.ini`, `.conf`, `.cfg`, `.env`, `.properties`, `.toml`, `.editorconfig`, `.gitconfig`

## Folding

Sections can be folded using explicit markers:

```
Section My Section Title
  press the tab ...
  add your content ...
  and keep going ...
  closing the last line with `---`
---
```

`[section]` headers also act as folding start markers. `Section`, `Region` and `Step` markers accept any capitalization. A `---` line closes the fold.

## Examples

The [TXT Color examples file](examples/txt-color-examples.txt) contains sample lines for each highlighting and folding feature. Open it in VS Code to explore the extension's behavior.

## Screenshots

### Light+ theme

TXT Color applied to a `.txt` file using the Light+ IDE theme.

![TXT Color applied to a TXT file using the Light+ IDE theme](https://raw.githubusercontent.com/VoceCertificado/txtcolor/main/images/txt-color-light-theme.png)

### Dark+ theme

TXT Color applied to a `.txt` file using the Dark+ IDE theme.

![TXT Color applied to a TXT file using the Dark+ IDE theme](https://raw.githubusercontent.com/VoceCertificado/txtcolor/main/images/txt-color-dark-theme.png)
