import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-verify-sbom-receipt",
  name: "Verify SBOM Receipt",
  description: "Verify a release receipt's hash and signature. [See the documentation](https://sbom.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    app,
    receipt: {
      type: "string",
      label: "Receipt",
      description: "The receipt JSON, or `{\"receipt\": {...}}`",
    },
  },
  async run({ $ }) {
    const response = await this.app.sbomVerify({
      $,
      data: this.app.parseJson(this.receipt, "Receipt"),
    });
    $.export("$summary", response?.valid
      ? "Receipt is valid"
      : "Receipt is NOT valid");
    return response;
  },
};
