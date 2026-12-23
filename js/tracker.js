import {
  createInitialState,
  advanceSimulation,
  toCsv
} from "./tracker-model.mjs";

(function () {
  var UI = window.UI;
  var $ = UI.$;
  var canvas = $("#chart");
  var timer = null;
  var state = createInitialState();

  function draw() {
    var frame = UI.fitCanvas(canvas, 300);
    var x = frame.x;
    var w = frame.w;
    var h = frame.h;

    x.clearRect(0, 0, w, h);
    x.strokeStyle = UI.cssVar("--bd");
    x.fillStyle = UI.cssVar("--mut");
    x.font = "11px system-ui";

    for (var i = 0; i <= 7; i++) {
      var y = 10 + (h - 30) * (1 - i / 7);
      x.beginPath();
      x.moveTo(30, y);
      x.lineTo(w, y);
      x.stroke();
      x.fillText(String(i), 8, y + 4);
    }

    [
      { values: state.solarHistory, color: "#f59e0b" },
      { values: state.usageHistory, color: "#2563eb" }
    ].forEach(function (series) {
      var values = series.values;
      if (!values.length) return;

      x.beginPath();
      x.strokeStyle = series.color;
      x.lineWidth = 2.5;

      values.forEach(function (value, index) {
        var px = 30 + (
          values.length === 1
            ? 0
            : index * (w - 30) / (values.length - 1)
        );
        var py = 10 + (h - 30) * (1 - value / 7);

        if (index === 0) x.moveTo(px, py);
        else x.lineTo(px, py);
      });

      x.stroke();
    });

    x.fillStyle = UI.cssVar("--mut");
    x.fillText("kW", 8, h - 4);
  }

  function tick() {
    var result = advanceSimulation(state);
    state = result.state;

    var sample = result.sample;

    $("#clock").textContent = sample.time;
    $("#s").textContent = sample.solarKw.toFixed(2) + " kW";
    $("#u").textContent = sample.usageKw.toFixed(2) + " kW";
    $("#b").textContent = sample.batteryPct.toFixed(0) + "%";
    $("#fill").style.width = sample.batteryPct + "%";

    $("#tg").textContent = state.generatedKwh.toFixed(1) + " kWh";
    $("#tu").textContent = state.consumedKwh.toFixed(1) + " kWh";
    $("#ti").textContent = state.importedKwh.toFixed(1) + " kWh";
    $("#te").textContent = state.exportedKwh.toFixed(1) + " kWh";

    draw();
  }

  function run() {
    clearInterval(timer);
    timer = setInterval(tick, Number($("#speed").value));
  }

  $("#start").onclick = function () {
    if (timer !== null) return;
    run();
    $("#status").textContent = "Running";
  };

  $("#stop").onclick = function () {
    clearInterval(timer);
    timer = null;
    $("#status").textContent = "Stopped";
  };

  $("#reset").onclick = function () {
    clearInterval(timer);
    timer = null;
    state = createInitialState();

    ["s", "u", "b"].forEach(function (key) {
      $("#" + key).textContent = "--";
    });

    $("#clock").textContent = "--:--";
    $("#fill").style.width = "0";

    ["tg", "tu", "ti", "te"].forEach(function (key) {
      $("#" + key).textContent = "0.0 kWh";
    });

    $("#status").textContent = "Stopped";
    draw();
    UI.toast("Simulation reset");
  };

  $("#speed").onchange = function () {
    if (timer !== null) run();
  };

  $("#csv").onclick = function () {
    if (!state.log.length) {
      return UI.toast("Run the simulation first", "err");
    }

    var blob = new Blob([toCsv(state.log)], {
      type: "text/csv;charset=utf-8"
    });

    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");

    a.href = url;
    a.download = "energy-log.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 0);

    UI.toast("CSV exported", "ok");
  };

  window.addEventListener("resize", draw);
  window.addEventListener("themechange", draw);
  draw();
})();