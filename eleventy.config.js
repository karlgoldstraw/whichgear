import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Rewrites links such as /css/site.css so they still work when the site
  // lives in a sub-folder, as it does on GitHub Pages (/whichgear/).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/img");
  // The typeface is served from this site, so no visitor data goes to a font service.
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2":
      "fonts/inter-latin-wght-normal.woff2",
    "node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2":
      "fonts/montserrat-latin-wght-normal.woff2",
  });

  return {
    dir: { input: "src", output: "_site" },
    // GitHub Pages tells the build which sub-folder the site is in.
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
