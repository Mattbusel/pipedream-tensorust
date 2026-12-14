# pipedream-tensorust

Pipedream components for the Tensorust APIs, laid out as `components/tensorust` for the
[PipedreamHQ/pipedream](https://github.com/PipedreamHQ/pipedream) monorepo.

| Action | Key |
| --- | --- |
| Screen Business: restricted-party decision `hit` / `review` / `clear` with reasons | `tensorust-screen-business` |
| Screen Batch | `tensorust-screen-batch` |
| Get Ownership Exposure (OFAC 50 Percent Rule, BIS Affiliates Rule) | `tensorust-get-ownership-exposure` |
| Issue Screen Badge | `tensorust-issue-screen-badge` |
| Get Model Price | `tensorust-get-model-price` |
| List Price Changes | `tensorust-list-price-changes` |
| Compute Bill | `tensorust-compute-bill` |
| Check Airspace (live FAA airspace, restrictions, TFRs) | `tensorust-check-airspace` |
| Analyze Remote ID | `tensorust-analyze-remote-id` |
| Verify SBOM Receipt | `tensorust-verify-sbom-receipt` |
| Attest SBOM | `tensorust-attest-sbom` |

The app (`tensorust.app.mjs`) sends `$auth.api_key` as `Authorization: Bearer`. Each Tensorust product has its
own key:

- Restricted parties: https://tensorust.com/restricted-parties?channel=pipedream
- LLM prices: https://prices.tensorust.com/checkout?plan=pro&interval=month&channel=pipedream
- UAS: https://uas.tensorust.com/api/checkout?plan=pro&channel=pipedream
- SBOM Attest: https://sbom.tensorust.com/api/checkout?product=sbom&plan=pro&channel=pipedream

## Status

Waiting for Pipedream to register the `tensorust` app (see `APP_REQUEST.md`), then a PR copies
`components/tensorust` into the monorepo.

## Test

```bash
npm install
npm test   # runs every action against a stubbed app and checks the request it builds
```

## License

MIT, Tensorust LLC.
