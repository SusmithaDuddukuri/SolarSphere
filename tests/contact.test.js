const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createHarness } = require("./feature-harness.cjs");

function contact() {
  return createHarness("contact.js");
}

test("Contact form accepts valid customer information", () => {
  const app = contact();
  app.el("#n").value = "Taylor Customer";
  app.el("#e").value = "taylor@example.com";
  app.el("#msg").value = "I would like information about solar installation.";
  app.el("#send").onclick();

  assert.equal(app.el("#ok").hidden, false);
  assert.match(app.el("#okt").textContent, /Taylor Customer/);
});

test("Contact form rejects an invalid email address", () => {
  const app = contact();
  app.el("#n").value = "Taylor";
  app.el("#e").value = "not-an-email";
  app.el("#msg").value = "Please contact me about installation.";
  app.el("#send").onclick();

  assert.match(app.el("#ee").textContent, /valid email/);
  assert.equal(app.el("#ok").hidden, false);
});

test("Contact form requires a name of at least two characters", () => {
  const app = contact();
  app.el("#n").value = "A";
  app.el("#e").value = "taylor@example.com";
  app.el("#msg").value = "Please contact me about installation.";
  app.el("#send").onclick();

  assert.match(app.el("#en").textContent, /your name/);
});

test("Contact form rejects messages shorter than ten characters", () => {
  const app = contact();
  app.el("#n").value = "Taylor";
  app.el("#e").value = "taylor@example.com";
  app.el("#msg").value = "Short";
  app.el("#send").onclick();

  assert.match(app.el("#em").textContent, /at least 10 characters/);
});

test("Contact message counter follows input length", () => {
  const app = contact();
  app.el("#msg").value = "Solar question";
  app.el("#msg").dispatch("input");

  assert.equal(app.el("#cnt").textContent, "14/500");
});

test("Contact form clear action resets all user inputs", () => {
  const app = contact();
  app.el("#n").value = "Taylor";
  app.el("#e").value = "taylor@example.com";
  app.el("#msg").value = "Some message here";
  app.el("#cnt").textContent = "18/500";
  app.el("#clr").onclick();

  assert.equal(app.el("#n").value, "");
  assert.equal(app.el("#e").value, "");
  assert.equal(app.el("#msg").value, "");
  assert.equal(app.el("#cnt").textContent, "0/500");
});
