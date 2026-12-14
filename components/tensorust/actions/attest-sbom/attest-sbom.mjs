import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-attest-sbom",
  name: "Attest SBOM",
  description: "Attest a release SBOM (CycloneDX or SPDX JSON) and get a signed receipt. [See the documentation](https://sbom.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: false,
  },
  props: {
    app,
    project: {
      type: "string",
      label: "Project",
      description: "Project name, e.g. `acme/api`",
    },
    release: {
      type: "string",
      label: "Release",
      description: "Release version, e.g. `1.4.0`",
    },
    sbom: {
      type: "string",
      label: "SBOM",
      description: "CycloneDX or SPDX JSON document",
    },
  },
  async run({ $ }) {
    const response = await this.app.sbomAttest({
      $,
      params: {
        project: this.project,
        release: this.release,
      },
      data: this.app.parseJson(this.sbom, "SBOM"),
    });
    $.export("$summary", `Attested ${this.project}@${this.release}`);
    return response;
  },
};
