[![Board Status](https://dev.azure.com/acmeofentity/f6a9a146-1244-45d2-8421-c4433fc4efe2/32d13ce2-4f61-416c-aa80-cfdf81ea5714/_apis/work/boardbadge/95bb75a9-7ec9-4cec-8977-7dec560ee5bc)](https://dev.azure.com/acmeofentity/f6a9a146-1244-45d2-8421-c4433fc4efe2/_boards/board/t/32d13ce2-4f61-416c-aa80-cfdf81ea5714/Microsoft.RequirementCategory)
# Irene's Quilt

[![Board Status](https://dev.azure.com/acmeofentity/f6a9a146-1244-45d2-8421-c4433fc4efe2/32d13ce2-4f61-416c-aa80-cfdf81ea5714/_apis/work/boardbadge/95bb75a9-7ec9-4cec-8977-7dec560ee5bc)](https://dev.azure.com/acmeofentity/f6a9a146-1244-45d2-8421-c4433fc4efe2/_boards/board/t/32d13ce2-4f61-416c-aa80-cfdf81ea5714/Microsoft.RequirementCategory)

A static gallery of 1,632 quilt squares. The gallery preserves their 48-by-34 arrangement; select a square to view it and its story. Search defaults to titles; select Keywords to search keywords with suggestions, or All fields to search titles, descriptions, keywords and square positions. The quilt map beneath search results shows their positions using colors matching the image borders. Select any dot to open its square, enlarge the map for easier tapping, or use arrow keys to move around it. Square navigation covers the whole quilt, while the gallery retains its search results.

The links at the top lead to the gallery, Squares list, and Squares map. The Squares list shows every metadata entry independently of the gallery search. Sort by clicking a column heading, or filter by any era; its map shows the positions of the listed squares with colors matching their Position cells and can be enlarged. Select a position in the list or a dot on the map to preview the square, then select the preview to open its details.

## Adding a story

Edit `metadata.js`. Each entry is keyed by the square's image filename without `.jpg`. For example:

```js
"row-06-column-33": {
  title: "Victor",
  description: "Uncle Victor. Fowey Harbour master. Father of Judith and Richard.",
  keywords: ["family"]
}
```

Find a square's row and column by selecting it in the gallery. Keywords are optional and appear beneath the description. Keep commas between entries. Squares without metadata remain visible.

To link to another square within a description, write `[link text](row-06-column-17)` using the target square's image filename without `.jpg`. The link opens that square in the same dialog without changing an active search. Back retraces squares visited after following a link; its history resets when you open a square from the gallery or map.

The images in `squares/` are served directly by GitHub Pages. The archive `quilt-squares-aligned.zip` contains the original, unrotated first 104 squares (columns 1–13). To preview locally, run `python3 -m http.server` in the repository and visit `http://localhost:8000/`. Publish from the root of the `main` branch in the repository's Pages settings.

## Cloudflare Pages previews

Connect the repository to Cloudflare Pages and set the build command to:

```sh
mkdir -p public/squares && cp index.html app.js metadata.js style.css public/ && cp -R squares/. public/squares/
```

Set the build output directory to `public`. The `name` in `wrangler.jsonc` must match the Cloudflare Pages project name. The Wrangler configuration becomes the source of truth for supported project settings, so incorporate any existing dashboard configuration before deploying. Pull requests can then be tested using their Cloudflare preview URLs, which are public unless protected with Cloudflare Access. The existing GitHub Pages site remains separate.
