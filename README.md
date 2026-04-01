# Alfred OCR

An Alfred workflow that extracts text from images on your clipboard using macOS Vision framework.

## Usage

1. Copy an image to your clipboard (e.g., screenshot with ⌘⇧4)
2. Open Alfred and type `ocr`
3. Hit Enter — the recognized text is copied to your clipboard

## Installation

Download or clone this repo, then symlink it into your Alfred workflows directory:

```sh
ln -s /path/to/alfred-ocr ~/Library/Application\ Support/Alfred/Alfred.alfredpreferences/workflows/alfred-ocr
```

> If you use Dropbox sync for Alfred, adjust the path accordingly.

After linking, open Alfred Preferences → Workflows → OCR Clipboard and set the keyword trigger's argument to "No Argument".

## Requirements

- macOS (uses the built-in Vision framework — no external dependencies)
- Alfred with Powerpack

## How it works

The workflow runs a JXA (JavaScript for Automation) script that:

1. Reads the image from the system clipboard
2. Passes it to Apple's Vision framework for text recognition
3. Outputs the recognized text, which Alfred copies to your clipboard

## License

MIT
