import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "service-visit",
  title: "Add solar service visit records",
  area: "maintenance",
  description: "Track technician visits, findings, and service outcomes.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;