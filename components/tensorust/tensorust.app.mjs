import { axios } from "@pipedream/platform";

const BASE_URLS = {
  feed: "https://feed.tensorust.com",
  prices: "https://prices.tensorust.com",
  uas: "https://uas.tensorust.com",
  sbom: "https://sbom.tensorust.com",
};

export default {
  type: "app",
  app: "tensorust",
  propDefinitions: {
    businessName: {
      type: "string",
      label: "Business Name",
      description: "Legal or trading name, e.g. `Huawei Technologies`",
    },
    country: {
      type: "string",
      label: "Country",
      description: "ISO 3166-1 alpha-2 registration country, e.g. `US`",
      optional: true,
    },
    provider: {
      type: "string",
      label: "Provider",
      description: "LLM provider slug, e.g. `openai`, `anthropic`, `google`",
    },
    model: {
      type: "string",
      label: "Model",
      description: "Model ID or alias, e.g. `gpt-4o`",
    },
  },
  methods: {
    _apiKey() {
      return this.$auth.api_key;
    },
    _baseUrl(product) {
      return BASE_URLS[product];
    },
    _makeRequest({
      $ = this, product, path, auth = true, ...args
    }) {
      const headers = {
        ...args.headers,
        "Accept": "application/json",
      };
      if (auth && this._apiKey()) {
        headers.Authorization = `Bearer ${this._apiKey()}`;
      }
      return axios($, {
        url: `${this._baseUrl(product)}${path}`,
        ...args,
        headers,
      });
    },
    parseJson(value, field) {
      if (typeof value !== "string") return value;
      try {
        return JSON.parse(value);
      } catch {
        throw new Error(`${field} is not valid JSON`);
      }
    },
    screen(args = {}) {
      return this._makeRequest({
        product: "feed",
        path: "/v1/screen",
        ...args,
      });
    },
    screenBatch(args = {}) {
      return this._makeRequest({
        product: "feed",
        path: "/v1/screen/batch",
        method: "post",
        ...args,
      });
    },
    exposure(args = {}) {
      return this._makeRequest({
        product: "feed",
        path: "/v1/exposure",
        ...args,
      });
    },
    issueBadge(args = {}) {
      return this._makeRequest({
        product: "feed",
        path: "/v1/badge",
        method: "post",
        ...args,
      });
    },
    getPrice({
      provider, model, ...args
    }) {
      return this._makeRequest({
        product: "prices",
        path: `/v1/prices/${encodeURIComponent(provider)}/${encodeURIComponent(model)}`,
        ...args,
      });
    },
    listChanges(args = {}) {
      return this._makeRequest({
        product: "prices",
        path: "/v1/changes",
        ...args,
      });
    },
    computeBill(args = {}) {
      return this._makeRequest({
        product: "prices",
        path: "/v1/bill",
        method: "post",
        ...args,
      });
    },
    airspaceCheck(args = {}) {
      return this._makeRequest({
        product: "uas",
        path: "/api/v1/airspace/check",
        method: "post",
        ...args,
      });
    },
    ridAnalyze(args = {}) {
      return this._makeRequest({
        product: "uas",
        path: "/api/v1/rid/analyze",
        method: "post",
        ...args,
      });
    },
    sbomVerify(args = {}) {
      return this._makeRequest({
        product: "sbom",
        path: "/api/sbom/verify",
        method: "post",
        auth: false,
        ...args,
      });
    },
    sbomAttest(args = {}) {
      return this._makeRequest({
        product: "sbom",
        path: "/api/sbom/attest",
        method: "post",
        ...args,
      });
    },
  },
};
