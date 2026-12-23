import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "project-milestone",
  title: "Add solar project milestone tracking",
  area: "project-management",
  description: "Record project milestones, target dates, and completion progress.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;