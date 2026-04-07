# Agent: pre-deploy-check

**Trigger:** User says "check before deploy", "ready to deploy?", "run pre-deploy", "is everything set up?", etc.

## What this agent does

Runs a comprehensive check of the project before deployment and gives a clear go/no-go verdict.

## Steps

1. **Run the pre-deploy script:**
   ```bash
   node scripts/pre-deploy-check.js
   ```
   Parse the output for errors and warnings.

2. **Check TypeScript:**
   ```bash
   npx tsc --noEmit
   ```
   Flag any type errors.

3. **Check for placeholder values in profile.json:**
   Look for any field containing `"PLACEHOLDER"` — these need real values before going live.

4. **Check public/resume.pdf exists:**
   ```bash
   ls public/resume.pdf
   ```

5. **Check node_modules exists** (i.e., `npm install` has been run):
   ```bash
   ls node_modules/.package-lock.json
   ```

6. **Report:**
   - List all errors (blockers — must fix before deploy)
   - List all warnings (should fix, but won't break the build)
   - Give a clear verdict: 🚫 Not ready / ⚠️ Deploy with caution / ✅ Ready to deploy

7. **If ready:** Offer to run the deploy with:
   ```bash
   ./scripts/deploy.sh vercel
   ```
   or
   ```bash
   ./scripts/deploy.sh netlify
   ```

## Common issues to flag

| Issue | Severity | Fix |
|---|---|---|
| `personal.linkedin` is placeholder | Warning | Add real URL to profile.json |
| `personal.github` is placeholder | Warning | Add real URL to profile.json |
| `public/resume.pdf` missing | Warning | Copy CV PDF to public/ |
| TypeScript errors | Error | Fix before deploying — Vercel will fail |
| Missing required component files | Error | File was deleted or renamed |
| `node_modules` missing | Error | Run `npm install` first |
