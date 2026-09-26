# Deploy pe Coolify — zan-instal.ro

Site **Next.js** (nu e static). Rulează pe port **3000** în container.

## Cloudflare DNS (ca la herobrew.ro)

| Record | Valoare | Proxy |
|--------|---------|--------|
| **A** `@` | IP server (ex. `178.105.97.82`) | **DNS only** (nor gri) |
| **CNAME** `www` | `zan-instal.ro` | **DNS only** (nor gri) |

În Coolify ai domeniile `zan-instal.ro` **și** `www.zan-instal.ro`. Fără record **www** în Cloudflare → adesea **503** sau site-ul „nu merge” pe unul din domenii.

## Setări Coolify → General

| Câmp | Valoare |
|------|---------|
| Build Pack | Nixpacks |
| Is it a static site? | **Nu** |
| Install / Build / Start Command | **gol** (folosește `nixpacks.toml` din repo) |
| Base Directory | `/` |
| Publish Directory | **gol** |
| Port Exposes | **3000** |

Numele resursei poate fi `zan-instal.ro` (fără `https://` în câmpul Name — doar etichetă).

## Variabile de mediu (opțional)

```env
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0
```

## După push pe GitHub

1. Redeploy în Coolify (sau „Force rebuild”).
2. Deschide **Logs** la build — dacă e roșu, copiază ultimele linii.
3. Test: `https://zan-instal.ro` și `https://www.zan-instal.ro`.

## Build local (verificare)

```bash
npm ci
npm run build
PORT=3000 npm start
```
