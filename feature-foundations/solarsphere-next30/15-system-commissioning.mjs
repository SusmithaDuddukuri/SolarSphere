import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "system-commissioning",
  title: "Add solar system commissioning records",
  area: "installation",
  description: "Record commissioning checks, results, and approval status.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;