import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "maintenance-schedule",
  title: "Add preventive maintenance schedules",
  area: "maintenance",
  description: "Define scheduled maintenance activities and due dates.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;