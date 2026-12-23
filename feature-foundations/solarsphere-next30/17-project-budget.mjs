import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "project-budget",
  title: "Add solar project budget tracking",
  area: "project-management",
  description: "Track planned budgets, actual costs, and budget variance.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;