const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const modelPath = pathToFileURL(
  path.resolve(__dirname, "../js/tracker-model.mjs")
).href;

async function model() {
  return import(modelPath);
}

test("Tracker initializes with a 50 percent battery", async () => {
  const m = await model();
  const state = m.createInitialState();

  assert.equal(state.hour, 6);
  assert.equal(state.batteryPct, 50);
  assert.equal(state.generatedKwh, 0);
  assert.equal(state.consumedKwh, 0);
  assert.deepEqual(state.log, []);
});

test("Clock formatting handles midnight and half-hour intervals", async () => {
  const m = await model();

  assert.equal(m.formatClock(0), "00:00");
  assert.equal(m.formatClock(6.5), "06:30");
  assert.equal(m.formatClock(23.5), "23:30");
  assert.equal(m.formatClock(24), "00:00");
  assert.equal(m.formatClock(-0.5), "23:30");
});

test("Clock formatting rejects non-finite input", async () => {
  const m = await model();

  assert.throws(() => m.formatClock(NaN), /finite number/);
});

test("Simulation advances time and records energy readings", async () => {
  const m = await model();
  const initial = m.createInitialState();
  const result = m.advanceSimulation(initial, () => 0.5);

  assert.equal(result.state.hour, 6.5);
  assert.equal(result.sample.time, "06:30");
  assert.ok(result.sample.solarKw >= 0);
  assert.ok(result.sample.usageKw > 0);
  assert.equal(result.state.log.length, 1);
  assert.equal(initial.log.length, 0);
});

test("Battery percentage never exceeds 100 and excess energy is exported", async () => {
  const m = await model();
  const initial = {
    ...m.createInitialState(),
    hour: 12,
    batteryPct: 100
  };

  const result = m.advanceSimulation(initial, () => 0);

  assert.equal(result.state.batteryPct, 100);
  assert.ok(result.state.exportedKwh > 0);
  assert.equal(result.state.importedKwh, 0);
});

test("Battery percentage never falls below zero and deficits are imported", async () => {
  const m = await model();
  const initial = {
    ...m.createInitialState(),
    hour: 18,
    batteryPct: 0
  };

  const result = m.advanceSimulation(initial, () => 0);

  assert.equal(result.state.batteryPct, 0);
  assert.ok(result.state.importedKwh > 0);
  assert.equal(result.state.exportedKwh, 0);
});

test("Chart history remains limited to 48 readings", async () => {
  const m = await model();
  let state = m.createInitialState();

  for (let i = 0; i < 60; i++) {
    state = m.advanceSimulation(state, () => 0.5).state;
  }

  assert.equal(state.solarHistory.length, 48);
  assert.equal(state.usageHistory.length, 48);
});

test("Simulation log is capped at 1000 entries", async () => {
  const m = await model();
  let state = m.createInitialState();

  for (let i = 0; i < 1050; i++) {
    state = m.advanceSimulation(state, () => 0.5).state;
  }

  assert.equal(state.log.length, 1000);
  assert.equal(state.log[0].time, "07:30");
});

test("CSV export includes column headers and simulation readings", async () => {
  const m = await model();
  const csv = m.toCsv([
    { time: "06:30", solarKw: 1.25, usageKw: 0.8, batteryPct: 52 }
  ]);

  assert.match(csv, /^time,solar_kw,usage_kw,battery_pct/);
  assert.match(csv, /06:30,1\.25,0\.8,52/);
});

test("CSV export safely escapes commas and quotation marks", async () => {
  const m = await model();
  const csv = m.toCsv([
    { time: '08:00, "peak"', solarKw: 2, usageKw: 1, batteryPct: 60 }
  ]);

  assert.match(csv, /"08:00, ""peak"""/);
});

test("CSV export rejects invalid input", async () => {
  const m = await model();

  assert.throws(() => m.toCsv("not an array"), /array of records/);
  assert.throws(() => m.toCsv([null]), /record must be an object/i);
});

test("Simulation rejects invalid random values", async () => {
  const m = await model();

  assert.throws(
    () => m.advanceSimulation(m.createInitialState(), () => 1),
    /between 0 and 1/
  );
});


