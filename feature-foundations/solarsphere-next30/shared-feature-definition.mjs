export function createFeatureDefinition(metadata) {
  const { id, title, area, description } = metadata;
  const requiredFields = Object.freeze([...metadata.requiredFields]);

  const definition = {
    id,
    title,
    area,
    description,
    requiredFields,

    validateRecord(record) {
      const errors = [];

      if (!record || typeof record !== "object" || Array.isArray(record)) {
        return {
          valid: false,
          errors: ["Record must be a plain object."]
        };
      }

      for (const field of requiredFields) {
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
        id: input.id || id + "-" + Date.now(),
        createdAt: input.createdAt || new Date().toISOString()
      };

      const validation = definition.validateRecord(record);

      if (!validation.valid) {
        throw new Error(validation.errors.join(" "));
      }

      return Object.freeze(record);
    },

    summarizeRecords(records = []) {
      const safeRecords = Array.isArray(records) ? records : [];

      const validCount = safeRecords.filter(record => {
        return definition.validateRecord(record).valid;
      }).length;

      return {
        feature: id,
        area,
        total: safeRecords.length,
        valid: validCount,
        invalid: safeRecords.length - validCount
      };
    }
  };

  return Object.freeze(definition);
}