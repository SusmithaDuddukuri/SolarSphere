import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "inverter-health",
  title: "Add solar inverter health monitoring",
  area: "equipment-monitoring",
  description: "Track inverter operating status, health indicators, and reported faults.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;