const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createHarness } = require("./feature-harness.cjs");

function createSolar() {
  return createHarness("solar.js", {
    "#bill": "3000",
    "#tariff": "7",
    "#sun": "5",
    "#roof": "40",
    "#subsidy": "0",
    "#esc": "3"
  });
}

test("Estimate comparison initially displays an empty state", () => {
  const app = createSolar();
  assert.match(app.el("#estimateComparisons").innerHTML, /No saved estimates/);
  assert.equal(app.el("#clearComparisons").disabled, true);
});

test("A valid solar estimate can be saved and displayed", () => {
  const app = createSolar();
  app.el("#saveEstimate").onclick();

  const items = app.saved.get("solar-estimates");

  assert.equal(items.length, 1);
  assert.equal(items[0].inputs.bill, 3000);
  assert.ok(items[0].systemKw > 0);
  assert.ok(items[0].netCost > 0);
  assert.ok(items[0].monthlySavings > 0);
  assert.match(app.el("#estimateComparisons").innerHTML, /Monthly savings/);
  assert.equal(app.el("#clearComparisons").disabled, false);
});

test("Invalid calculations cannot be saved as estimates", () => {
  const app = createSolar();

  app.el("#bill").value = "0";
  app.el("#calc").onclick();
  app.el("#saveEstimate").onclick();

  assert.equal(app.saved.has("solar-estimates"), false);
  assert.match(app.notifications.at(-1).message, /valid estimate first/);
});

test("Saving estimates retains only the latest ten with unique IDs", () => {
  const app = createSolar();

  for (let i = 0; i < 12; i++) {
    app.el("#bill").value = String(3000 + i);
    app.el("#calc").onclick();
    app.el("#saveEstimate").onclick();
  }

  const items = app.saved.get("solar-estimates");
  const ids = items.map(item => item.id);

  assert.equal(items.length, 10);
  assert.equal(new Set(ids).size, 10);
  assert.equal(items[0].inputs.bill, 3011);
});

test("Removing an estimate preserves the remaining comparisons", () => {
  const app = createSolar();

  app.el("#saveEstimate").onclick();
  app.el("#bill").value = "5000";
  app.el("#calc").onclick();
  app.el("#saveEstimate").onclick();

  const items = app.saved.get("solar-estimates");
  const removeId = items[0].id;

  app.el("#estimateComparisons").dispatch("click", {
    target: {
      closest(selector) {
        if (selector !== "[data-estimate-remove]") return null;
        return {
          getAttribute() { return removeId; }
        };
      }
    }
  });

  const remaining = app.saved.get("solar-estimates");

  assert.equal(remaining.length, 1);
  assert.notEqual(remaining[0].id, removeId);
});

test("Clearing comparisons removes all saved estimates", () => {
  const app = createSolar();

  app.el("#saveEstimate").onclick();
  app.el("#clearComparisons").onclick();

  assert.equal(app.saved.get("solar-estimates").length, 0);
  assert.match(app.el("#estimateComparisons").innerHTML, /No saved estimates/);
  assert.equal(app.el("#clearComparisons").disabled, true);
});
