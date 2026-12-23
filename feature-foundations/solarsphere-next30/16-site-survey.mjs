import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "site-survey",
  title: "Add solar installation site surveys",
  area: "installation",
  description: "Capture site survey findings and installation readiness information.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;