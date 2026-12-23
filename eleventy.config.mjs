import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import markdownItAttrs from "markdown-it-attrs";

export default async function(eleventyConfig) {
  eleventyConfig.addPlugin(eleventyNavigationPlugin)

  eleventyConfig.addWatchTarget("./src");
  eleventyConfig.addPassthroughCopy("demo/docs/**/*.js")
  eleventyConfig.addPassthroughCopy("demo/docs/**/*.css")

  eleventyConfig.amendLibrary("md", (mdLib) => mdLib.use(markdownItAttrs) )
};

// This named export is optional
export const config = {
  dir: {
    input: "demo/docs"
  },
  markdownTemplateEngine: "njk",
};
