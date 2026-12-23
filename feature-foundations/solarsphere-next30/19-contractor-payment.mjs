import { createFeatureDefinition } from "./shared-feature-definition.mjs";

const definition = createFeatureDefinition({
  id: "contractor-payment",
  title: "Add solar contractor payment records",
  area: "finance",
  description: "Track contractor payment requests, amounts, and payment status.",
  requiredFields: ["id", "createdAt"]
});

export { definition };
export default definition;