const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createHarness } = require("./feature-harness.cjs");

function solar() {
  return createHarness("solar.js", {
    "#bill": "3000",
    "#tariff": "7",
    "#sun": "5",
    "#roof": "40",
    "#subsidy": "0",
    "#esc": "3"
  });
}

test("Solar calculator renders system size and financial estimates", () => {
  const app = solar();
  const output = app.el("#out").innerHTML;

  assert.match(output, /System size/);
  assert.match(output, /Net cost/);
  assert.match(output, /Monthly savings/);
  assert.match(output, /Payback/);
  assert.match(output, /25-yr net gain/);
});

test("Solar calculator rejects a zero monthly electricity bill", () => {
  const app = solar();
  app.el("#bill").value = "0";
  app.el("#calc").onclick();

  assert.match(app.el("#err").textContent, /monthly bill above 0/);
});

test("Solar calculator rejects invalid sunlight hours", () => {
  const app = solar();
  app.el("#sun").value = "12";
  app.el("#calc").onclick();

  assert.match(app.el("#err").textContent, /Sun hours/);
});

test("Solar calculator rejects an unsupported subsidy percentage", () => {
  const app = solar();
  app.el("#subsidy").value = "90";
  app.el("#calc").onclick();

  assert.match(app.el("#err").textContent, /Subsidy/);
});

test("Solar calculator identifies roof-limited system capacity", () => {
  const app = solar();
  app.el("#roof").value = "7";
  app.el("#calc").onclick();

  assert.match(app.el("#out").innerHTML, /Roof limits size/);
});

test("Solar reset restores all default calculation inputs", () => {
  const app = solar();
  app.el("#bill").value = "10000";
  app.el("#sun").value = "8";
  app.el("#reset").onclick();

  assert.equal(app.el("#bill").value, 3000);
  assert.equal(app.el("#sun").value, 5);
  assert.equal(app.el("#tariff").value, 7);
});
