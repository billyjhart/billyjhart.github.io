# billyjhart.me

The personal website of Billy Hart, Technology Solution Architect.
Live at **https://billyjhart.me**.

This is the second version. A team of AI agents built the first one in March 2026, and it is
kept in full at [billyjhart.me/archive/march-2026](https://billyjhart.me/archive/march-2026/).
Billy rebuilt it with Claude Opus 5.6 in December 2026.

## Where things are

| Path | What it is |
|---|---|
| `index.html` | Home page, including the earlier years shown by the slider |
| `then-and-now.html` | Comparison of the March and December versions |
| `_posts/` | Blog posts, one Markdown file each |
| `blog.html`, `privacy.md`, `404.html` | The other pages |
| `agents.md`, `projects.md` | Redirects from the old addresses |
| `_layouts/`, `_includes/` | Page templates and the menu |
| `assets/css/site.css` | All the styles |
| `assets/js/years.js` | The year slider |
| `arrow-escape/` | Billy's Arrow Escape, the puzzle game. Raise the number in its `sw.js` whenever a file there changes |
| `_arrow-escape-tools/` | Scripts that make new game levels. Not published |
| `archive/march-2026/` | The frozen March site. Please don't edit it |

## License

Billy's Arrow Escape (`arrow-escape/` and `_arrow-escape-tools/`) is free to use under the
[MIT License](arrow-escape/LICENSE.txt). Its Figtree font has its own license, in
`arrow-escape/fonts/`. The MIT License does not cover the rest of this site.

## Publishing

GitHub Pages builds the site with Jekyll whenever `main` changes. Make changes on a branch and
merge them with a pull request.

To preview on your own computer, install [Jekyll](https://jekyllrb.com/) with the
`jekyll-feed`, `jekyll-redirect-from`, `jekyll-seo-tag` and `jekyll-sitemap` gems, then run
`jekyll serve` and open http://localhost:4000.
