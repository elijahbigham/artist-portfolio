# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Portfolio projects

Define works, projects, and pages in `src/worksData.ts`. A project has a unique
`slug`, title, cover image, and an ordered list of works. Each page in
`portfolioPages` has a slug, label, layout, and ordered `items` list containing
any combination of projects and individual works. Reference the same work in
multiple pages or projects when needed. The home page uses the Fine Arts page.

Project covers link to `/projects/<slug>`, where the project's works appear;
individual works link directly to `/works/<slug>`. Works on project pages also
link to their own detail pages, which show the largest available image. The
`unlistedWorks` list preserves detail URLs for works not displayed on any page
or in a project.

`PortfolioPage` accepts an `items` list, an optional title, and either a
`masonry` (default) or `grid` layout. Work thumbnails use the smallest
available image (small, then medium, then large).

The root `vercel.json` rewrites direct requests to the app so React Router can
handle category, project, and work URLs.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
