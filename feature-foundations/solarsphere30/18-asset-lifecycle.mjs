import { validateBaseRecord, summarizeBaseRecords } from "./shared-record-utils.mjs";

const feature = {
  id: "asset-lifecycle",
  name: "Asset lifecycle",
  domain: "asset management",
  description: "Validate solar asset lifecycle states and transition history.",
  repository: "SolarSphere",
  version: 1
};

function validateFeatureRecord(record) {
  return validateBaseRecord(record);
}

function summarizeFeature(records) {
  return summarizeBaseRecords(records, feature.id);
}
export { feature, validateFeatureRecord, summarizeFeature };
