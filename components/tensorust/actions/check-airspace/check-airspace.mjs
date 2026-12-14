import app from "../../tensorust.app.mjs";

export default {
  key: "tensorust-check-airspace",
  name: "Check Airspace",
  description: "Check points against live FAA airspace, restrictions, facility maps and TFRs. [See the documentation](https://uas.tensorust.com/openapi.json)",
  version: "0.0.1",
  type: "action",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    app,
    points: {
      type: "string",
      label: "Points",
      description: "JSON array of points with `lat`, `lon` and optional `alt_m` (MSL), `height_m` (AGL) and `t_ms`, e.g. `[{\"lat\": 38.8977, \"lon\": -77.0365, \"alt_m\": 60}]`",
    },
  },
  async run({ $ }) {
    const points = this.app.parseJson(this.points, "Points");
    if (!Array.isArray(points)) {
      throw new Error("Points must be a JSON array");
    }
    const response = await this.app.airspaceCheck({
      $,
      data: {
        points,
      },
    });
    $.export("$summary", `Checked ${points.length} points: ${response?.hits?.length ?? 0} airspace hits`);
    return response;
  },
};
