import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "warranty-claim",
  title: "Add solar equipment warranty claims",
  area: "asset-management",
  description: "Record warranty claims, affected equipment, and claim status.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;