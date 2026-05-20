(function () {
  "use strict";

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render(el, config) {
    var title = (config && config.title) || "Hello from your plugin repo!";
    var accent = (config && config.c1) || "#00f0ff";
    var bg = (config && config.bg) || "#0a0a12";
    el.innerHTML =
      '<div style="box-sizing:border-box;width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:12px 16px;background:' +
      esc(bg) +
      ';border:2px solid ' +
      esc(accent) +
      ';border-radius:8px;font-family:system-ui,sans-serif;color:' +
      esc(accent) +
      ';letter-spacing:0.04em;">' +
      '<span style="font-size:clamp(14px,2.5vw,22px);font-weight:600;text-align:center;line-height:1.3;">' +
      esc(title) +
      "</span></div>";
  }

  window.AikaWidgets = window.AikaWidgets || {};
  window.AikaWidgets.demo_hello = {
    mount: function (el, config) {
      el.__aikaConfig = config || {};
      render(el, el.__aikaConfig);
    },
    update: function (el, newConfig) {
      el.__aikaConfig = Object.assign({}, el.__aikaConfig || {}, newConfig || {});
      render(el, el.__aikaConfig);
    },
  };
})();
