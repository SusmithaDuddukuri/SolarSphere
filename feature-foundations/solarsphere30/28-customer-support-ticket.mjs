const feature = {
  id: "customer-support-ticket",
  name: "Customer support ticket",
  domain: "customer experience",
  description: "Validate customer support ticket categories, priorities, and status.",
  repository: "SolarSphere",
  version: 1
};

function validateFeatureRecord(record) {
  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return { valid: false, errors: ["Record must be an object."] };
  }

  const errors = [];

  if (typeof record.id !== "string" || record.id.trim().length === 0) {
    errors.push("A non-empty id is required.");
  }

  if (record.status !== undefined && typeof record.status !== "string") {
    errors.push("Status must be a string when supplied.");
  }

  if (record.createdAt !== undefined && Number.isNaN(Date.parse(record.createdAt))) {
    errors.push("createdAt must be a valid date when supplied.");
  }

  return { valid: errors.length === 0, errors };
}

function summarizeFeature(records) {
  const items = Array.isArray(records) ? records : [];
  const valid = items.filter(item => validateFeatureRecord(item).valid);

  return {
    feature: feature.id,
    total: items.length,
    valid: valid.length,
    invalid: items.length - valid.length
  };
}

export { feature, validateFeatureRecord, summarizeFeature };
