import { validateBaseRecord, summarizeBaseRecords } from "./shared-record-utils.mjs";

const feature = {
  id: "load-profile",
  name: "Load profile",
  domain: "energy management",
  description: "Validate time-based energy load profiles and peak demand.",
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
