import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import markdownItAttrs from "markdown-it-attrs";
import markdownIt from 'markdown-it';
import { rolldown } from "rolldown"
import { outdent } from "outdent";

const markdownLibrary = markdownIt({
	html: true,
	breaks: true,
	linkify: true,
})

markdownLibrary.use(markdownItAttrs)

const markdownShortcode = (children) => {
  const content = markdownLibrary.render(children);
  return outdent`<div>${content}</div>`;
};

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

  eleventyConfig.setLibrary("md", markdownLibrary);

  eleventyConfig.addPairedShortcode(`markdown`, markdownShortcode)
};

// This named export is optional
export const config = {
  dir: {
    input: "demo/docs"
  },
  markdownTemplateEngine: "njk",
};
