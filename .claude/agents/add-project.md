# Agent: add-project

**Trigger:** User says "add a project", "add this project to my portfolio", "new project: ...", etc.

## What this agent does

Adds a new project entry to `data/profile.json` without touching any component files.

## Steps

1. **Read `data/profile.json`** to understand the current projects array and validate the existing structure.

2. **Gather project details** from the user's message. Required fields:
   - `title` — project name
   - `summary` — one-sentence outcome-first description
   - `tags` — array of tool/skill names (will drive filter buttons automatically)
   
   Optional fields (ask only if not provided):
   - `year` — defaults to current year
   - `problem` — business context
   - `methodology` — approach and tools
   - `impact` — measurable result
   - `githubUrl` — set to `null` if not provided
   - `liveUrl` — set to `null` if not provided
   - `featured` — set `true` for 3–5 star projects, `false` otherwise

3. **Generate a URL-safe `id`** from the title: lowercase, hyphens, no special chars.
   Example: "Bank Customer Churn Analysis" → `"bank-customer-churn-analysis"`

4. **Insert at the top** of `projects.items` array (most recent first).

5. **Validate** the resulting JSON is still valid.

6. **Confirm** to the user which fields were added and remind them:
   - If `featured: true`, the card shows a "Featured" badge
   - If `githubUrl` is null, no GitHub icon appears on the card
   - Tags automatically appear as filter buttons — no code change needed

## Example output

```json
{
  "id": "supply-chain-optimisation",
  "title": "Supply Chain Optimisation Dashboard",
  "year": 2026,
  "summary": "Reduced logistics costs by 12% using demand forecasting and Tableau dashboards.",
  "problem": "Inventory imbalances were causing both stockouts and overstock across 5 distribution centres.",
  "methodology": "Built ARIMA demand forecasting in Python, integrated with SQL warehouse data, visualised in Tableau.",
  "impact": "12% logistics cost reduction; adopted by operations team as live monitoring tool.",
  "tags": ["Python", "SQL", "Tableau", "Forecasting"],
  "featured": true,
  "githubUrl": null,
  "liveUrl": null
}
```

## Rules
- Never create or modify component files
- Never add a project without at least a `title` and `summary`
- Always use the established JSON schema — no new fields
- Insert at position 0 of the array (top = newest)
