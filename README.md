# Valeria Vicente Vásquez — Portfolio

Static portfolio site for GitHub Pages. No build step, no framework.

## Edit content
Everything you see on the site lives in **`assets/js/content.js`**:

| Name | Hex | Use |
|---|---|---|
| White | `#FFFFFF` | Background |
| Black | `#000000` | Text, lines, footer and dark backgrounds |
| Mint | `#D7FFED` | Highlight: words, text boxes, hover |

Type: Inter Tight (display/body, tight tracking), Newsreader italic (questions, quotes), IBM Plex Mono (case-file labels, data).

## Publish
Settings → Pages → Source: *Deploy from a branch* → `main` / root.

## Photo carousel in a case file

Add a `gallery` list to any investigation in `assets/js/content.js`. With two or more photos the case file shows a swipeable carousel; without it, the single `image` is shown.

```js
gallery: [
  { src: "assets/img/huaylillas.jpg", caption: "Short caption.", credit: "Photo: Alessandra Rozas / Mongabay Latam" },
  { src: "assets/img/huaylillas-2.jpg", caption: "Another caption." },
],
```
