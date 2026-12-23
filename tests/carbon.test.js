const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createHarness } = require("./feature-harness.cjs");

function carbon() {
  return createHarness("carbon.js", {
    "#km": "10",
    "#mode": "0.2",
    "#kwh": "100"
  });
}

test("Carbon calculator displays travel and electricity emissions", () => {
  const app = carbon();
  app.el("#calc").onclick();

  assert.match(app.el("#res").innerHTML, /Your monthly footprint/);
  assert.match(app.el("#res").innerHTML, /142 kg/);
  assert.match(app.el("#res").innerHTML, /Travel: 60 kg/);
  assert.match(app.el("#res").innerHTML, /Electricity: 82 kg/);
});

test("Carbon calculator rejects negative travel distance", () => {
  const app = carbon();
  app.el("#km").value = "-5";
  app.el("#calc").onclick();

  assert.match(app.el("#err").textContent, /non-negative/);
});

test("Carbon calculator rejects negative electricity usage", () => {
  const app = carbon();
  app.el("#kwh").value = "-10";
  app.el("#calc").onclick();

  assert.match(app.el("#err").textContent, /non-negative/);
});

test("Saving a carbon calculation adds an entry to history", () => {
  const app = carbon();
  app.el("#calc").onclick();
  app.el("#save").onclick();

  const history = app.saved.get("hist");
  assert.equal(history.length, 1);
  assert.equal(history[0].t, 142);
});

test("Carbon history retains only the latest ten entries", () => {
  const app = carbon();
  app.el("#calc").onclick();

  for (let i = 0; i < 12; i++) {
    app.el("#save").onclick();
  }

  assert.equal(app.saved.get("hist").length, 10);
});

test("Clearing carbon history removes saved entries", () => {
  const app = carbon();
  app.el("#calc").onclick();
  app.el("#save").onclick();
  app.el("#clearHist").onclick();

  assert.equal(JSON.stringify(app.saved.get("hist")), "[]");
  assert.match(app.el("#hist").innerHTML, /No saved entries/);
});

