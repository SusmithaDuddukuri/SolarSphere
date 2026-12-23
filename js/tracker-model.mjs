export const TRACKER_LIMITS = Object.freeze({
  batteryCapacityKwh: 10,
  tickHours: 0.5,
  historyPoints: 48,
  maxLogEntries: 1000
});

export function createInitialState() {
  return {
    hour: 6,
    batteryPct: 50,
    generatedKwh: 0,
    consumedKwh: 0,
    importedKwh: 0,
    exportedKwh: 0,
    solarHistory: [],
    usageHistory: [],
    log: []
  };
}

export function formatClock(hours) {
  if (!Number.isFinite(hours)) {
    throw new TypeError("Hours must be a finite number.");
  }

  const normalized = ((hours % 24) + 24) % 24;
  const minutes = Math.floor(normalized * 60 + 1e-8);
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;

  return String(h).padStart(2, "0") + ":" +
    String(m).padStart(2, "0");
}

function validateState(state) {
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    throw new TypeError("A simulation state object is required.");
  }

  for (const field of [
    "hour", "batteryPct", "generatedKwh",
    "consumedKwh", "importedKwh", "exportedKwh"
  ]) {
    if (!Number.isFinite(state[field])) {
      throw new TypeError(field + " must be a finite number.");
    }
  }

  if (
    !Array.isArray(state.solarHistory) ||
    !Array.isArray(state.usageHistory) ||
    !Array.isArray(state.log)
  ) {
    throw new TypeError("Simulation history must be stored in arrays.");
  }
}

export function advanceSimulation(state, random = Math.random) {
  validateState(state);

  if (typeof random !== "function") {
    throw new TypeError("A random number generator function is required.");
  }

  function nextRandom() {
    const value = random();

    if (!Number.isFinite(value) || value < 0 || value >= 1) {
      throw new RangeError("Random values must be between 0 and 1.");
    }

    return value;
  }

  const hour = (state.hour + TRACKER_LIMITS.tickHours) % 24;
  const day = hour > 6 && hour < 18;

  const solarKw = day
    ? Math.max(0, Math.sin((hour - 6) / 12 * Math.PI)) * 5 +
      nextRandom() * 0.3
    : 0;

  const usageKw =
    1 + nextRandom() * 1.5 + (hour > 18 && hour < 23 ? 1.5 : 0);

  const batteryBeforeClamp =
    state.batteryPct +
    (solarKw - usageKw) * TRACKER_LIMITS.tickHours /
      TRACKER_LIMITS.batteryCapacityKwh * 100;

  const importedKwh = batteryBeforeClamp < 0
    ? -batteryBeforeClamp / 100 * TRACKER_LIMITS.batteryCapacityKwh
    : 0;

  const exportedKwh = batteryBeforeClamp > 100
    ? (batteryBeforeClamp - 100) / 100 *
      TRACKER_LIMITS.batteryCapacityKwh
    : 0;

  const batteryPct = Math.min(100, Math.max(0, batteryBeforeClamp));

  const sample = {
    time: formatClock(hour),
    solarKw,
    usageKw,
    batteryPct
  };

  const nextState = {
    ...state,
    hour,
    batteryPct,
    generatedKwh: state.generatedKwh + solarKw * TRACKER_LIMITS.tickHours,
    consumedKwh: state.consumedKwh + usageKw * TRACKER_LIMITS.tickHours,
    importedKwh: state.importedKwh + importedKwh,
    exportedKwh: state.exportedKwh + exportedKwh,
    solarHistory: [...state.solarHistory, solarKw]
      .slice(-TRACKER_LIMITS.historyPoints),
    usageHistory: [...state.usageHistory, usageKw]
      .slice(-TRACKER_LIMITS.historyPoints),
    log: [...state.log, sample].slice(-TRACKER_LIMITS.maxLogEntries)
  };

  return { state: nextState, sample };
}

export function toCsv(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("CSV export expects an array of records.");
  }

  const cell = value => {
    const text = String(value ?? "");
    return /[",\r\n]/.test(text)
      ? '"' + text.replace(/"/g, '""') + '"'
      : text;
  };

  const lines = [
    "time,solar_kw,usage_kw,battery_pct",
    ...records.map(record => {
      if (!record || typeof record !== "object") {
        throw new TypeError("Every CSV record must be an object.");
      }

      return [
        record.time,
        record.solarKw,
        record.usageKw,
        record.batteryPct
      ].map(cell).join(",");
    })
  ];

  return lines.join("\r\n");
}