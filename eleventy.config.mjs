import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import markdownItAttrs from "markdown-it-attrs";
import markdownIt from 'markdown-it';
import { rolldown } from "rolldown"

async function buildJS() {
  const bundle = await rolldown({
    input: {
      "app": "demo/docs/scripts/app.js",
      "polyfills": "demo/docs/scripts/polyfills.js"
    },
  })

  await bundle.write({format: 'esm', dir: "_site"})
}

export default async function (eleventyConfig) {
  eleventyConfig.on("eleventy.before", async ({ directories, runMode, outputMode }) => {
    await buildJS()
  });

  eleventyConfig.addPlugin(eleventyNavigationPlugin)

  eleventyConfig.addWatchTarget("./src");
  eleventyConfig.addPassthroughCopy("demo/docs/**/*.css")

  let options = {
		html: true,
		breaks: true,
		linkify: true,
	};

	eleventyConfig.setLibrary("md", markdownIt(options));
  eleventyConfig.amendLibrary("md", (mdLib) => mdLib.use(markdownItAttrs) )
};

// This named export is optional
export const config = {
  dir: {
    input: "demo/docs"
  },
  markdownTemplateEngine: "njk",
};
