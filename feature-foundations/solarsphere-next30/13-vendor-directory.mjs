const definition = Object.freeze({
  id: "vendor-directory",
  title: "Add solar equipment vendor directory",
  area: "procurement",
  description: "Maintain vendor profiles, contact details, and supplied equipment categories.",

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
      id: input.id || "vendor-directory-" + Date.now(),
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
