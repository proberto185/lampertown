# Lampertown

The website at lampertown.com: a lamplit village for exploring the Bible.

- `site/` holds the whole site (the village hub at `site/index.html`, each story in its own folder).
- `wrangler.jsonc` tells Cloudflare to serve `site/` as the Worker `lampertown-site`. Pushing to `main` redeploys it.
