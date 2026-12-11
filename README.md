# Irene's Quilt

A static gallery of the 104 squares in `quilt-squares-aligned.zip`. The gallery preserves the quilt's 8-by-13 arrangement; select a square to view it and its story. Search matches titles, descriptions, keywords and square positions.

## Adding a story

Edit `metadata.js`. Each entry is keyed by the square's image filename without `.jpg`. For example:

```js
"row-03_column-02": {
  title: "Victor",
  description: "Uncle Victor. Fowey Harbour master. Father of Judith and Richard.",
  keywords: ["family"]
}
```

Find a square's row and column by selecting it in the gallery. The title, description and keywords are all searchable; keywords are optional. Keep commas between entries. Squares without metadata remain visible.

The images in `squares/` are extracted unchanged from the archive and are served directly by GitHub Pages. To preview locally, run `python3 -m http.server` in the repository and visit `http://localhost:8000/`. Publish from the root of the `main` branch in the repository's Pages settings.
