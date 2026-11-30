# Sparta Labs demo sites

Showcase websites that [Sparta Labs](https://spartalabs.in) uses to show prospective clients what we build.
Every brand here is fictional. Each folder is a standalone site that deploys on its own.

| Folder | Brand | What it shows | Planned address |
| --- | --- | --- | --- |
| `gym-demo/` | VOLTA Strength Club | Gym: programs, live class schedule with booking, coaches, membership pricing toggle, free-trial form, FAQ | gym-demo.spartalabs.in |
| `restaurant-demo/` | Saanjh, a Hyderabadi supper house | Restaurant: pinned scrolling signature dishes, tabbed menu, tasting-table feature, reviews, table reservation flow, map | restaurant-demo.spartalabs.in |

## Stack

Next.js 15 (static export) · React 19 · Tailwind CSS 3 · Framer Motion 12 · self-hosted fonts via Fontsource.
Photos are free Unsplash images served from Unsplash's CDN (credited in each footer).
Forms are front-end only: nothing is sent anywhere.

## Run locally

```bash
cd gym-demo          # or restaurant-demo
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
```

## Deploy on Dokploy

Each folder has a `Dockerfile` that builds the static site and serves it with nginx on port 80.

1. In Dokploy, create a project (e.g. `sparta-demos`), then **Create Service → Application**.
2. **Provider:** GitHub → repository `Spartalabs_projects`, branch `main`.
3. **Build path:** `/gym-demo` (or `/restaurant-demo`). **Build type:** Dockerfile, file `Dockerfile`.
4. **Domains:** add `gym-demo.spartalabs.in` (or `restaurant-demo.spartalabs.in`), container port `80`, HTTPS on with Let's Encrypt.
5. Deploy. Turn on auto-deploy so every push to `main` redeploys.

### DNS (at the spartalabs.in DNS host)

| Type | Name | Value |
| --- | --- | --- |
| A | `gym-demo` | `168.144.154.149` |
| A | `restaurant-demo` | `168.144.154.149` |

Add the records before requesting the certificate, or Let's Encrypt will fail.
