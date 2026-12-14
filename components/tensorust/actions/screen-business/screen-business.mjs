import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-screen-business",
  name: "Screen Business",
  description: "Screen one business against US restricted-party lists (DoD 1260H, Section 889, FCC Covered List, UFLPA, BIOSECURE, OFAC) and the companies those parties own. Returns `hit`, `review` or `clear` with reasons. [See the documentation](https://feed.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    app,
    name: {
      propDefinition: [
        app,
        "businessName",
      ],
    },
    country: {
      propDefinition: [
        app,
        "country",
      ],
    },
    asOf: {
      type: "string",
      label: "As Of",
      description: "Screen as of this date (`YYYY-MM-DD`). Default today.",
      optional: true,
    },
    reference: {
      type: "string",
      label: "Reference",
      description: "Your own ID, echoed back",
      optional: true,
    },
  },
  async run({ $ }) {
    const response = await this.app.screen({
      $,
      params: {
        name: this.name,
        country: this.country,
        as_of: this.asOf,
        reference: this.reference,
      },
    });
    const decision = response?.results?.[0]?.decision;
    $.export("$summary", `Screened ${this.name}: ${decision}`);
    return response;
  },
};
