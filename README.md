# downloadfreevram
Free VRAM for everyone! Download up to 128 GB straight to your GPU. No screwdriver required. (Parody: no actual VRAM included.)


## Development

Next.js with a static export, in TypeScript. Needs Node.js 20.9 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # writes the site to out/
```

A push to `main` deploys to GitHub Pages, once Pages is set to "GitHub Actions" in the repository settings.
