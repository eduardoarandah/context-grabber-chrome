# Chrome Web Store listing

## Store listing

- **Name** (from the manifest): Context Grabber
- **Summary** (from the manifest): Copy the selection, as text or HTML, together with the page URL.
- **Category**: Developer Tools
- **Language**: English
- **Homepage URL**: https://eduardoarandah.github.io/context-grabber-chrome/
- **Support URL**: https://github.com/eduardoarandah/context-grabber-chrome/issues
- **Mature content**: No
- **Screenshots**: `screenshot-1.png`, `screenshot-2.png`, `screenshot-3.png`
- **Small promo tile**: `promo-440x280.png`

### Description

```
Copy what you selected on a page together with the URL it came from, ready to paste into an AI chat, a bug report or your notes.

HOW IT WORKS

1. Select something on a page.
2. Right-click and open Context Grabber.
3. Choose "Copy as text context" or "Copy as HTML context".
4. Paste it wherever you need it.

Your clipboard gets the page URL, followed by the selection inside a Markdown code block.

TEXT OR HTML

• Text is enough for paragraphs, messages and lists.
• HTML keeps the tags, classes and links, which helps with tables, forms and layout problems.

DETAILS

• Select a few rows of a table and they still come inside their table tag.
• If the selection already contains a code block, the surrounding block adapts so it doesn't break.
• Text selected inside inputs and text areas works too.

PRIVACY

The extension reads your selection only when you click one of its two options, and writes the result to your clipboard. It has no server, no analytics and no ads, and it does not store or send your data.

LIMITATIONS

In the PDF viewer, Chrome's own pages and frames from other sites, only text can be copied, and without line breaks.

Open source: https://github.com/eduardoarandah/context-grabber-chrome
```

## Privacy

**Single purpose**

> Copy the content the user selected on a web page, as text or HTML, together with the page URL, to the clipboard.

**Permission justifications**

- `activeTab`: Gives temporary access to the current tab when the user clicks one of the extension's context menu options, so it can read the selection and the page URL. It avoids requesting access to all sites.
- `clipboardWrite`: Writes the page URL and the selected content to the clipboard, which is the extension's only output.
- `contextMenus`: Adds "Copy as text context" and "Copy as HTML context" to the right-click menu shown on selected content. This is the extension's only user interface.
- `scripting`: Runs a function bundled with the extension in the current tab to read the user's selection as text or HTML. It runs only after the user clicks a menu option.

**Remote code**: No, I am not using remote code.

**Data usage**: check "Website content" only, then check the three certifications.

**Privacy policy URL**: https://eduardoarandah.github.io/context-grabber-chrome/privacy.html

## Distribution

- **Payment**: Free of charge
- **Visibility**: Public
- **Regions**: All regions
