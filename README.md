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
| `src/js/site.js` | Opens the privacy and support sections when linked to, and runs the entrance animations. |
| `src/img/download-on-the-app-store.svg` | Apple's official App Store badge. Apple's rules say it must not be altered. |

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

The site aims to meet WCAG 2.2 level AA. It has a black ground with the brand green (`#023423`) fading into it, white text and buttons, and the brand lime (`#CBFC70`) for small details only; all text is at least 4.9:1 against what is behind it. Entrance animations are switched off for visitors who ask for reduced motion. The gear display works with a keyboard and announces each change to screen readers in the same words the app speaks. Without JavaScript it shows a still picture and the same information as text.
