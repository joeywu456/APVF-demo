# APVF Simple Demo Website

This is a simple GitHub Pages website for showing APVF paper examples and tool metadata.

## Folder structure

```text
apvf-simple-site/
├── docs/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│       └── cases/
│           ├── case-recognition-lamp.png
│           ├── case-counting-curtains.png
│           └── case-measurement-mirror.png
└── README.md
```

## GitHub Pages setting

Repository → Settings → Pages → Build and deployment

- Source: Deploy from a branch
- Branch: main
- Folder: /docs

## Add a new example

1. Put the image into `docs/assets/cases/`.
2. Open `docs/script.js`.
3. Add one object into the `cases` array.

Example:

```js
{
  id: "ocr-money",
  title: "Money OCR",
  intent: "ocr",
  image: "assets/cases/case-ocr-money.png"
}
```

If you add a new intent, also add a new filter button in `docs/index.html`.
