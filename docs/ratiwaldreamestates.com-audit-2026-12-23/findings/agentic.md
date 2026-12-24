# Agent readiness: https://www.ratiwaldreamestates.com/ (checked 2026-12-23)

## Summary
- Lighthouse Agentic Browsing: not measured. PSI returned HTTP 429 (daily quota) for mobile and desktop, so there is no X/N and no Lighthouse version.
- Agent-UX heuristic (separate measure): 96/100, complete. 94 interactive nodes, 0 unnamed.
- No P0 failure among the items tested. CLS and WAF treatment of agents were not tested.

## Lighthouse Agentic Browsing
No per-audit status or paths available. To measure: configure a Google API key (`/seo google setup`), or run `claude-seo run lighthouse_agentic.py <url> --local`.

## Passing
- 1253 words without JavaScript.
- robots.txt 200, 14 groups; no search crawler blocked.
- llms.txt and llms-full.txt 200; llms.txt passes the Lighthouse rules (as replicated by the static check).
- `Accept: text/markdown` returns Markdown with `Vary: Accept`. `/index.md` is 404 (optional).
- Unknown URL returns a real 404.
- /dashboard, /portal, /partner redirect to login.
- The single "input without label" in the heuristic appears to be the hidden `website` honeypot (aria-hidden, tabindex -1). The newsletter email has a label. No fix needed.

## Findings by priority

### P1. Published documents claim a Content-Signal that is not sent
`/.well-known/auth.md` says `Content-Signal: search=yes, ai-input=yes, ai-train=no` is "enforced across all public responses", and `/.well-known/api-catalog` lists it under `aiGovernance`. robots.txt has no Content-Signal line, and no such header was seen on `/`, `/properties`, the Markdown response or `/llms.txt`.
Fix: either remove the claim (`src/app/.well-known/auth.md/route.ts` line 35) or publish the signal in each robots.txt group. Content-Signal is a preference, not enforcement. Confirm by rerunning `agentic_check.py` (`content-signal`).

### P1. Agent-facing files publish a second business email
llms.txt, llms-full.txt, auth.md, mcp.json, api-catalog, /about and /contact show `sureshkumawat6917@gmail.com`; CLAUDE.md requires `ratiwaldreamrealty@gmail.com` only. /about and /contact show both. The code default in `src/config/site.ts` is correct, so the likely cause is the production `NEXT_PUBLIC_BUSINESS_EMAIL` variable (inferred, not inspected).
Fix: confirm with the owner, then correct or remove the variable and redeploy.

### P2. api-catalog is not an RFC 9727 linkset
200, `application/json`, custom body using an OpenAPI `$schema`. Changing only the content type would not fix it; the body needs the `linkset` structure and `application/linkset+json`. Optional if nothing consumes it.

### P2. Advertised enquiry endpoint is disallowed in robots.txt
api-catalog and agent-skills.json advertise `POST /api/enquiries`; every group allowing the site disallows `/api`. An agent honouring robots.txt may refuse to use it. Decide which is intended. The endpoint and its stated rate limits were not tested (no forms submitted).

### P2. WebMCP (opportunity, not a defect)
2 forms (property search, newsletter), no registerTool call sites in the static scan. Imperative tools bound to the existing search handler are optional. W3C Community Group draft, not a standard; WebKit opposes, Mozilla neutral.

### P3. llms.txt format hygiene
Against the llmstxt.org community proposal: 2 H2 sections without links, 12 list items without links, 1 item flagged as a malformed link (line 51). Lighthouse rules still pass.

Not needed: ai-catalog.json, OAuth metadata, A2A card, UCP (all 404; no matching service). `mcp.json` honestly states no interactive MCP server exists.

## Access policy
- Training: GPTBot, ClaudeBot, CCBot, Google-Extended and Applebot-Extended are disallowed (the last two are control tokens).
- Search: OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot and Bingbot are allowed, private paths excluded.
- User-triggered: ChatGPT-User, Claude-User and Perplexity-User are allowed; Google-Agent falls under `*`. Some of these may ignore robots.txt.

## Not tested
CLS, WAF/user-agent matrix (not authorized), hover-only menus, focus traps, confirmation states, runtime WebMCP.

## Standards status (vendor matrix checked 2026-09-23, 91 days old; refresh before quoting)
- WebMCP: Community Group draft.
- Content-Signal: Cloudflare CC0 policy; IETF individual draft expired 2026-04-04.
- ARD / ai-catalog.json: spec 1.0 as checked by Lighthouse 13.5; treated here as a proposal.
- MCP Server Card: SEP-2127, open proposal.
- Web Bot Auth: IETF draft.
