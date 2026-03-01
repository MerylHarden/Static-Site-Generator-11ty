module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("styles");
  eleventyConfig.addPassthroughCopy("images");

  eleventyConfig.addShortcode("logCallout", function (label, text) {
    return `
      <aside class="callout" aria-label="${label}">
        <div class="callout__label">${label}</div>
        <p class="callout__text">${text}</p>
      </aside>
    `;
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site",
    },
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid",
  };
};