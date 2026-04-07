# Skill: deploy

**Trigger:** User says "deploy", "push to production", "go live", "deploy to Vercel/Netlify", etc.

## Sequence

1. Run pre-deploy check agent (see `agents/pre-deploy-check.md`)
2. If errors exist: stop and report them
3. If warnings only: inform user and ask if they want to proceed
4. If all clear: run the deploy script

```bash
# Vercel (default)
./scripts/deploy.sh vercel

# Netlify
./scripts/deploy.sh netlify

# Vercel preview URL
./scripts/deploy.sh preview
```

5. Report the live URL from the deploy output

## First-time deploy checklist

Before the first deploy, verify:
- [ ] `npm install` has been run
- [ ] `public/resume.pdf` exists
- [ ] `data/profile.json` has no `PLACEHOLDER` values
- [ ] Vercel CLI is installed (`npm install -g vercel`) or Netlify CLI (`npm install -g netlify-cli`)
- [ ] User is logged in to the platform (`vercel login` / `netlify login`)
- [ ] A custom domain is optionally configured in the platform dashboard

## Platform-specific notes

### Vercel
- First deploy: `vercel` (sets up project, asks for team/project name)
- Subsequent: `vercel --prod`
- Contact form will NOT work on Vercel with current setup — switch to EmailJS or set up a Vercel API route if needed

### Netlify
- First deploy: `netlify init` then `netlify deploy --prod --dir=out`
- Contact form works automatically (Netlify Forms — enabled by `data-netlify="true"`)
- Set publish directory to `out` in Netlify dashboard

### GitHub Pages
- Build: `npm run build` (creates `out/`)
- Deploy: `npx gh-pages -d out`
- Add to package.json: `"homepage": "https://yourusername.github.io/repo-name"`
