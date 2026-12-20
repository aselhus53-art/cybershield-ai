# Publishing checklist — CyberShield AI v1.0.0

Everything in this repo is prepared; the steps below are the parts only the
project owner can do (accounts, tokens, final clicks). Estimated time:
30–60 minutes the first time.

> Note: the npm name `cybershield-check` was checked available on
> 2026-12-20 (registry returned 404). **Recheck right before publishing** —
> names are first-come, first-served:
> `npm view cybershield-check` should still say 404 / not found.

## 0. Before you push (2 minutes, important)

- [x] Security contact set to `aselhus53@gmail.com` in
      `.well-known/security.txt` **and** `SECURITY.md` (keep both in sync).
- [x] LinkedIn link in `index.html` points to the owner's profile.
- [ ] Run the tests once locally: `npm test`

## 1. Push to GitHub

```bash
cd cybershield-ai-project
git init -b main
git add .
git commit -m "CyberShield AI v1.0.0: offline PWA + cybershield-check CLI"
git remote add origin https://github.com/aselhus53-art/cybershield-ai.git
git push -u origin main
```

(If the repo already exists with the old site, either force-push after
backing up the old version, or merge this tree over it — this project
replaces the old single-file site.)

- [ ] Repository is **public** (required for npm provenance + free Pages).
- [ ] Add repo description + topics: `security`, `phishing`, `pwa`,
      `security-headers`, `mitre-attack`, `privacy`, `cli`.
- [ ] Enable private vulnerability reporting:
      Settings → Security → Private vulnerability reporting.

## 2. Enable GitHub Pages (PWA goes live)

- [ ] Settings → Pages → Build and deployment → Source: **GitHub Actions**.
- [ ] The `pages.yml` workflow runs on push to `main`; watch it under the
      Actions tab until green.
- [ ] Open https://aselhus53-art.github.io/cybershield-ai/ and verify:
      page loads, language switch works, "Install app" appears in
      Chrome/Edge, and the app still opens with Wi-Fi off after first load.
- [ ] Check https://aselhus53-art.github.io/cybershield-ai/.well-known/security.txt

## 3. npm account + publish the CLI

Option A — publish once from your machine (simplest for v1.0.0):

```bash
# create an account at https://www.npmjs.com/signup, enable 2FA
npm login
npm view cybershield-check        # recheck name availability (expect 404)
npm publish --access public       # from the project root
npx cybershield-check --help      # verify from a clean directory
npx cybershield-check --version   # expect 1.0.0
```

Option B — let GitHub Actions publish on release (recommended long-term):

- [ ] npmjs.com → Access Tokens → create a **granular/automation token**
      with publish rights for `cybershield-check`
      (or configure npm **trusted publishing** for this repo +
      `publish.yml` workflow, which needs no token).
- [ ] GitHub repo → Settings → Secrets and variables → Actions →
      add secret `NPM_TOKEN` (skip if using trusted publishing).
- [ ] Publishing a GitHub Release (step 4) then triggers
      `publish.yml`, which runs tests and `npm publish --provenance`.

⚠️ Do not do both A and B for the same version — npm rejects republishing
an existing version. Pick one path for 1.0.0.

## 4. Create the GitHub Release v1.0.0

- [ ] Tag the release commit: `git tag v1.0.0 && git push origin v1.0.0`
      (or let the Releases UI create the tag).
- [ ] GitHub → Releases → Draft a new release → tag `v1.0.0`,
      title `CyberShield AI v1.0.0 — Offline PWA + cybershield-check CLI`.
- [ ] Paste `docs/RELEASE_NOTES_v1.0.0.md` as the release description.
- [ ] Attach assets: `cybershield-check-1.0.0.tgz` and
      `cybershield-ai-v1.0.0.zip`.
- [ ] Publish the release. (If using Option B above, this also publishes
      to npm — watch the Actions tab.)
- [ ] Verify: `npx cybershield-check --help` works from a clean folder,
      and the npm page shows README + provenance badge (Option B).

## 5. Announce

- [ ] Take a screenshot of the PWA (desktop + phone) for the posts.
- [ ] Post `docs/LINKEDIN_POST_NL.md` and `docs/LINKEDIN_POST_EN.md` on
      LinkedIn (a day apart works well; pin the Dutch one if your audience
      is mainly NL).
- [ ] Optional: share in relevant open-source/security communities, and add
      the project to your GitHub profile README + portfolio.

## 6. After launch

- [ ] Watch Issues + npm download stats; respond to first feedback quickly.
- [ ] Bump `CACHE_VERSION` in `sw.js` and the version in `package.json`
      (+ CHANGELOG) for every subsequent release.
- [ ] Renew `security.txt` before its Expires date (2027-12-20).
