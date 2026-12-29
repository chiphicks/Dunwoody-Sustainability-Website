# Dunwoody Green Guide

Events, guides, grants, businesses and ways to get involved in Dunwoody, Georgia, and nearby cities.

## How the site gets updated

1. Changes are proposed in a **pull request**, which is a set of edits waiting for approval.
2. Vercel adds a link to a private preview of the site with those edits.
3. Choosing **Merge pull request** publishes them. Until then, the live site stays the same.

You don't need to install anything to review or publish changes.

## Where things are

| To change | Edit |
| --- | --- |
| Anne's welcome and profile on the About Anne page | `content/about.md` |
| Anne's photos on the About Anne page | `public/about/` |
| Site name, contact email, Anne's social media links, list of cities | `content/site.json` |
| Events | `content/events.json` |
| Policies and grants | `content/programs.json` |
| Green businesses | `content/shops.json` |
| Groups and meetings | `content/groups.json` |
| "Who else to follow" links on Learn, and local government support on Policy & Grants | `content/links.json` |
| Articles on News & Stories | `content/articles.json` |
| Photos | `content/gallery.json`, with the photo files in `public/gallery` |
| Learn page guides | `content/guides.json` for titles and sources, `content/guides/` for the text |

The rules for each file are in [docs/content.md](docs/content.md). Every build checks them, and a build with a problem is not published.

Search engines are asked to skip the site until `launched` is set to `true` in `content/site.json`.

## Running it on your own computer (optional)

Install [Node.js](https://nodejs.org/) 20.9 or newer, then run these in the project folder:

```
npm install
npm run dev
```

Open http://localhost:3000. `npm run check` checks the content, and `npm test` tests the rules.
