(function () {
  'use strict';
  try {
  var root = document.getElementById("__P__-root");
  if (!root || root.dataset.waInit) return;
  root.dataset.waInit = "1";
  var wa = root.querySelector(".__P__-wa");
  if (wa && document.body) document.body.appendChild(wa);
  } catch (e) {}
})();
