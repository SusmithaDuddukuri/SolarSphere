import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "panel-cleaning",
  title: "Add solar panel cleaning records",
  area: "maintenance",
  description: "Record panel cleaning activities, dates, and completion status.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;