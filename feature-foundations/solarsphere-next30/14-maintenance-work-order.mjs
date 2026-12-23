import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "maintenance-work-order",
  title: "Add solar maintenance work orders",
  area: "maintenance",
  description: "Create and track maintenance work orders and assigned tasks.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;