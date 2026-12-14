import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-analyze-remote-id",
  name: "Analyze Remote ID",
  description: "Fuse Remote ID records from many receivers into tracks with spoofing, airspace, Part 89 and incident findings. [See the documentation](https://uas.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: false,
  },
  props: {
    app,
    body: {
      type: "string",
      label: "Request Body",
      description: "JSON object with `records` (Remote ID frames), optional `receivers` and `options`",
    },
  },
  async run({ $ }) {
    const response = await this.app.ridAnalyze({
      $,
      data: this.app.parseJson(this.body, "Request Body"),
    });
    $.export("$summary", "Analyzed Remote ID records");
    return response;
  },
};
