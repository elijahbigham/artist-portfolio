import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { createServer } from "vite";

let server;
let PortfolioPage;
let App;
let data;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
  PortfolioPage = (await server.ssrLoadModule("/src/components/PortfolioPage/PortfolioPage.tsx")).default;
  App = (await server.ssrLoadModule("/src/App.tsx")).default;
  data = await server.ssrLoadModule("/src/worksData.ts");
});

after(async () => {
  await server?.close();
});

function render(element, path = "/") {
  return renderToStaticMarkup(
    React.createElement(MemoryRouter, { initialEntries: [path] }, element),
  );
}

test("a portfolio page renders mixed items in order with their own destinations", () => {
  const project = data.projects[0];
  const work = data.fineArtsPage.items[0];
  const html = render(React.createElement(PortfolioPage, { items: [work, project] }));

  const workLink = `href="/works/${work.slug}"`;
  const projectLink = `href="/projects/${project.slug}"`;
  assert.ok(html.includes(workLink));
  assert.ok(html.includes(projectLink));
  assert.ok(html.indexOf(workLink) < html.indexOf(projectLink));
});

test("project works link to their detail pages", () => {
  const project = data.projects.find((item) => item.slug === "film-posters");
  const work = project.works.find((item) => item.slug === "yaztzee-poster");

  const projectHtml = render(React.createElement(App), `/projects/${project.slug}`);
  assert.ok(projectHtml.includes(`href="/works/${work.slug}"`));
  const workHtml = render(React.createElement(App), `/works/${work.slug}`);
  assert.ok(workHtml.includes(`alt="${work.title}"`));
  assert.ok(!workHtml.includes("Work not found"));
});

test("category routes and home render the configured items", () => {
  for (const page of data.portfolioPages) {
    const html = render(React.createElement(App), `/${page.slug}`);
    const links = [...html.matchAll(/href="\/(projects|works)\/([^"]+)"/g)]
      .map((match) => `${match[1]}:${match[2]}`);
    assert.deepEqual(
      links,
      page.items.map((item) => `${"works" in item ? "projects" : "works"}:${item.slug}`),
    );
    assert.ok(html.includes(`portfolio-grid--${page.layout}`));
  }

  const home = render(React.createElement(App));
  const fineArts = render(React.createElement(App), "/fine-arts");
  assert.deepEqual(
    [...home.matchAll(/href="\/works\/[^"]+"/g)].map((match) => match[0]),
    [...fineArts.matchAll(/href="\/works\/[^"]+"/g)].map((match) => match[0]),
  );
});

test("unlisted works retain their detail URLs", () => {
  const html = render(React.createElement(App), "/works/flax-granola-bag");
  assert.ok(html.includes('alt="Flax Granola Bag"'));
  assert.ok(!html.includes("Work not found"));
});
