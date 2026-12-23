import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "panel-inspection",
  title: "Add solar panel inspection records",
  area: "maintenance",
  description: "Capture panel inspection findings, condition, and follow-up actions.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;