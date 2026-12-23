import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "battery-storage",
  title: "Add solar battery storage records",
  area: "energy-storage",
  description: "Track battery capacity, charge levels, and storage status.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;