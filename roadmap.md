# Site SEO handoff

- [x] Configure production build output in `dist/` and pass preview checks.
- [x] Apply Tier 1 metadata, social image, and five-URL sitemap updates.
- [x] Add About, Companies, and Insights pages with distinct metadata and shared navigation.
- [x] Fix preview import and stylesheet resolution; verify all routes, metadata, and assets.
- [x] Run the required package security update and confirm the project remains green.
- [x] Report deployment and infrastructure items that remain outside this code change.
- [x] Verify the local preview serves the homepage, redirects `/index` to `/`, and keeps unknown pages at 404.
- [x] Configure Nitro to emit Vercel's deployment artifact on Vercel while keeping local preview output in `dist/`.

## External handoff (requires account access)

- [ ] Verify the Vercel deployment serves the homepage and redirects `/index` to `/` at the public address.
- [ ] Confirm the apex is primary and `www` redirects to it.
- [ ] Verify the domain in Google Search Console, submit the sitemap, and request indexing for five URLs.
- [ ] Remove the obsolete Google verification TXT record while keeping the active record.
- [ ] Confirm mail routing for the visible `.org` contact address; the supplied handoff reported no MX for `.co`.