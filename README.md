# Context Grabber

A Chrome extension that copies the selection together with the page URL, ready to paste as context.

https://github.com/user-attachments/assets/a8d76f30-67ad-4ac0-b8bb-23d9ffa159bf

**[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/context-grabber/njfhbdeegamiblldkohplngheebhdbnp)**

[Homepage](https://eduardoarandah.github.io/context-grabber-chrome/) · [Privacy policy](https://eduardoarandah.github.io/context-grabber-chrome/privacy.html)

Select something on a page, right-click and choose **Context Grabber**:

- **Copy as text context**: copies the selected text.
- **Copy as HTML context**: copies the HTML of the selection.

The result looks like this:

````
http://localhost:8000/almacen
```
selected content
```
````

## Installation

Install it from the [Chrome Web Store](https://chromewebstore.google.com/detail/context-grabber/njfhbdeegamiblldkohplngheebhdbnp).

To run it from source instead:

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and choose this folder.

Requires Chrome 157 or later.

## Limitations

- In the PDF viewer, `chrome://` pages and cross-origin iframes, only text can be copied, and without line breaks.

## Packaging for the Chrome Web Store

Raise `version` in `manifest.json`, then run:

```sh
rm -f context-grabber.zip && zip -r context-grabber.zip manifest.json background.js icons -x '*.DS_Store'
```

The listing text and images are in `store/`.
