import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { makeApp, runAction } from "./harness.mjs";

const dir = new URL("../components/tensorust/actions/", import.meta.url);
const slugs = readdirSync(dir);

function capturingApp() {
  const calls = [];
  const app = makeApp("k_test", {
    _makeRequest(args) {
      calls.push(args);
      return Promise.resolve({ results: [{ decision: "clear" }], summary: {}, model: {}, events: [], hits: [], valid: true });
    },
  });
  return { app, calls };
}

test("11 actions with Pipedream metadata conventions", async () => {
  assert.equal(slugs.length, 11);
  for (const slug of slugs) {
    const { default: a } = await import(new URL(`${slug}/${slug}.mjs`, dir));
    assert.equal(a.key, `tensorust-${slug}`);
    assert.equal(a.type, "action");
    assert.equal(a.version, "0.0.1");
    assert.match(a.description, /\[See the documentation\]\(https:\/\//);
    assert.deepEqual(Object.keys(a.annotations).sort(), ["destructiveHint", "openWorldHint", "readOnlyHint"]);
  }
});

const cases = [
  ["screen-business", { name: "Huawei Technologies", country: "CN" }, { product: "feed", path: "/v1/screen", params: { name: "Huawei Technologies", country: "CN", as_of: undefined, reference: undefined } }],
  ["screen-batch", { entities: "[{\"name\":\"Acme\"}]" }, { product: "feed", path: "/v1/screen/batch", method: "post", data: { entities: [{ name: "Acme" }] } }],
  ["get-ownership-exposure", { name: "Huawei" }, { product: "feed", path: "/v1/exposure" }],
  ["issue-screen-badge", { name: "Acme", country: "US" }, { product: "feed", path: "/v1/badge", method: "post", data: { name: "Acme", country: "US" } }],
  ["get-model-price", { provider: "openai", model: "gpt-4o" }, { product: "prices", path: "/v1/prices/openai/gpt-4o" }],
  ["list-price-changes", { limit: 2 }, { product: "prices", path: "/v1/changes" }],
  ["compute-bill", { usage: "[{\"model\":\"gpt-4o\",\"input_tokens\":1}]" }, { product: "prices", path: "/v1/bill", method: "post", data: { usage: [{ model: "gpt-4o", input_tokens: 1 }] } }],
  ["check-airspace", { points: "[{\"lat\":1,\"lon\":2}]" }, { product: "uas", path: "/api/v1/airspace/check", method: "post", data: { points: [{ lat: 1, lon: 2 }] } }],
  ["analyze-remote-id", { body: "{\"records\":[]}" }, { product: "uas", path: "/api/v1/rid/analyze", method: "post", data: { records: [] } }],
  ["verify-sbom-receipt", { receipt: "{\"receipt\":{}}" }, { product: "sbom", path: "/api/sbom/verify", method: "post", auth: false, data: { receipt: {} } }],
  ["attest-sbom", { project: "acme/api", release: "1.0.0", sbom: "{}" }, { product: "sbom", path: "/api/sbom/attest", method: "post", params: { project: "acme/api", release: "1.0.0" }, data: {} }],
];

for (const [slug, props, expected] of cases) {
  test(`${slug} builds the right request`, async () => {
    const { app, calls } = capturingApp();
    const { summary } = await runAction(new URL(`${slug}/${slug}.mjs`, dir), props, app);
    assert.equal(calls.length, 1);
    for (const [k, v] of Object.entries(expected)) assert.deepEqual(calls[0][k], v, `${slug}.${k}`);
    assert.equal(typeof summary, "string");
  });
}

test("bad JSON input is a clear error", async () => {
  const { app } = capturingApp();
  await assert.rejects(runAction(new URL("check-airspace/check-airspace.mjs", dir), { points: "{nope" }, app), /Points is not valid JSON/);
});
