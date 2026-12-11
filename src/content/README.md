# Content

This directory contains Markdown content managed through Astro content collections.

## Collections

- `legal/` contains the Imprint, Privacy and Accessibility documents.

Each Markdown file has frontmatter validated by `src/content.config.ts`. The page routes in `src/pages/` load and render these entries as static pages at build time.

To add another document:

1. Add a Markdown file to the appropriate collection folder.
2. Include the required frontmatter fields from the collection schema.
3. Add or update a route when the document should be reachable from the website.

Legal files currently contain clearly marked draft placeholders and must be reviewed before publication.
