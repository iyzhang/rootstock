(function () {
  "use strict";

  var frame = document.getElementById("frame-1SFnqKzfreI-ALNGQxeEHg");
  if (!frame) return;
  var container = frame.closest(".rs-donation");
  frame.title = "Rootstock Northwest donation form";

  // LGL sends both numeric heights and iFrame Resizer messages.
  window.addEventListener("message", function (event) {
    if (event.origin !== "https://secure.lglforms.com" ||
        event.source !== frame.contentWindow) return;

    var data = String(event.data);
    var prefix = "[iFrameSizer]" + frame.id + ":";
    if (data.indexOf(prefix) === 0) {
      data = data.slice(prefix.length).split(":")[0];
    }
    if (!/^\d+(\.\d+)?$/.test(data)) return;

    var height = Number(data);
    if (height > 0 && Number.isFinite(height)) {
      frame.style.height = Math.ceil(height) + "px";
      if (container) {
        container.style.setProperty("--rs-form-height", Math.ceil(height) + "px");
      }
    }
  });
})();
