import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "parts-procurement",
  title: "Add solar spare parts procurement",
  area: "inventory",
  description: "Track spare part requests, suppliers, and procurement progress.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;