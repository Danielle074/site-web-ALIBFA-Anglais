#!/usr/bin/env bash
set -euo pipefail

BUCKET="alibfasolutions-com-site"
DIST_ID="E350M302EBPNFA"

echo "==> Build"
npm run build-only

echo "==> Upload assets (cache long immutable)"
aws s3 sync dist/ "s3://$BUCKET" --delete \
  --exclude "index.html" \
  --exclude "robots.txt" \
  --exclude "sitemap.xml" \
  --cache-control "public, max-age=31536000, immutable"

echo "==> Upload index.html (no-cache)"
aws s3 cp dist/index.html "s3://$BUCKET/index.html" \
  --cache-control "no-cache" \
  --content-type "text/html"

echo "==> Upload robots.txt / sitemap.xml (no-cache)"
aws s3 cp dist/robots.txt "s3://$BUCKET/robots.txt" \
  --cache-control "no-cache" \
  --content-type "text/plain"
aws s3 cp dist/sitemap.xml "s3://$BUCKET/sitemap.xml" \
  --cache-control "no-cache" \
  --content-type "application/xml"

echo "==> Invalidation CloudFront"
aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*"

echo "==> Termine."
