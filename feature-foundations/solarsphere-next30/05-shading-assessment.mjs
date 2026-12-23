import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "shading-assessment",
  title: "Add solar panel shading assessments",
  area: "site-assessment",
  description: "Record shading observations and their potential impact on panel performance.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;