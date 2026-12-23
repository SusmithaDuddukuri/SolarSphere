import { validateBaseRecord, summarizeBaseRecords } from "./shared-record-utils.mjs";

const feature = {
  id: "installer-certification",
  name: "Installer certification",
  domain: "workforce",
  description: "Validate installer certification details and validity periods.",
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
