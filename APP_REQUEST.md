# DRAFT: Pipedream app request for Tensorust (not submitted)

Where it goes: https://github.com/PipedreamHQ/pipedream/issues/new/choose, "App / Integration Request" template
(label `app`). Pipedream staff must register the `tensorust` app before the components in
`components/tensorust` can be merged through a PR.

---

**Title:** [APP] Tensorust

**Name of the integration:** Tensorust

**Link to developer documentation:**
- Restricted-party screening API (OpenAPI 3.1): https://feed.tensorust.com/openapi.json
- LLM prices API: https://prices.tensorust.com/openapi.json
- UAS airspace and Remote ID API: https://uas.tensorust.com/openapi.json
- SBOM Attest API: https://sbom.tensorust.com/openapi.json

**Website:** https://tensorust.com

**Authentication:** API key, sent as `Authorization: Bearer <api_key>`.

Requested app definition:
- Auth type: Keys
- Custom field: `api_key` (secret, required), label "API Key"
- Test request (any one Tensorust key validates against its own product; suggested default):
  `GET https://prices.tensorust.com/v1/me` with `Authorization: Bearer {{custom_fields.api_key}}`
  Other products' read-only key checks: `GET https://feed.tensorust.com/v1/watchlist`,
  `GET https://uas.tensorust.com/api/v1/me`, `GET https://sbom.tensorust.com/api/me`.

**Is there anything else you'd like us to know?**
Components are ready (11 actions: screen business, screen batch, ownership exposure, issue screen badge,
get model price, list price changes, compute bill, check airspace, analyze Remote ID, verify SBOM receipt,
attest SBOM) and will be opened as a PR adding `components/tensorust` as soon as the app is registered:
https://github.com/Mattbusel/pipedream-tensorust

---

## Decision for the lead before submitting

Each Tensorust product issues its own key. With a single `api_key` field, one Pipedream connection
works for one product, and the app-level test request can only check one host. Options:

1. Submit as above (one `api_key`; users add one connection per product). Simplest; test request on prices.
2. Ask for four optional custom fields (`feed_api_key`, `prices_api_key`, `uas_api_key`, `sbom_api_key`),
   matching the Activepieces piece, and change `_apiKey()` in `tensorust.app.mjs` to pick the field per product.
   No single test request fits that shape, so Pipedream may push back.
