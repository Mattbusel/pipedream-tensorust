import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-get-ownership-exposure",
  name: "Get Ownership Exposure",
  description: "Owned or controlled affiliates under the OFAC 50 Percent Rule and BIS Affiliates Rule. [See the documentation](https://feed.tensorust.com/openapi.json)",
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
      optional: true,
    },
    entityId: {
      type: "string",
      label: "Entity ID",
      description: "Entity ID from a screen result",
      optional: true,
    },
  },
  async run({ $ }) {
    if (!this.name && !this.entityId) {
      throw new Error("Enter a business name or an entity ID");
    }
    const response = await this.app.exposure({
      $,
      params: {
        name: this.name,
        entity_id: this.entityId,
      },
    });
    $.export("$summary", `Retrieved ownership exposure for ${this.name || this.entityId}`);
    return response;
  },
};
