# WhichGear website

A one-page website for WhichGear. It says what the app does and holds the privacy policy and support information that the App Store asks for.

It is built with [Eleventy](https://www.11ty.dev/) (also written 11ty), a tool that turns the files in `src/` into a finished website in `_site/`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/index.njk` | The words on the page. |
| `src/_includes/base.njk` | The frame around the page: header, links and footer. |
| `src/_data/site.json` | Details used across the page. Put the public contact email in `contactEmail`, and the App Store address in `appStoreUrl` once the app is released. |
| `src/css/site.css` | Colours, type and layout. |
| `src/js/demo.js` | The gear display that visitors can try. |

## See it on your own computer

You need [Node.js](https://nodejs.org/) 20 or later. In Terminal:

```sh
npm install
npm start
```

Then open the address Terminal shows, usually `http://localhost:8080`.

## Publishing

The `Website` workflow in `.github/workflows/website.yml` builds the site on every change. On `main` it also publishes the site with GitHub Pages, at https://karlgoldstraw.github.io/whichgear/.

The app's own code is kept in a separate, private repository.

## Accessibility

The site aims to meet WCAG 2.2 level AA. It uses the brand green (`#023423`), lime (`#CBFC70`) and black, with white body text; every text and background pairing is 11:1 or better. The gear display works with a keyboard and announces each change to screen readers in the same words the app speaks. Without JavaScript it shows a still picture and the same information as text.
