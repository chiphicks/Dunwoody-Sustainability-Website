# Content rules

Never invent an event, business, law, grant, date or quote. If it can't be confirmed on a page you opened, use a placeholder or leave it out.

## Every item

- `id`: lowercase letters, numbers and dashes, never reused.
- `status`: `verified` or `placeholder`.
- `title` and `summary`: plain language, one or two sentences. Put `\n` in a title to start a new line on its card.
- Percentages use the sign: `70%`, not "70 percent". For a range, `16% to 25%`. Keep the published wording in an official title, such as a law or an article.

A verified item in any list except articles, links, the gallery, the garden spotlight and guides also needs:

- `sourceUrl`: the `https://` page that confirms it. Prefer the organizer's or agency's own page. An event's name links to it, so use the event's own page when there is one. The organizer is kept in the file for search and checking, and is not shown on the page.
- `lastChecked`: the date someone last opened that page and confirmed the details, as `YYYY-MM-DD`. The site doesn't show these dates. They are for the weekly update.

A placeholder's title starts with "Placeholder", except for guides. It has no dates, addresses or links.

## Extra fields for verified items

| File | Required | Optional |
| --- | --- | --- |
| `events.json` | `start`, `city`, `place`, `organizer` | `end` |
| `programs.json` | `level`, `kind`, `state`, `appliesTo` | `deadline`, `links` |
| `shops.json` | `category`, `city`, `address`, `website` | `address` for solar, lawn care and pickup services, which come to you; `links`, `logo`, `bCorpUrl`, `facebook`, `instagram` |
| `groups.json` | `signUpUrl` | `city` (leave it out when the title already says it), `links`, `logo`, `facebook`, `instagram` |
| `links.json` | `page`, `url`, `lastChecked` (no `sourceUrl`) | `dekalb`, `links`, `logo`, `facebook`, `instagram`, `linkedin`, `x`, `youtube` |
| `articles.json` | `publication`, `published`, `region`, `url`, `lastChecked` (no `sourceUrl`) | `topic` (required outside Dunwoody), `column` |
| `gallery.json` | `file`, `alt`, `permission` | `title`, `links`, `credit`, `featured` |
| `spotlight.json` | `file`, `alt`, `permission` | `links`, `credit` |
| `guides.json` | `sources` (a list of `title` and `url`), `lastChecked` | |

