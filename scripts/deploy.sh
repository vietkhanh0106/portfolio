#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
# deploy.sh — One-command deploy for Khanh Ho's portfolio
# Usage:
#   ./scripts/deploy.sh          (default: Vercel production)
#   ./scripts/deploy.sh netlify  (deploy to Netlify)
#   ./scripts/deploy.sh preview  (Vercel preview, not production)
# ─────────────────────────────────────────────────────────────

set -euo pipefail

PLATFORM="${1:-vercel}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo ""
echo "════════════════════════════════════════════════════"
echo "  Portfolio Deploy Script — platform: $PLATFORM"
echo "════════════════════════════════════════════════════"
echo ""

# 1. Pre-deploy checks
echo "▶  Running pre-deploy checks..."
node "$ROOT/scripts/pre-deploy-check.js"

# 2. Type check
echo "▶  Running TypeScript type check..."
cd "$ROOT"
npx tsc --noEmit
echo "   ✅  No TypeScript errors"

# 3. Lint
echo "▶  Running ESLint..."
npx next lint
echo "   ✅  Lint passed"

# 4. Build
echo "▶  Building production bundle..."
npm run build
echo "   ✅  Build succeeded"

# 5. Deploy
echo ""
echo "▶  Deploying to $PLATFORM..."

case "$PLATFORM" in
  vercel)
    if ! command -v vercel &>/dev/null; then
      echo "   Vercel CLI not found. Installing..."
      npm install -g vercel
    fi
    vercel --prod
    ;;

  vercel-preview|preview)
    vercel
    ;;

  netlify)
    if ! command -v netlify &>/dev/null; then
      echo "   Netlify CLI not found. Installing..."
      npm install -g netlify-cli
    fi
    netlify deploy --prod --dir=out
    ;;

  *)
    echo "Unknown platform: $PLATFORM"
    echo "Valid options: vercel | preview | netlify"
    exit 1
    ;;
esac

echo ""
echo "════════════════════════════════════════════════════"
echo "  ✅  Deploy complete!"
echo "════════════════════════════════════════════════════"
echo ""
