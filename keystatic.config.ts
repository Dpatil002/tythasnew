import { config, collection, fields } from "@keystatic/core";
import { block } from "@keystatic/core/content-components";
import { createElement as h } from "react";

export const CATEGORIES = [
  { label: "AI Search", value: "AI Search" },
  { label: "Websites", value: "Websites" },
  { label: "Founders", value: "Founders" },
  { label: "SEO", value: "SEO" },
  { label: "Ads", value: "Ads" },
  { label: "Design", value: "Design" },
  { label: "Automation", value: "Automation" },
  { label: "Growth", value: "Growth" },
] as const;

/**
 * Blog CMS. Editors open /keystatic on the live site, sign in with GitHub and publish.
 * Every save is committed to the GitHub repo, which redeploys the site.
 */
export default config({
  // GitHub mode turns on once the Keystatic GitHub App env vars are set in Vercel (see README).
  // Until then (and always in local development) posts are read and saved as local files.
  storage:
    process.env.NODE_ENV !== "development" && process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
      ? { kind: "github", repo: { owner: "Dpatil002", name: "tythasnew" } }
      : { kind: "local" },
  ui: {
    brand: { name: "Tythas Blog" },
  },
  collections: {
    authors: collection({
      label: "Authors",
      slugField: "name",
      path: "content/authors/*",
      format: { data: "yaml" },
      columns: ["name", "role"],
      schema: {
        name: fields.slug({
          name: { label: "Name", validation: { isRequired: true } },
          slug: { label: "URL slug", description: "Becomes tythas.com/author/<slug>" },
        }),
        role: fields.text({ label: "Role", description: "e.g. Founder, Tythas Digital" }),
        photo: fields.image({
          label: "Photo",
          description: "Square photo, at least 400×400.",
          directory: "public/images/authors",
          publicPath: "/images/authors/",
        }),
        shortBio: fields.text({ label: "Short bio", description: "One or two lines shown under articles.", multiline: true, validation: { length: { max: 240 } } }),
        bio: fields.text({ label: "Full bio", description: "Shown on the author page. Separate paragraphs with a blank line.", multiline: true }),
        expertise: fields.array(fields.text({ label: "Topic" }), { label: "Expertise", itemLabel: (p) => p.value }),
        linkedin: fields.url({ label: "LinkedIn URL" }),
        x: fields.url({ label: "X (Twitter) URL" }),
        website: fields.url({ label: "Website" }),
      },
    }),
    posts: collection({
      label: "Blog posts",
      slugField: "title",
      path: "content/posts/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true } },
          slug: { label: "URL slug", description: "Becomes tythas.com/blog/<slug>. Keep it short." },
        }),
        excerpt: fields.text({
          label: "Excerpt",
          description: "One or two sentences shown on blog cards and in Google results.",
          multiline: true,
          validation: { isRequired: true, length: { max: 220 } },
        }),
        category: fields.select({ label: "Category", options: [...CATEGORIES], defaultValue: "Growth" }),
        date: fields.date({ label: "Publish date", defaultValue: { kind: "today" }, validation: { isRequired: true } }),
        readMins: fields.integer({ label: "Reading time (minutes)", defaultValue: 5, validation: { min: 1, max: 60 } }),
        cover: fields.image({
          label: "Cover image (optional)",
          description: "1600×700 works best. Leave empty to use the branded gradient cover.",
          directory: "public/images/blog",
          publicPath: "/images/blog/",
        }),
        coverAlt: fields.text({ label: "Cover image description (alt text)" }),
        author: fields.relationship({ label: "Author", collection: "authors", validation: { isRequired: true } }),
        seoTitle: fields.text({ label: "SEO title (optional)", description: "Overrides the title in Google. Max ~60 characters." }),
        draft: fields.checkbox({ label: "Draft", description: "Drafts are saved but not shown on the site.", defaultValue: false }),
        content: fields.markdoc({
          label: "Article",
          options: {
            heading: [2, 3],
            image: { directory: "public/images/blog", publicPath: "/images/blog/" },
          },
          components: {
            html: block({
              label: "Custom HTML",
              description: "Paste HTML (tables, embeds, widgets). It shows on the site as real HTML, not code.",
              ContentView: ({ value }) => {
                const code = (value.code ?? "").trim();
                return code
                  ? h("pre", { style: { margin: 0, padding: 12, maxHeight: 180, overflow: "hidden", fontSize: 12, lineHeight: 1.5, whiteSpace: "pre-wrap", wordBreak: "break-all", background: "#f4f6f8", borderRadius: 6, color: "#141e26" } }, code.length > 600 ? code.slice(0, 600) + "\n…" : code)
                  : h("p", { style: { margin: 0, padding: 12, fontSize: 14, color: "#5b6068" } }, "Empty. Click Edit and paste your HTML.");
              },
              schema: {
                code: fields.text({
                  label: "HTML code",
                  description: "Paste the full HTML. <style> and <script> tags are allowed.",
                  multiline: true,
                  validation: { length: { min: 1 } },
                }),
              },
            }),
          },
        }),
      },
    }),
  },
});
