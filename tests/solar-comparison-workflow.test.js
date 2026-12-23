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

test("Saved comparisons display a load action", () => {
  const app = createSolar();
  app.el("#saveEstimate").onclick();

  assert.match(app.el("#estimateComparisons").innerHTML, /data-estimate-load/);
});

test("Loading an estimate restores its inputs and recalculates results", () => {
  const app = createSolar();
  app.el("#saveEstimate").onclick();

  const saved = app.saved.get("solar-estimates")[0];
  app.el("#bill").value = "6000";
  app.el("#calc").onclick();

  app.el("#estimateComparisons").dispatch("click", {
    target: {
      closest(selector) {
        return selector === "[data-estimate-load]"
          ? { getAttribute() { return saved.id; } }
          : null;
      }
    }
  });

  assert.equal(Number(app.el("#bill").value), 3000);
  assert.match(app.notifications.at(-1).message, /loaded/);
});

test("Loading unavailable saved estimates reports an error", () => {
  const app = createSolar();

  app.el("#estimateComparisons").dispatch("click", {
    target: {
      closest(selector) {
        return selector === "[data-estimate-load]"
          ? { getAttribute() { return "missing"; } }
          : null;
      }
    }
  });

  assert.match(app.notifications.at(-1).message, /unavailable/);
});

test("CSV export rejects an empty comparison list", () => {
  const app = createSolar();
  app.el("#exportComparisons").onclick();

  assert.equal(app.downloads.length, 0);
  assert.match(app.notifications.at(-1).message, /at least one estimate/);
});

test("CSV export includes saved estimate metrics and original inputs", () => {
  const app = createSolar();
  app.el("#saveEstimate").onclick();
  app.el("#exportComparisons").onclick();

  assert.equal(app.downloads.length, 1);

  const csv = app.downloads[0].parts.join("");

  assert.match(csv, /System kW/);
  assert.match(csv, /Monthly Savings INR/);
  assert.match(csv, /3000/);
  assert.match(csv, /Tariff Increase Percent/);
  assert.match(app.notifications.at(-1).message, /exported/);
});
