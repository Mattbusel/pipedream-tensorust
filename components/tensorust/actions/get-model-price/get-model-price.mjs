import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-get-model-price",
  name: "Get Model Price",
  description: "One LLM's current price and capabilities. [See the documentation](https://prices.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    app,
    provider: {
      propDefinition: [
        app,
        "provider",
      ],
    },
    model: {
      propDefinition: [
        app,
        "model",
      ],
    },
  },
  async run({ $ }) {
    const response = await this.app.getPrice({
      $,
      provider: this.provider,
      model: this.model,
    });
    const m = response?.model || {};
    $.export("$summary", `${this.provider}/${this.model}: $${m.input} in / $${m.output} out per 1M tokens`);
    return response;
  },
};
