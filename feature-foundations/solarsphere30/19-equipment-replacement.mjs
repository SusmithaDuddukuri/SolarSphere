import { validateBaseRecord, summarizeBaseRecords } from "./shared-record-utils.mjs";

const feature = {
  id: "equipment-replacement",
  name: "Equipment replacement",
  domain: "asset management",
  description: "Validate equipment replacement records and linked assets.",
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
