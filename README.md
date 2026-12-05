# Night Camp — Developer Portfolio

A static portfolio website built with HTML, CSS, and vanilla JavaScript.

## Project structure

```text
night-camp-portfolio/
├── index.html                 # Page structure and content
├── css/
│   └── styles.css             # Layout, colors, responsive and pixel-art styling
├── js/
│   ├── main.js                # Navigation, skill accordions, and page interactions
│   └── music.js               # Background music and volume controls
└── assets/
    ├── audio/
    │   └── background-music.m4a
    └── images/
        └── forest-background.webp
```

## Run locally

1. Extract the ZIP archive.
2. Open the extracted folder in Visual Studio Code.
3. Open `index.html`.
4. Start Live Server (right-click `index.html` → **Open with Live Server**).

Keep the `assets`, `css`, and `js` folders next to `index.html`. The relative file paths depend on this structure.

## Where to make changes

- Text and section content: `index.html`
- Visual design and responsive layout: `css/styles.css`
- Navigation and interactive content: `js/main.js`
- Audio playback and volume behavior: `js/music.js`

## Notes

- No framework or build step is required.
- Background music starts after the visitor's first click or keyboard interaction because browsers restrict audible autoplay.
- Contact links are regular email and external profile links.


## Contact links
The Email, LinkedIn, and GitHub links in the Contact section copy their displayed
address/URL when clicked, while retaining their normal mail/open behavior.

## Music behavior
Music starts after the visitor's first click or keyboard interaction. If the
visitor switches it off, it stays off until they switch it on manually.
