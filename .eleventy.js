module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/css");
    return {
        dir: {
            input: "src", // source files
            output: "public", // output files
        },
        markdownTemplateEngine: "njk",
    };
};