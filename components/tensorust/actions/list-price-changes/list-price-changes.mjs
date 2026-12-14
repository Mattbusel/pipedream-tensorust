import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-list-price-changes",
  name: "List Price Changes",
  description: "The LLM price change log after a cursor. [See the documentation](https://prices.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    app,
    cursor: {
      type: "integer",
      label: "Cursor",
      description: "Return events after this sequence number (use `next_cursor` from the last call)",
      optional: true,
    },
    limit: {
      type: "integer",
      label: "Limit",
      description: "Maximum number of events to return",
      optional: true,
      default: 50,
    },
    provider: {
      propDefinition: [
        app,
        "provider",
      ],
      optional: true,
    },
    model: {
      propDefinition: [
        app,
        "model",
      ],
      optional: true,
    },
  },
  async run({ $ }) {
    const response = await this.app.listChanges({
      $,
      params: {
        cursor: this.cursor,
        limit: this.limit,
        provider: this.provider,
        model: this.model,
      },
    });
    $.export("$summary", `Retrieved ${response?.events?.length ?? 0} price changes`);
    return response;
  },
};
