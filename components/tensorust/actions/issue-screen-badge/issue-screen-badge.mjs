import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-issue-screen-badge",
  name: "Issue Screen Badge",
  description: "Screen a business and issue a signed, verifiable badge. [See the documentation](https://feed.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: false,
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
  },
  async run({ $ }) {
    const data = {
      name: this.name,
    };
    if (this.country) data.country = this.country;
    const response = await this.app.issueBadge({
      $,
      data,
    });
    $.export("$summary", `Issued a ${response?.decision} badge for ${this.name}`);
    return response;
  },
};
