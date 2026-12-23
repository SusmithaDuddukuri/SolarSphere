
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

test("SolarSphere homepage exists", () => {
  assert.ok(fs.existsSync(path.join(root, "index.html")));
});

test("All main website pages exist", () => {
  for (const page of [
    "index.html",
    "solar.html",
    "tracker.html",
    "carbon.html",
    "chargers.html",
    "contact.html",
    "404.html"
  ]) {
    assert.ok(fs.existsSync(path.join(root, page)), `${page} is missing`);
  }
});

test("Main CSS stylesheet exists", () => {
  assert.ok(fs.existsSync(path.join(root, "css", "style.css")));
});

test("All application JavaScript files exist", () => {
  for (const file of [
    "app.js",
    "solar.js",
    "tracker.js",
    "carbon.js",
    "chargers.js",
    "contact.js"
  ]) {
    assert.ok(fs.existsSync(path.join(root, "js", file)), `${file} is missing`);
  }
});

test("HTML pages contain valid basic document structure", () => {
  for (const page of [
    "index.html",
    "solar.html",
    "tracker.html",
    "carbon.html",
    "chargers.html",
    "contact.html"
  ]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /<!doctype html>/i, `${page}: missing doctype`);
    assert.match(html, /<html[\s>]/i, `${page}: missing html element`);
    assert.match(html, /<head[\s>]/i, `${page}: missing head`);
    assert.match(html, /<body[\s>]/i, `${page}: missing body`);
  }
});

test("Feature foundation directories contain JavaScript modules", () => {
  const base = path.join(root, "feature-foundations");
  assert.ok(fs.existsSync(base), "Feature foundations directory missing");

  const folders = fs.readdirSync(base);
  const modules = folders.flatMap(folder => {
    const folderPath = path.join(base, folder);
    if (!fs.statSync(folderPath).isDirectory()) return [];
    return fs.readdirSync(folderPath)
      .filter(file => file.endsWith(".mjs"));
  });

  assert.ok(modules.length > 0, "No feature modules found");
});
