# Agent readiness: ratiwaldreamestates.com (checked 2026-12-09)

Read-only audit. Existing work in docs/AGENT_READINESS_IMPLEMENTATION.md was read first and is not re-recommended.

## Scores (kept separate)
- Lighthouse Agentic Browsing: UNAVAILABLE (mobile and desktop). PSI returned HTTP 429 (daily quota, no API key). No fraction reported. Re-run after configuring a Google API key.
- Agent-UX heuristic: 96/100, status complete (accessibility tree present, 1036 nodes, 86 interactive, 0 unnamed interactive). Only deduction: 1 input without an accessible label (-4).
- Browser sandbox: no sandbox warning seen in script output.

## Already in place (verified live)
- Server-rendered: 1256 words without JS.
- robots.txt: 14 groups, named groups for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, CCBot. No search crawler blocked at root.
- llms.txt (200, text/markdown, 4653 B, Lighthouse rules pass) and llms-full.txt (200).
- Markdown delivery by Accept: text/markdown on /, /properties, /locations, /about (200, Vary: Accept). /admin and /api are not exposed (404/405).
- Link header (api-catalog, llms.txt, sitemap) on / and /properties.
- /.well-known: api-catalog, mcp.json, mcp, agent-skills.json, auth.md all 200. 404 probe returns real 404.

## Access policy (robots.txt, live)
- Training: GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended each in a group with no Allow, so disallowed at root.
- Search: OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot allowed (private paths excluded).
- User-triggered: ChatGPT-User, Claude-User, Perplexity-User allowed. Vendor behaviour: Claude-User honours robots.txt; Perplexity-User and Google-Agent generally ignore it; ChatGPT-User may not apply (vendor docs, vendor-matrix 2026-09-23). Disallow rules therefore do not bind every user-triggered agent.

## Findings

### P1
1. Content-Signal is documented but not live. docs/AGENT_READINESS_IMPLEMENTATION.md section 3.2 says robots.txt carries `Content-Signal: search=yes, ai-input=yes, ai-train=no`. Live robots.txt (and raw/robots.txt) contains no such line; the policy exists only in api-catalog JSON and llms.txt prose. Cause: src/app/robots.ts uses Next MetadataRoute.Robots, which has no field for it. Fix: serve robots.txt from a route handler (src/app/robots.txt/route.ts, delete robots.ts) emitting the same groups plus the line, or correct the doc. Content-Signal is a preference only: Cloudflare CC0 policy, IETF draft expired 2026-04-04, Google does not act on it (vendor-matrix, checked 2026-09-23). Optional, so P1 is for the doc/reality mismatch, not a defect in agent access.

### P2
2. api-catalog is not RFC 9727 form. Served as application/json with a custom OpenAPI-style object; RFC 9727 expects application/linkset+json with a linkset array. The Link header also says rel="service-desc" with type application/json, while RFC 9727 discovery uses rel="api-catalog". Fix: either switch content type and body to a linkset, or keep it as a site descriptor and stop calling it an RFC 9727 catalog. It is a small, low-risk change.
3. Docs claim "Vary: Accept" on HTML pages; live HTML responses send only Vary: rsc, next-router-* (Markdown responses do send Vary: Accept). The markdown rewrite is in src/middleware.ts so negotiation works today, but add Vary: Accept on HTML responses if a shared cache could sit in front. Not confirmed as a live bug.

### P3
4. One unlabeled input on the home page (the honeypot `name="website"` input is hidden/aria-hidden; the newsletter email input id=newsletter-email has only a placeholder). Add aria-label or a visible label to the newsletter email input. This explains the -4.
5. llms.txt format notes (hygiene only, not ranking): general facts sit under H2 sections without links; line 49 "Attribution Requirement" is not a `[name](url)` link. Move the summary above the first H2. Verify the RERA number in the advisor line (RAJ/A/2019/983) with the owner; I could not confirm it, and CLAUDE.md says never publish unverified business info.
6. api-catalog advertises POST /api/enquiries with "10 requests per minute per IP", but robots.txt disallows /api and the enquiries route enforces rate limits per IP, phone and email. Confirm the stated number matches RATE_LIMITS, otherwise remove it.

### Opportunities (not defects)
- WebMCP: 0 registerTool calls, 2 forms, 0 annotated. W3C Community Group draft; Chrome origin trial M149-M156, WebKit opposes, Mozilla neutral (vendor-matrix 2026-09-23). Only consider if the enquiry or site-visit form is safe for an agent to submit; the Anthropic and Perplexity agents are not documented to use it.
- ai-catalog.json (ARD 1.0 draft): absent, 404, Lighthouse treats as not applicable. Publish only if a real agent resource exists; mcp.json states interactiveMcpServer false, so there is none today.
- Markdown sibling (/index.md) 404: unnecessary, negotiation covers it. No consumer agent is confirmed to send Accept: text/markdown.
- MCP Server Card /.well-known/mcp/server-card.json 404; SEP-2127 is unmerged, skip.
- Web Bot Auth: draft-ietf-webbotauth-httpsig-protocol-00 (2026-09-01); no action.

## Standards status (dates from vendor-matrix.md, last check 2026-09-23; recheck due, older than 60 days)
WebMCP draft, Content-Signal preference-only, ai-catalog/ARD draft, Web Bot Auth draft, Lighthouse 13.5.0 (not run here). No ranking, citation or traffic effect is promised by any item.
