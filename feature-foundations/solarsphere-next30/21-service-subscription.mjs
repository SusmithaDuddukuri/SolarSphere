const definition = Object.freeze({
  id: "service-subscription",
  title: "Add solar service subscription records",
  area: "customer-management",
  description: "Maintain subscription plans, renewal dates, and service status.",

  requiredFields: Object.freeze(["id", "createdAt"]),

  validateRecord(record) {
    const errors = [];

    if (!record || typeof record !== "object" || Array.isArray(record)) {
      return {
        valid: false,
        errors: ["Record must be a plain object."]
      };
    }

    for (const field of this.requiredFields) {
      if (
        record[field] === undefined ||
        record[field] === null ||
        record[field] === ""
      ) {
        errors.push(field + " is required.");
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  },

  createRecord(input = {}) {
    const record = {
      ...input,
      id: input.id || "service-subscription-" + Date.now(),
      createdAt: input.createdAt || new Date().toISOString()
    };

    const validation = this.validateRecord(record);

    if (!validation.valid) {
      throw new Error(validation.errors.join(" "));
    }

    return Object.freeze(record);
  },

  summarizeRecords(records = []) {
    const safeRecords = Array.isArray(records) ? records : [];

    const validCount = safeRecords.filter((record) => {
      return this.validateRecord(record).valid;
    }).length;

    return {
      feature: this.id,
      area: this.area,
      total: safeRecords.length,
      valid: validCount,
      invalid: safeRecords.length - validCount
    };
  }
});

export { definition };
export default definition;
