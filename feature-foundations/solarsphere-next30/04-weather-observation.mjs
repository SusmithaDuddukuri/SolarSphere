import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "weather-observation",
  title: "Add solar site weather observations",
  area: "environmental-monitoring",
  description: "Store site weather observations relevant to solar generation.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;