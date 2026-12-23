import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "service-subscription",
  title: "Add solar service subscription records",
  area: "customer-management",
  description: "Maintain subscription plans, renewal dates, and service status.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;