import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-compute-bill",
  name: "Compute Bill",
  description: "Price LLM usage rows exactly against the live price table. [See the documentation](https://prices.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    app,
    usage: {
      type: "string",
      label: "Usage",
      description: "JSON array of usage rows (`model`, `input_tokens`, `output_tokens`, ...), or an object such as `{\"usage\": [...]}` or `{\"csv\": \"...\"}`",
    },
    periodDays: {
      type: "integer",
      label: "Period Days",
      description: "Length of the usage period, for the monthly projection",
      optional: true,
    },
  },
  async run({ $ }) {
    const usage = this.app.parseJson(this.usage, "Usage");
    const response = await this.app.computeBill({
      $,
      params: {
        period_days: this.periodDays,
      },
      data: Array.isArray(usage)
        ? {
          usage,
        }
        : usage,
    });
    $.export("$summary", `Total $${response?.total_usd}`);
    return response;
  },
};
