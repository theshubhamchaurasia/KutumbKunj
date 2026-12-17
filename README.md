# Kutumb Kunj

Static site for Kutumb Kunj Homestay. GitHub Pages serves the committed `index.html`
and generated `css/style.css` directly; no build step is needed when publishing.

## Updating styles

The Tailwind source is in `css/input.css`, and the class configuration is in
`tailwind.config.js`. After changing utility classes or style sources, regenerate
the production stylesheet:

```sh
npm ci
npm run build
```

Commit the generated `css/style.css` along with the source changes so GitHub Pages
serves the updated stylesheet.

## Property media

Add the property photos as `assets/images/hero.jpg`, `ac-room.jpg`,
`non-ac-room.jpg`, `living-dining.jpg`, and `parking.jpg`. The page uses a local
placeholder until those files are added. The video tour also needs
`assets/videos/walkthrough.mp4`.