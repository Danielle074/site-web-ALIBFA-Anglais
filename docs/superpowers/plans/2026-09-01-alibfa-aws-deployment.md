# ALIBFA — Deploiement AWS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Heberger le site vitrine Vue statique sur S3 + CloudFront et le servir en HTTPS sur `www.alibfasolutions.com`, DNS chez GoDaddy, MX du client intacts.

**Architecture:** Bucket S3 prive (Block Public Access) lu uniquement par CloudFront via OAC. CloudFront termine le TLS (certificat ACM us-east-1), applique le fallback SPA via custom error responses 403/404 -> /index.html (200). DNS chez GoDaddy : CNAME `www` -> distribution CloudFront + redirection d'apex GoDaddy vers le www. Publication via un `deploy.sh` (sync S3 + invalidation).

**Tech Stack:** Vue 3 / Vite 8 (build statique), AWS S3, CloudFront, ACM ; DNS GoDaddy ; AWS CLI v2.

**Spec:** `docs/superpowers/specs/2026-09-01-alibfa-aws-deployment-design.md`

## Nature du plan : infra, pas TDD

Le provisioning AWS se fait « agir puis verifier », pas « test-first ». Dans chaque tache, l'etape **Verify** est l'equivalent du test : une commande dont la sortie prouve le livrable. Legende des acteurs :
- **[CLAUDE]** : execute en AWS CLI (session AWS active de l'utilisatrice).
- **[ELSA]** : action manuelle dans la console GoDaddy (aucune API AWS ne gere GoDaddy).

## Global Constraints

- Region AWS : `us-east-1` pour tout (obligatoire pour le certificat ACM de CloudFront).
- Bucket S3 : `alibfasolutions-com-site`, prive, Block Public Access ACTIVE, jamais en mode website hosting.
- URL canonique : `www.alibfasolutions.com` ; apex `alibfasolutions.com` redirige (301) vers le www.
- Certificat ACM : `www.alibfasolutions.com` uniquement (l'apex ne passe pas par CloudFront).
- DNS reste chez GoDaddy : aucun changement de serveurs de noms ; MX et enregistrements existants non lies au site JAMAIS touches.
- Fallback SPA : CloudFront custom error responses 403 -> /index.html (200) ET 404 -> /index.html (200).
- Cache : `/assets/*` en `public, max-age=31536000, immutable` ; `index.html` en `no-cache`.
- Build : `npm run build-only` (jamais `npm run build`, qui inclut vue-tsc). Node 22.
- Repo ALIBFA sur `main` : creer une branche de travail avant tout commit (regle utilisatrice : commiter seulement sur demande, brancher d'abord).

---

### Task 1: Nettoyage repo + build sain

**Files:**
- Delete: `netlify.toml`
- Modify: `index.html` (ligne favicon)
- Produces: `dist/` (build de reference pour l'upload)

**Interfaces:**
- Produces: repertoire `dist/` contenant `index.html`, `assets/`, `logoalibfa.png`, tous references en chemins absolus racine (`/assets/...`, `/logoalibfa.png`).

- [ ] **Step 1 [CLAUDE] : creer la branche de travail**

```bash
cd ~/Downloads/site-web-alibfa
git checkout -b deploy/aws-s3-cloudfront
```

- [ ] **Step 2 [CLAUDE] : supprimer le vestige Netlify**

```bash
cd ~/Downloads/site-web-alibfa
git rm netlify.toml
```

- [ ] **Step 3 [CLAUDE] : corriger le chemin du favicon**

Dans `index.html`, remplacer :
```html
    <link rel="icon" href="/public/logoalibfa.png">
```
par :
```html
    <link rel="icon" href="/logoalibfa.png">
```

- [ ] **Step 4 [CLAUDE] : builder**

Run: `cd ~/Downloads/site-web-alibfa && npm run build-only`
Expected: build termine sans erreur, `dist/` regenere.

- [ ] **Step 5 [CLAUDE] Verify : le build reference les bons chemins**

Run:
```bash
cd ~/Downloads/site-web-alibfa
grep -o 'href="/logoalibfa.png"' dist/index.html
grep -oE '/assets/[^"]+' dist/index.html | head
ls dist/assets | head
```
Expected: le favicon pointe `/logoalibfa.png` (aucun `/public/`), les assets sont en `/assets/<hash>`, `dist/assets/` contient des fichiers hashes.

- [ ] **Step 6 [CLAUDE] : commit**

```bash
cd ~/Downloads/site-web-alibfa
git add -A
git commit -m "chore(deploy): remove netlify.toml, fix favicon path for AWS hosting"
```

---

### Task 2: Bucket S3 prive + upload du build

**Files:** aucun fichier repo (infra AWS).

**Interfaces:**
- Consumes: `dist/` (Task 1).
- Produces: bucket `alibfasolutions-com-site` en us-east-1, prive, contenant le site avec les bons `Cache-Control`. Domaine d'origine REST : `alibfasolutions-com-site.s3.us-east-1.amazonaws.com` (utilise en Task 4).

- [ ] **Step 1 [CLAUDE] : creer le bucket (us-east-1 = pas de LocationConstraint)**

```bash
aws s3api create-bucket \
  --bucket alibfasolutions-com-site \
  --region us-east-1
```
Note : pour us-east-1 uniquement, NE PAS passer `--create-bucket-configuration LocationConstraint=...` (l'API le refuse).

- [ ] **Step 2 [CLAUDE] : verrouiller l'acces public**

```bash
aws s3api put-public-access-block \
  --bucket alibfasolutions-com-site \
  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
```

- [ ] **Step 3 [CLAUDE] : uploader les assets hashes (cache long immutable)**

```bash
cd ~/Downloads/site-web-alibfa
aws s3 sync dist/ s3://alibfasolutions-com-site --delete \
  --exclude "index.html" \
  --cache-control "public, max-age=31536000, immutable"
```

- [ ] **Step 4 [CLAUDE] : uploader index.html (no-cache)**

```bash
cd ~/Downloads/site-web-alibfa
aws s3 cp dist/index.html s3://alibfasolutions-com-site/index.html \
  --cache-control "no-cache" \
  --content-type "text/html"
```

- [ ] **Step 5 [CLAUDE] Verify : bucket prive et peuple**

Run:
```bash
aws s3api get-public-access-block --bucket alibfasolutions-com-site \
  --query 'PublicAccessBlockConfiguration'
aws s3 ls s3://alibfasolutions-com-site/
aws s3api head-object --bucket alibfasolutions-com-site --key index.html \
  --query 'CacheControl'
```
Expected: les 4 flags Block Public Access a `true` ; `index.html` et `assets/` presents ; `CacheControl` de `index.html` = `no-cache`.

---

### Task 3: Certificat ACM (us-east-1) pour www + validation DNS

**Files:** aucun fichier repo (infra AWS + action GoDaddy).

**Interfaces:**
- Produces: `CERT_ARN` (ARN du certificat ACM ISSUED) — consomme en Task 4.

- [ ] **Step 1 [CLAUDE] : demander le certificat**

```bash
CERT_ARN=$(aws acm request-certificate \
  --domain-name www.alibfasolutions.com \
  --validation-method DNS \
  --region us-east-1 \
  --query CertificateArn --output text)
echo "$CERT_ARN"
```
Conserver la valeur affichee (necessaire aux etapes suivantes et a la Task 4).

- [ ] **Step 2 [CLAUDE] : recuperer l'enregistrement CNAME de validation**

```bash
aws acm describe-certificate --certificate-arn "$CERT_ARN" --region us-east-1 \
  --query 'Certificate.DomainValidationOptions[0].ResourceRecord'
```
Expected: un objet `{Name, Type: CNAME, Value}`. Noter `Name` et `Value`.

- [ ] **Step 3 [ELSA] : ajouter le CNAME de validation chez GoDaddy**

Dans GoDaddy > DNS de `alibfasolutions.com` > Ajouter un enregistrement :
- Type : `CNAME`
- Name/Host : la partie de `Name` AVANT `.alibfasolutions.com.` (GoDaddy sous-entend le domaine ; retirer le suffixe et le point final)
- Value/Points to : la valeur `Value` complete (garder le point final si GoDaddy l'accepte, sinon sans)
- TTL : 1 heure (defaut)

Ne toucher a aucun autre enregistrement (surtout pas les MX).

- [ ] **Step 4 [CLAUDE] Verify : le CNAME de validation resout, puis attendre ISSUED**

Run (le nom vient du Step 2) :
```bash
dig +short CNAME <Name_du_Step2>
aws acm wait certificate-validated --certificate-arn "$CERT_ARN" --region us-east-1
aws acm describe-certificate --certificate-arn "$CERT_ARN" --region us-east-1 \
  --query 'Certificate.Status'
```
Expected: `dig` renvoie la valeur de validation ; `Status` = `"ISSUED"`. (La validation peut prendre de quelques minutes a ~30 min selon la propagation GoDaddy.)

---

### Task 4: CloudFront (OAC + origine S3 + fallback SPA + cert + CNAME)

**Files:**
- Create (temporaire, hors repo) : `/private/tmp/claude-501/-Users-elysabeth-chan-aws-migration/94b13280-15d0-4166-9e56-e368ace89787/scratchpad/cf-distribution-config.json`

**Interfaces:**
- Consumes: `CERT_ARN` (Task 3), domaine d'origine `alibfasolutions-com-site.s3.us-east-1.amazonaws.com` (Task 2).
- Produces: `DIST_ID` (ID distribution), `DIST_DOMAIN` (`dxxxx.cloudfront.net`), `DIST_ARN` — consommes en Tasks 5, 6.

- [ ] **Step 1 [CLAUDE] : creer l'Origin Access Control**

```bash
OAC_ID=$(aws cloudfront create-origin-access-control \
  --origin-access-control-config '{
    "Name":"alibfa-s3-oac",
    "OriginAccessControlOriginType":"s3",
    "SigningBehavior":"always",
    "SigningProtocol":"sigv4"
  }' \
  --query 'OriginAccessControl.Id' --output text)
echo "$OAC_ID"
```

- [ ] **Step 2 [CLAUDE] : ecrire la config de distribution**

Ecrire dans le fichier scratchpad `cf-distribution-config.json` (remplacer `OAC_ID_ICI` et `CERT_ARN_ICI` par les valeurs reelles des etapes precedentes ; `CallerReference` doit etre unique) :
```json
{
  "CallerReference": "alibfa-2026-09-01",
  "Aliases": { "Quantity": 1, "Items": ["www.alibfasolutions.com"] },
  "DefaultRootObject": "index.html",
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "s3-alibfa",
        "DomainName": "alibfasolutions-com-site.s3.us-east-1.amazonaws.com",
        "OriginAccessControlId": "OAC_ID_ICI",
        "S3OriginConfig": { "OriginAccessIdentity": "" }
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "s3-alibfa",
    "ViewerProtocolPolicy": "redirect-to-https",
    "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6",
    "Compress": true,
    "AllowedMethods": {
      "Quantity": 2,
      "Items": ["GET", "HEAD"],
      "CachedMethods": { "Quantity": 2, "Items": ["GET", "HEAD"] }
    }
  },
  "CustomErrorResponses": {
    "Quantity": 2,
    "Items": [
      { "ErrorCode": 403, "ResponsePagePath": "/index.html", "ResponseCode": "200", "ErrorCachingMinTTL": 10 },
      { "ErrorCode": 404, "ResponsePagePath": "/index.html", "ResponseCode": "200", "ErrorCachingMinTTL": 10 }
    ]
  },
  "ViewerCertificate": {
    "ACMCertificateArn": "CERT_ARN_ICI",
    "SSLSupportMethod": "sni-only",
    "MinimumProtocolVersion": "TLSv1.2_2021"
  },
  "Comment": "ALIBFA site vitrine",
  "Enabled": true
}
```
Note : `CachePolicyId 658327ea-...` = policy managee AWS « CachingOptimized ».

- [ ] **Step 3 [CLAUDE] : creer la distribution**

```bash
SCRATCH=/private/tmp/claude-501/-Users-elysabeth-chan-aws-migration/94b13280-15d0-4166-9e56-e368ace89787/scratchpad
DIST_JSON=$(aws cloudfront create-distribution \
  --distribution-config "file://$SCRATCH/cf-distribution-config.json")
DIST_ID=$(echo "$DIST_JSON" | python3 -c 'import sys,json;print(json.load(sys.stdin)["Distribution"]["Id"])')
DIST_DOMAIN=$(echo "$DIST_JSON" | python3 -c 'import sys,json;print(json.load(sys.stdin)["Distribution"]["DomainName"])')
DIST_ARN=$(echo "$DIST_JSON" | python3 -c 'import sys,json;print(json.load(sys.stdin)["Distribution"]["ARN"])')
echo "ID=$DIST_ID DOMAIN=$DIST_DOMAIN"
```

- [ ] **Step 4 [CLAUDE] : autoriser CloudFront a lire le bucket (policy OAC)**

```bash
cat > "$SCRATCH/bucket-policy.json" <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowCloudFrontServicePrincipalReadOnly",
      "Effect": "Allow",
      "Principal": { "Service": "cloudfront.amazonaws.com" },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::alibfasolutions-com-site/*",
      "Condition": { "StringEquals": { "AWS:SourceArn": "$DIST_ARN" } }
    }
  ]
}
EOF
aws s3api put-bucket-policy --bucket alibfasolutions-com-site \
  --policy "file://$SCRATCH/bucket-policy.json"
```

- [ ] **Step 5 [CLAUDE] : attendre le deploiement de la distribution**

```bash
aws cloudfront wait distribution-deployed --id "$DIST_ID"
```
Expected: retour sans erreur (statut `Deployed`, ~5-15 min).

- [ ] **Step 6 [CLAUDE] Verify : le site et le fallback SPA repondent via CloudFront**

Run:
```bash
curl -s -o /dev/null -w "root=%{http_code}\n" "https://$DIST_DOMAIN/"
curl -s -o /dev/null -w "deep=%{http_code}\n" "https://$DIST_DOMAIN/services"
curl -s "https://$DIST_DOMAIN/services" | grep -o '<div id="app">'
```
Expected: `root=200`, `deep=200`, et la route profonde renvoie bien le HTML de l'app (`<div id="app">`) — preuve que 403/404 -> /index.html (200) fonctionne. (Le certificat concerne `www` ; l'acces via le domaine `cloudfront.net` reste valide en TLS.)

---

### Task 5: DNS GoDaddy — CNAME www + redirection d'apex

**Files:** aucun (actions console GoDaddy + verifications).

**Interfaces:**
- Consumes: `DIST_DOMAIN` (Task 4).

- [ ] **Step 1 [ELSA] : verifier l'etat des MX AVANT toute modif (filet de securite)**

Run:
```bash
dig +short MX alibfasolutions.com
```
Noter la sortie : elle doit rester IDENTIQUE apres les modifications.

- [ ] **Step 2 [ELSA] : ajouter le CNAME www chez GoDaddy**

Dans GoDaddy > DNS de `alibfasolutions.com` > Ajouter :
- Type : `CNAME`
- Name/Host : `www`
- Value/Points to : la valeur `DIST_DOMAIN` du Task 4 (`dxxxx.cloudfront.net`)
- TTL : 1 heure

- [ ] **Step 3 [ELSA] : rediriger l'apex vers le www**

Dans GoDaddy > gestion du domaine `alibfasolutions.com` > Forwarding (Redirection de domaine) :
- Forward `alibfasolutions.com` (et `http`/`https`) vers `https://www.alibfasolutions.com`
- Type : `Permanent (301)`
- Ne PAS activer le masking (frame).

- [ ] **Step 4 [CLAUDE] Verify : www resout vers CloudFront, MX intacts, HTTPS OK**

Run:
```bash
dig +short CNAME www.alibfasolutions.com
dig +short MX alibfasolutions.com
curl -s -o /dev/null -w "www=%{http_code}\n" "https://www.alibfasolutions.com/"
curl -s -o /dev/null -w "deep=%{http_code}\n" "https://www.alibfasolutions.com/consultation"
curl -s -o /dev/null -w "apex=%{http_code} -> %{redirect_url}\n" "https://alibfasolutions.com/"
```
Expected: le CNAME `www` pointe le domaine CloudFront ; la sortie MX est IDENTIQUE au Step 1 ; `www=200` ; `deep=200` ; l'apex renvoie un 301/302 vers `https://www.alibfasolutions.com`. (Propagation DNS/redirection : de quelques minutes a ~1 h.)

---

### Task 6: Script de deploiement reutilisable

**Files:**
- Create: `deploy.sh` (racine du repo ALIBFA)

**Interfaces:**
- Consumes: `DIST_ID` (Task 4), bucket `alibfasolutions-com-site`.

- [ ] **Step 1 [CLAUDE] : ecrire `deploy.sh`**

Creer `~/Downloads/site-web-alibfa/deploy.sh` (remplacer `DIST_ID_ICI` par l'ID reel de la Task 4) :
```bash
#!/usr/bin/env bash
set -euo pipefail

BUCKET="alibfasolutions-com-site"
DIST_ID="DIST_ID_ICI"

echo "==> Build"
npm run build-only

echo "==> Upload assets (cache long immutable)"
aws s3 sync dist/ "s3://$BUCKET" --delete \
  --exclude "index.html" \
  --cache-control "public, max-age=31536000, immutable"

echo "==> Upload index.html (no-cache)"
aws s3 cp dist/index.html "s3://$BUCKET/index.html" \
  --cache-control "no-cache" \
  --content-type "text/html"

echo "==> Invalidation CloudFront"
aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*"

echo "==> Termine."
```

- [ ] **Step 2 [CLAUDE] : rendre le script executable**

```bash
cd ~/Downloads/site-web-alibfa
chmod +x deploy.sh
```

- [ ] **Step 3 [CLAUDE] Verify : le script publie de bout en bout**

Run:
```bash
cd ~/Downloads/site-web-alibfa
./deploy.sh
```
Expected: build OK, deux etapes d'upload sans erreur, une invalidation creee (l'ID d'invalidation s'affiche), sortie « Termine. ».

- [ ] **Step 4 [CLAUDE] : commit**

```bash
cd ~/Downloads/site-web-alibfa
git add deploy.sh
git commit -m "chore(deploy): add S3 + CloudFront deploy script"
```

---

### Task 7: Recette finale + cloture de branche

**Files:** aucun (verification globale + git).

**Interfaces:**
- Consumes: tout ce qui precede.

- [ ] **Step 1 [CLAUDE] Verify : criteres de succes du spec**

Run:
```bash
curl -s -o /dev/null -w "www_https=%{http_code}\n" "https://www.alibfasolutions.com/"
curl -s -o /dev/null -w "deep1=%{http_code}\n" "https://www.alibfasolutions.com/services"
curl -s -o /dev/null -w "deep2=%{http_code}\n" "https://www.alibfasolutions.com/consultation"
curl -s -o /dev/null -w "apex=%{http_code} -> %{redirect_url}\n" "https://alibfasolutions.com/"
dig +short MX alibfasolutions.com
```
Expected: `www_https=200`, `deep1=200`, `deep2=200`, apex -> 301 vers le www, MX identiques a l'etat initial (Task 5 Step 1).

- [ ] **Step 2 [ELSA] : validation visuelle**

Ouvrir `https://www.alibfasolutions.com` dans le navigateur : les 7 pages s'affichent, la navigation interne marche, le rechargement d'une page profonde (F5 sur `/services`) ne renvoie pas d'erreur, le favicon s'affiche.

- [ ] **Step 3 [CLAUDE] : pousser la branche (sur demande de l'utilisatrice)**

```bash
cd ~/Downloads/site-web-alibfa
git push -u origin deploy/aws-s3-cloudfront
```
Puis ouvrir une PR vers `main` (ou merge direct selon la preference). Ne pousser/merger que si l'utilisatrice le demande explicitement.

---

## Self-Review (par l'auteur du plan)

**Spec coverage :**
- Bucket S3 prive + Block Public Access -> Task 2.
- OAC + policy bucket -> Task 4 (Steps 1, 4).
- Certificat ACM us-east-1 www -> Task 3.
- Fallback SPA 403/404 -> /index.html 200 -> Task 4 (config Step 2) + verifie Task 4 Step 6, Task 5 Step 4, Task 7.
- Cache assets immutable / index.html no-cache -> Task 2 (Steps 3-4) + deploy.sh (Task 6).
- DNS GoDaddy CNAME www + validation ACM + apex forwarding, MX intacts -> Tasks 3 (Step 3), 5.
- deploy.sh scriptable -> Task 6.
- Nettoyage netlify.toml + favicon -> Task 1.
- Cout ~0 : pas de Route 53, free tier CloudFront — aucune ressource payante ajoutee hors S3/CloudFront/ACM.

**Placeholder scan :** les seules valeurs a substituer (`OAC_ID_ICI`, `CERT_ARN_ICI`, `DIST_ID_ICI`) sont des sorties runtime d'etapes anterieures, explicitement capturees — ce sont des interfaces entre taches, pas des placeholders de contenu.

**Type consistency :** noms stables sur tout le plan — bucket `alibfasolutions-com-site`, `CERT_ARN`, `DIST_ID`/`DIST_DOMAIN`/`DIST_ARN`, origine `s3-alibfa`, region `us-east-1`.
