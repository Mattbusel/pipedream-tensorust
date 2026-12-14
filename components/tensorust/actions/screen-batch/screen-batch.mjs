import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-screen-batch",
  name: "Screen Batch",
  description: "Screen many businesses in one call. [See the documentation](https://feed.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    app,
    entities: {
      type: "string",
      label: "Entities",
      description: "JSON array of objects with `name` and optional `country` and `reference`, e.g. `[{\"name\": \"Acme Supply LLC\", \"country\": \"US\"}]`",
    },
    threshold: {
      type: "string",
      label: "Threshold",
      description: "Match threshold between `0.80` and `1`",
      optional: true,
    },
  },
  async run({ $ }) {
    const entities = this.app.parseJson(this.entities, "Entities");
    if (!Array.isArray(entities)) {
      throw new Error("Entities must be a JSON array");
    }
    const response = await this.app.screenBatch({
      $,
      params: {
        threshold: this.threshold,
      },
      data: {
        entities,
      },
    });
    const s = response?.summary || {};
    $.export("$summary", `Screened ${s.rows} businesses: ${s.hit} hit, ${s.review} review, ${s.clear} clear`);
    return response;
  },
};
