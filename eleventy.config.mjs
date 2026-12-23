import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
export default async function(eleventyConfig) {
  eleventyConfig.addPlugin(eleventyNavigationPlugin)

  eleventyConfig.addWatchTarget("./src");
  eleventyConfig.addPassthroughCopy("demo/docs/*.js")
  eleventyConfig.addPassthroughCopy("demo/docs/*.css")
};

// This named export is optional
export const config = {
  dir: {
    input: "demo/docs"
  },
  markdownTemplateEngine: "njk",
};