- **Times** are Dunwoody local time: `2027-04-10T09:00`, or `2027-04-10` for all day.
- **`city`** must be listed in `site.json`, which also sets its area. Use `Online` for online events, which show under Elsewhere in Georgia, and start their `place` with "Online". An event's page shows the place and city on one line, so leave the city out of `place`.
- **`level`**: local, state, national.
- **`kind`**: grant, incentive, regulation, plan.
- **`state`**: open, limited, closed (may reopen), ended, in effect, proposed. The page doesn't show `kind` or `state` (only search does), so the summary has to say when a program is limited, closed, ended or only proposed.
- **`appliesTo`**: who can use a program or must follow a rule. Only search uses it, so the summary has to say anything a reader needs to know, such as a limit to some counties. On Policy & Grants the name links to `sourceUrl`.
- **`category`**: food and beverage (includes grocery stores and farmers markets), lawn care (includes regenerative landscaping), native plant nurseries, pickup services (compost and recycling picked up at home), refillery, secondhand or solar for businesses.
- **Farmers markets**: give the days, hours and season in the summary, and update the season dates when the market posts new ones.
- **`address`** for a business: the street address only, with no suite or unit number. The page shows it before the city.
- **`page`**: where a link from `links.json` appears. Use a guide's id for "Who else to follow" in that article, `learn` for the main Learn page, `policy-and-grants` for "Local programs, plans and support" on that page (add `"dekalb": true` for a DeKalb County link, which puts it under "Dunwoody and DeKalb" instead of "Other nearby cities"), or `news-and-stories` for the AHA Connection part of the box there.
- **`articles.json`** is the News & Stories page. Copy the headline exactly as `title`, and write `summary` in your own words. Never paste text or photos from the article. **`published`** is the date on the article, as `YYYY-MM-DD`. The page puts the newest first.
- **`region`**: dunwoody, or atlanta-and-beyond for everywhere else.
- **`topic`**: the Learn article an `atlanta-and-beyond` story goes with: native-plants (includes trees), composting, recycling, energy-efficiency, electric-vehicles or solar (includes batteries). A topic with no stories doesn't show. Each topic has a small drawing beside its name, set in `components/guide-art.tsx`.
- **`column`**: puts a Dunwoody article in the box at the top right of News & Stories instead of with the other stories. Use `crier-letters` for Letters to the Crier or `aha-connection` for AHA Connection. The site owner chooses these, and they may be opinion pieces.
- **`facebook`**, **`instagram`**, **`linkedin`**, **`x`** and **`youtube`**: only accounts the organization links to from its own site. A store run by a larger organization can use that organization's accounts.
- **`logo`**: a file in `public/logos`, taken from the group's own site, or our own drawing. Read the site's terms first and leave the logo out if they don't allow it. The Dunwoody Nature Center's terms need the center's permission, which the site owner got for its logo in December 2026. The Dunwoody Garden Club, Drawdown Georgia, Ark Coffeehaus, Joyful Jarra, Shades of Green Permaculture and Sunpath Solar also gave permission for theirs. Better Tomorrow Solar's permission isn't confirmed yet. Its site has no terms about the logo, and its only version has white letters, so ours sits on the dark gray its own site uses. The University of Georgia, Georgia Tech, Yale and EVHybridNoire limit the use of theirs, so ask them first.
- **`bCorpUrl`**: the business's own page in the B Corp directory (bcorporation.net). It shows the Certified B Corp logo under the business's logo, linked to that page. Use it only while the page is there, and take it out if the business loses its certification. B Lab's rules (brand.bcorp.com/visual-identity) say sites like this one need B Lab's permission, so ask before adding it to another business. Don't recolor or change the logo file.
- **`signUpUrl`**: the group's own page. On Get Involved the name links to it, and `sourceUrl` isn't shown.
- **`title`** in the gallery is the caption. Leave it out to show a caption placeholder.
- **`links`** turns words in a gallery caption or a summary in `programs.json`, `shops.json`, `groups.json` or `links.json` into links: a list of `text` (copied exactly from the caption or summary) and `url`. On Green Businesses the name links to `website`, and `sourceUrl` isn't shown. Use the person's or group's own site.
- **Learn articles** (`content/guides`): everything above the first `##` heading is the opening, which shows larger and as wide as the page. Keep it short. A line with only `[[tree-benefits]]` or `[[invasive-plants]]` shows that drawing there, so leave those lines in place. In the recycling article, the lines that start with `>` just above the Yes and No list are the green box with the blue cart.
- **`featured`** (`true`) puts a gallery photo in the top row, where all photos share one height, so wide ones show larger and tall ones smaller. Keep it to two.
- **`spotlight.json`** is the "Native Garden Spotlight" box at the bottom of the native plants article. It holds one garden at a time: replace it to feature a new one. Put the photo in `public/gallery`, the garden's name in `title` and a sentence or two in `summary`. It stays a placeholder until there is a real photo. Don't give a home address.
- **`alt`** describes the photo for people who can't see it. Don't name anyone unless they agreed.
- **Photo files** are public as soon as they reach GitHub. Get permission and remove location data first.
- **`permission`** is `true` only when the photographer, and any recognizable person, has agreed to publication.

Events must be within about a 90-minute drive of Dunwoody, or online.

An event shows on the site from two months before its first day, so add confirmed events as early as you like and leave later ones in the file. It leaves the site when its `end` passes, or at midnight on its last day if it has no end time. Repeating events need one item per confirmed date.
