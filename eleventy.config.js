import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  // Markdown: allow HTML, and keep single line breaks
  eleventyConfig.setLibrary("md", markdownIt({ html: true, breaks: true }));

  // Files copied straight to the site
  eleventyConfig.addPassthroughCopy({
    "src/Images": "Images",
    "src/style.css": "style.css",
    "src/_redirects": "_redirects",
    "src/filter.js": "filter.js",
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

  // Every tag used by an item, once each, A–Z, for the filter buttons.
  // "Web art" and "web art" count as the same tag; the first spelling found wins.
  eleventyConfig.addCollection("tagList", (api) => {
    const tags = {};
    for (const item of api.getFilteredByGlob("src/items/*.md")) {
      for (const tag of item.data.tags || []) {
        const key = tag.toLowerCase();
        if (!tags[key]) tags[key] = tag;
      }
    }
    return Object.values(tags).sort((a, b) => a.localeCompare(b));
  });

  // Every page uses base.njk, so about.md doesn't need a layout line
  // (it gets edited in Pages CMS)
  eleventyConfig.addGlobalData("layout", "base.njk");

  // for the footer copyright
  eleventyConfig.addGlobalData("year", new Date().getFullYear());

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
