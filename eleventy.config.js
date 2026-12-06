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

  // for the footer copyright
  eleventyConfig.addGlobalData("year", new Date().getFullYear());

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
