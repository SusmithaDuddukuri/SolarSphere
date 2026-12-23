const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const featureDir = path.resolve(
  __dirname,
  "..",
  "feature-foundations",
  "solarsphere-next30"
);

const files = fs.readdirSync(featureDir)
  .filter(file => file.endsWith(".mjs") && file !== "shared-feature-definition.mjs")
  .sort();

test("All 21 next-generation feature modules are present", () => {
  assert.equal(files.length, 21);
});

for (const file of files) {
  test(`${file}: creation, validation and summary work`, async () => {
    const module = await import(
      pathToFileURL(path.join(featureDir, file)).href
    );

    const definition = module.definition;

    assert.ok(definition);
    assert.equal(module.default, definition);
    assert.equal(typeof definition.validateRecord, "function");
    assert.equal(typeof definition.createRecord, "function");
    assert.equal(typeof definition.summarizeRecords, "function");
    assert.ok(Object.isFrozen(definition));
    assert.ok(Object.isFrozen(definition.requiredFields));

    const values = {};

    for (const field of definition.requiredFields) {
      if (field !== "id" && field !== "createdAt") {
        values[field] = "test-value";
      }
    }

    const record = definition.createRecord(values);

    assert.ok(record.id.startsWith(definition.id + "-"));
    assert.ok(!Number.isNaN(Date.parse(record.createdAt)));
    assert.equal(definition.validateRecord(record).valid, true);
    assert.ok(Object.isFrozen(record));

    const invalid = definition.validateRecord({});
    assert.equal(invalid.valid, false);
    assert.ok(invalid.errors.length > 0);

    assert.equal(definition.validateRecord(null).valid, false);
    assert.equal(definition.validateRecord([]).valid, false);

    const summary = definition.summarizeRecords([
      record,
      {}
    ]);

    assert.equal(summary.feature, definition.id);
    assert.equal(summary.area, definition.area);
    assert.equal(summary.total, 2);
    assert.equal(summary.valid, 1);
    assert.equal(summary.invalid, 1);
  });
}
