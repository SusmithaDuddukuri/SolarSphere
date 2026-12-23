import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "monitoring-alert",
  title: "Add solar monitoring alert records",
  area: "monitoring",
  description: "Capture monitoring alerts, severity, and acknowledgement status.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;