import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "customer-onboarding",
  title: "Add solar customer onboarding records",
  area: "customer-management",
  description: "Track customer onboarding steps and required information.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;