// Runs a component action the way Pipedream does: `this` holds prop values plus the app (with
// $auth), and `$` collects exports. The app's methods are bound to the app object.
import appDef from "../components/tensorust/tensorust.app.mjs";

export function makeApp(apiKey, overrides = {}) {
  const app = {
    $auth: { api_key: apiKey },
  };
  for (const [k, fn] of Object.entries({ ...appDef.methods, ...overrides })) app[k] = fn.bind(app);
  return app;
}

export async function runAction(actionPath, props, app) {
  const { default: action } = await import(actionPath);
  const exports = {};
  const $ = { export: (k, v) => { exports[k] = v; } };
  const ctx = { ...props, app };
  const result = await action.run.call(ctx, { $ });
  return { result, summary: exports.$summary, action };
}
