(function () {
  "use strict";

  var timers = new WeakMap();

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function render(el, config) {
    var tc = (config && config.tc1) || "#e8e8ff";
    var now = new Date();
    var text = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
    el.innerHTML =
      '<div style="box-sizing:border-box;width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:rgba(10,10,18,0.85);border:1px solid rgba(0,240,255,0.35);border-radius:6px;font-family:ui-monospace,monospace;font-size:clamp(18px,4vw,28px);font-weight:700;color:' +
      tc +
      ';letter-spacing:0.12em;">' +
      text +
      "</div>";
  }

  function startTimer(el) {
    stopTimer(el);
    var id = window.setInterval(function () {
      render(el, el.__aikaConfig || {});
    }, 1000);
    timers.set(el, id);
  }

  function stopTimer(el) {
    var id = timers.get(el);
    if (id != null) {
      window.clearInterval(id);
      timers.delete(el);
    }
  }

  window.AikaWidgets = window.AikaWidgets || {};
  window.AikaWidgets.demo_clock = {
    mount: function (el, config) {
      el.__aikaConfig = config || {};
      render(el, el.__aikaConfig);
      startTimer(el);
    },
    update: function (el, newConfig) {
      el.__aikaConfig = Object.assign({}, el.__aikaConfig || {}, newConfig || {});
      render(el, el.__aikaConfig);
    },
  };
})();
