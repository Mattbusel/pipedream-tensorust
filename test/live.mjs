// Live, read-only run of real component code (app + actions, @pipedream/platform axios) against production.
// Each Pipedream connection holds one key, so each product runs with its own key.
import { makeApp, runAction } from "./harness.mjs";
const dir = new URL("../components/tensorust/actions/", import.meta.url);
const act = (slug) => new URL(`${slug}/${slug}.mjs`, dir);
const feed = makeApp(process.env.TENSORUST_FEED_API_KEY);
const prices = makeApp(process.env.TENSORUST_PRICES_API_KEY);
const uas = makeApp(process.env.TENSORUST_UAS_API_KEY);
const sbom = makeApp(undefined);
for (const [slug, props, app] of [
  ["screen-business", { name: "Huawei Technologies" }, feed],
  ["screen-batch", { entities: "[{\"name\":\"Huawei Technologies\"},{\"name\":\"Acme Supply LLC\"}]" }, feed],
  ["get-model-price", { provider: "openai", model: "gpt-4o" }, prices],
  ["list-price-changes", { limit: 2 }, prices],
  ["compute-bill", { usage: "[{\"model\":\"gpt-4o\",\"input_tokens\":1000000,\"output_tokens\":100000}]" }, prices],
  ["check-airspace", { points: "[{\"lat\":38.8977,\"lon\":-77.0365,\"alt_m\":60}]" }, uas],
  ["verify-sbom-receipt", { receipt: "{\"receipt\":{\"body\":{\"project\":\"x\"},\"hash\":\"00\",\"signature\":\"AA==\",\"public_key\":\"AA==\"}}" }, sbom],
]) {
  const { summary } = await runAction(act(slug), props, app);
  console.log(`${slug}: ${summary}`);
}
try {
  await makeApp("bad_key").getPrice({ $: { export() {} }, provider: "openai", model: "gpt-4o" });
} catch (e) {
  console.log("bad key ->", e.response?.status ?? e.message);
}
