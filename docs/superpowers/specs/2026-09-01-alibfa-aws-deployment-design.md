# ALIBFA — Deploiement AWS du site vitrine (design)

**Date :** 2026-09-01
**Projet :** site-web-alibfa (Vue 3 + Vite, repo GitHub Danielle074/site-web-ALIBFA-Anglais, branche main)
**Objectif :** heberger le site statique sur AWS (compte entreprise) et le servir sur
`www.alibfasolutions.com`, sans casser la messagerie du client (MX GoDaddy).

## Contexte technique verifie

- Stack : Vue 3, Vite 8, TypeScript, Tailwind 4, Pinia, vue-router 5. Site vitrine de
  7 pages (accueil, apropos, services, secteurs, pourquoi-nous, contact, consultation),
  toutes enfants d'un `Layout`. 100 % statique une fois builde — aucun backend.
- Routeur en `createWebHistory(import.meta.env.BASE_URL)` → toute route profonde doit
  etre servie par `index.html` (fallback SPA obligatoire).
- `vite.config.ts` sans `base` custom → site servi a la racine du domaine (pas de
  sous-chemin).
- Build : `npm run build-only` (= `vite build`) → sortie dans `dist/`. Node 22.
  Le `npm run build` complet inclut `vue-tsc` (type-check) qui peut bloquer → on
  utilise `build-only`.
- Le `netlify.toml` a la racine est un vestige d'une piste abandonnee. A supprimer.
  Il documente toutefois les deux reglages a reproduire sur AWS : fallback
  `/* → /index.html 200`, et cache long `immutable` sur `/assets/*` (fichiers hashes).
- Anomalie a corriger : `index.html` reference le favicon en `/public/logoalibfa.png`.
  Au build, le contenu de `public/` est copie a la racine → le bon chemin est
  `/logoalibfa.png`.

## Contraintes (non negociables)

- **DNS reste chez GoDaddy.** Aucun changement de serveurs de noms. On ajoute des
  enregistrements pointant vers AWS, on ne delegue pas la zone.
- **MX du client intacts.** Le client a une adresse email sur `alibfasolutions.com` ;
  ne jamais toucher aux MX ni aux enregistrements existants non lies au site.
- **HTTPS obligatoire** sur le domaine custom.
- **URL canonique : `www.alibfasolutions.com`.** L'apex `alibfasolutions.com` redirige
  vers le www.

## Architecture retenue : S3 (prive) + CloudFront + ACM

Alternatives ecartees :
- **S3 « website hosting » seul** : les endpoints site-web S3 ne servent pas de HTTPS
  sur domaine custom → elimine (TLS non negociable).
- **AWS Amplify Hosting** : plus « git push et c'est en ligne », mais ajoute un pipeline
  de build manage (cout en minutes) et donne moins la main sur erreurs/cache. Choix
  utilisateur = deploiement manuel scripte → S3+CloudFront colle mieux, avec passage
  en CI (GitHub Actions) possible plus tard sans refonte.

Region : `us-east-1` pour tout (le certificat ACM d'une distribution CloudFront doit
imperativement etre dans us-east-1 ; on aligne le bucket pour la simplicite).

### Composants

1. **Bucket S3 prive** (nom propose : `alibfasolutions-com-site`)
   - Block Public Access ACTIVE (tout public bloque).
   - Pas en mode website hosting.
   - Contenu = build `dist/`.
2. **CloudFront distribution**
   - Origine = le bucket S3, lu via **OAC** (Origin Access Control) — seul CloudFront
     peut lire le bucket ; la policy du bucket n'autorise que ce distribution ARN.
   - `Default root object = index.html`.
   - Viewer protocol policy = redirect-to-HTTPS.
   - Alternate domain name (CNAME) = `www.alibfasolutions.com`.
   - Certificat ACM attache.
3. **Certificat ACM** pour `www.alibfasolutions.com` (us-east-1), validation DNS.

### Fallback SPA (point critique)

Bucket prive + OAC → S3 renvoie **403** (et non 404) pour une cle absente. Configurer
les **custom error responses** CloudFront :
- 403 → response page path `/index.html`, HTTP response code **200**
- 404 → response page path `/index.html`, HTTP response code **200** (securite)

Ainsi une route profonde rechargee en direct (ex. `/services`) renvoie l'app, pas une
erreur. C'est l'equivalent CloudFront du `redirects` Netlify.

### Cache

Regle a l'upload via l'en-tete `Cache-Control` sur les objets S3 (reproduit le
`netlify.toml`) :
- `/assets/*` (fichiers hashes) : `public, max-age=31536000, immutable`
- `index.html` : `no-cache` (pour que chaque deploiement soit visible immediatement)

### DNS chez GoDaddy (MX jamais touches)

- `CNAME www → <distribution>.cloudfront.net`
- `CNAME` de validation ACM (paire nom/valeur temporaire fournie par ACM)
- **Redirection de domaine GoDaddy** : apex `alibfasolutions.com` → `https://www.alibfasolutions.com`
  en 301 (mecanisme GoDaddy natif ; ne touche ni NS ni MX)
- Tous les autres enregistrements (MX, TXT, ...) inchanges.

Point de fragilite connu et accepte : la redirection d'apex GoDaddy depend d'un service
GoDaddy (propagation parfois lente). Elle ne met jamais les MX en danger. Un apex
100 % robuste necessiterait de deleguer le DNS a Route 53 — hors scope (on reste GoDaddy).

## Deploiement (manuel scripte)

Script `deploy.sh` a la racine du repo :
1. `npm run build-only` → `dist/`
2. `aws s3 sync dist/ s3://alibfasolutions-com-site --delete` en posant les bons
   `Cache-Control` (assets immutable, `index.html` no-cache)
3. `aws cloudfront create-invalidation --distribution-id <id> --paths "/*"`

Une commande, reproductible. Transformable en GitHub Actions plus tard : le CI executera
le meme `sync` + invalidation (via un role OIDC ou des cles de deploiement dediees) sans
rien changer a l'infra.

## Nettoyage du repo

- Supprimer `netlify.toml`.
- Corriger le favicon dans `index.html` : `/public/logoalibfa.png` → `/logoalibfa.png`.

## Cout estime

- CloudFront : free tier permanent (1 To sortant + 10M requetes/mois) → ~0 $ pour ce
  trafic.
- S3 : quelques Mo de stockage + requetes negligeables → centimes.
- ACM : gratuit.
- Route 53 : non utilise → 0 $.

Total realiste : **~0 $/mois**.

## Criteres de succes

- `https://www.alibfasolutions.com` sert le site en HTTPS valide.
- Chaque route profonde (ex. `/services`, `/consultation`) fonctionne en acces direct et
  au rechargement (fallback SPA OK).
- `http://alibfasolutions.com` et `https://alibfasolutions.com` redirigent vers le www.
- La messagerie du client continue de fonctionner (MX inchanges, verifiable par `dig MX`).
- Un `deploy.sh` publie une mise a jour de bout en bout en une commande.
