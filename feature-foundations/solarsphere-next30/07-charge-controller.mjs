import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "charge-controller",
  title: "Add charge controller monitoring",
  area: "equipment-monitoring",
  description: "Maintain charge controller status and operating observations.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;