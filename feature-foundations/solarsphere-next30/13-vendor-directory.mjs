import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "vendor-directory",
  title: "Add solar equipment vendor directory",
  area: "procurement",
  description: "Maintain vendor profiles, contact details, and supplied equipment categories.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;