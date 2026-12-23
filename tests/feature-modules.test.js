const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const featureDir = path.resolve(
  __dirname,
  "..",
  "feature-foundations",
  "solarsphere30"
);

const files = fs.readdirSync(featureDir)
  .filter(file => file.endsWith(".mjs") && file !== "shared-record-utils.mjs")
  .sort();

test("All 30 solar feature modules are present", () => {
  assert.equal(files.length, 30);
});

for (const file of files) {
  test(`${file}: preserves metadata, validation and summary API`, async () => {
    const module = await import(
      pathToFileURL(path.join(featureDir, file)).href
    );

    assert.ok(module.feature);
    assert.equal(typeof module.feature.id, "string");
    assert.equal(typeof module.validateFeatureRecord, "function");
    assert.equal(typeof module.summarizeFeature, "function");

    const validRecord = {
      id: "solar-test-record",
      status: "operational",
      createdAt: "2026-12-23T00:00:00.000Z"
    };

    assert.equal(module.validateFeatureRecord(validRecord).valid, true);

    const invalidRecord = {
      id: "",
      status: 42,
      createdAt: "not-a-date"
    };

    const result = module.validateFeatureRecord(invalidRecord);
    assert.equal(result.valid, false);
    assert.equal(result.errors.length, 3);

    const summary = module.summarizeFeature([
      validRecord,
      invalidRecord
    ]);

    assert.equal(summary.feature, module.feature.id);
    assert.equal(summary.total, 2);
    assert.equal(summary.valid, 1);
    assert.equal(summary.invalid, 1);
  });
}
