import { validateBaseRecord, summarizeBaseRecords } from "./shared-record-utils.mjs";

const feature = {
  id: "solar-efficiency-benchmark",
  name: "Solar efficiency benchmark",
  domain: "analytics",
  description: "Validate solar efficiency benchmark values and comparison records.",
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
