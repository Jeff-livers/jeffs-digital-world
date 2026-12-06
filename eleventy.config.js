import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  // Markdown: allow HTML, and keep single line breaks
  eleventyConfig.setLibrary("md", markdownIt({ html: true, breaks: true }));

  // Files copied straight to the site
  eleventyConfig.addPassthroughCopy({
    "src/Images": "Images",
    "src/style.css": "style.css",
    "src/_redirects": "_redirects",
  });

  // Everything Jeff made, one file per item in src/items.
  // Sorted by "order" (items without one go last), then by title A–Z.
  eleventyConfig.addCollection("items", (api) =>
    api.getFilteredByGlob("src/items/*.md").sort((a, b) => {
      const orderA = a.data.order ?? Infinity;
      const orderB = b.data.order ?? Infinity;
      if (orderA !== orderB) return orderA - orderB;
      return a.data.title.localeCompare(b.data.title);
    })
  );

  // for the footer copyright
  eleventyConfig.addGlobalData("year", new Date().getFullYear());

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
