const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createHarness } = require("./feature-harness.cjs");

function chargers() {
  return createHarness("chargers.js", {
    "#q": "",
    "#type": "",
    "#conn": "",
    "#sort": "kw",
    "#avail": "",
    "#favonly": ""
  });
}

function click(app, container, action, id) {
  app.el(container).dispatch("click", {
    target: {
      closest() {
        return { dataset: { act: action, id: String(id) } };
      }
    }
  });
}

test("Charger directory initially renders all ten stations", () => {
  const app = chargers();
  assert.match(app.el("#count").textContent, /10 of 10/);
});

test("Charger search filters stations by city", () => {
  const app = chargers();
  app.el("#q").value = "Vijayawada";
  app.el("#q").dispatch("input");

  assert.match(app.el("#list").innerHTML, /SunDock/);
  assert.doesNotMatch(app.el("#list").innerHTML, /GreenPlug Hub/);
});

test("Favourite action saves a station preference", () => {
  const app = chargers();
  click(app, "#list", "fav", 1);

  assert.equal(JSON.stringify(app.saved.get("favs")), "[1]");
  assert.match(app.el("#list").innerHTML, /aria-pressed="true"/);
});

test("Removing a favourite updates saved preferences", () => {
  const app = chargers();
  click(app, "#list", "fav", 1);
  click(app, "#list", "fav", 1);

  assert.equal(JSON.stringify(app.saved.get("favs")), "[]");
});

test("Available filter excludes busy stations", () => {
  const app = chargers();
  app.el("#avail").checked = true;
  app.el("#avail").dispatch("change");

  assert.doesNotMatch(app.el("#list").innerHTML, /SunDock/);
  assert.match(app.el("#list").innerHTML, /GreenPlug Hub/);
});

test("Reservation confirmation saves the selected time slot", () => {
  const app = chargers();
  click(app, "#list", "res", 1);

  const modal = app.getModal();
  assert.ok(modal, "Reservation dialog should open");

  modal.onOk({
    querySelector() {
      return { value: "11:00" };
    }
  });

  assert.equal(app.saved.get("res")[1], "11:00");
  assert.match(app.el("#mine").innerHTML, /11:00/);
  assert.match(app.el("#list").innerHTML, /Reserved 11:00/);
});

test("Cancelling a reservation removes it from saved state", () => {
  const app = chargers();
  click(app, "#list", "res", 1);
  app.getModal().onOk({
    querySelector() { return { value: "11:00" }; }
  });

  click(app, "#list", "cancel", 1);

  assert.equal(app.saved.get("res")[1], undefined);
  assert.match(app.el("#mine").innerHTML, /No reservations yet/);
});

test("Clear filters restores the full station directory", () => {
  const app = chargers();
  app.el("#q").value = "Vijayawada";
  app.el("#q").dispatch("input");
  app.el("#clear").onclick();

  assert.equal(app.el("#q").value, "");
  assert.match(app.el("#count").textContent, /10 of 10/);
});

