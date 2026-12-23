const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function createHarness(file, defaults = {}) {
  const elements = new Map();
  const saved = new Map();
  const notifications = [];
  const downloads = [];
  let lastModal = null;

  function element(id) {
    if (!elements.has(id)) {
      const node = {
        value: defaults[id] ?? "",
        textContent: "",
        innerHTML: "",
        disabled: false,
        checked: false,
        selectedIndex: 0,
        hidden: false,
        style: {},
        dataset: {},
        listeners: {},
        attributes: {},
        classList: {
          add() {},
          remove() {},
          toggle() {}
        },
        addEventListener(type, fn) {
          (this.listeners[type] ||= []).push(fn);
        },
        dispatch(type, event = {}) {
          const e = Object.assign({ target: this }, event);
          (this.listeners[type] || []).forEach(fn => fn.call(this, e));
        },
        setAttribute(k, v) { this.attributes[k] = String(v); },
        getAttribute(k) { return this.attributes[k]; },
        hasAttribute(k) { return k in this.attributes; },
        focus() {},
        select() {},
        remove() {},
        appendChild() {},
        click() {}
      };
      elements.set(id, node);
    }
    return elements.get(id);
  }

  const context = {
    clearRect() {},
    fillRect() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    fillText() {}
  };

  const UI = {
    $: element,
    esc(value) {
      return String(value ?? "").replace(/[&<>"']/g, c =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
      );
    },
    toast(message, type) {
      notifications.push({ message, type });
    },
    store: {
      get(key, fallback) {
        return saved.has(key) ? saved.get(key) : fallback;
      },
      set(key, value) {
        saved.set(key, value);
      }
    },
    fitCanvas(canvas, height) {
      return { x: context, w: 600, h: height };
    },
    cssVar() { return "#777"; },
    modal(options) { lastModal = options; }
  };

  const document = {
    body: { appendChild() {},
        click() {} },
    createElement() { return element("created-element"); }
  };

  const window = {
    addEventListener() {},
    dispatchEvent() {},
    print() {},
    scrollTo() {}
  };

  const source = fs.readFileSync(
    path.join(__dirname, "..", "js", file),
    "utf8"
  );

  vm.runInNewContext(source, {
    UI,
    document,
    window,
    navigator: {
      clipboard: { writeText: () => Promise.resolve() }
    },
    Date,
    Math,
    Blob: class {
      constructor(parts, options) {
        this.parts = parts;
        this.options = options;
      }
    },
    URL: {
      createObjectURL(blob) {
        downloads.push(blob);
        return "blob:solar-test";
      },
      revokeObjectURL() {}
    },
    setTimeout(fn) { fn(); return 1; },
    console
  }, { filename: file });

  return { el: element,
    saved,
    notifications,
    getModal: () => lastModal, downloads };
}

module.exports = { createHarness };
