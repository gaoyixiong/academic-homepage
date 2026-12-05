# Yixiong Gao’s academic homepage

Source for [yixionggao.com](https://yixionggao.com/). The site uses Hugo Extended 0.129.0 and Hugo Blox. Netlify builds the site using `netlify.toml`.

## Local preview and build

Install Hugo Extended 0.129.0 and Go, then run `hugo server` from the project root. Open the local URL printed by Hugo. To check the error page, append a path such as `/missing/page/` to that URL.

Run `hugo --minify --environment production` to build the site into `public/`. Use an empty output directory when checking for removed pages.

## Editing the site

- Edit the biography and profile links in `content/authors/admin/_index.md`, the English and Chinese display names in `content/_index.md`, and news items in `content/news.md`.
- Each paper has its own folder in `content/publications/`. Put its metadata in `index.md` and slides alongside it. Set `publication_status: manuscript` for a manuscript. Set `hide_from_homepage: true` to hide an entry. The Manuscripts heading appears when at least one manuscript is visible.
- Edit contest results and problem-setting credits in `content/competitive-programming.md`. Certificates stay in `content/competitive-programming/` so existing links keep working.
- The homepage and 404 page share `assets/css/custom.css`. Templates are in `layouts/`, and the locally hosted Latin Modern fonts and license are in `static/fonts/latin-modern/`.

## Copying the source into an existing repository

Replace the matching site directories in the destination with the copies of `assets/`, `config/`, `content/`, `layouts/`, and `static/` from this version. Replacing these directories also removes retired templates and styles from the old version.

Copy `.gitignore`, `README.md`, `go.mod`, `go.sum`, and `netlify.toml` to the repository root. Keep the destination’s own `.git/` and any repository-specific workflows. The generated `public/` and `resources/` directories can be recreated by Hugo.
