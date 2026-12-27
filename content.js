// Runs in the ISOLATED world at document_start, before page scripts.
// Capture-phase listener registered first, so page handlers registered
// later (in either world) never receive the event. Also serves as a
// fallback on browsers too old for MAIN-world content scripts.
window.addEventListener('contextmenu', (e) => {
  e.stopPropagation();
  e.stopImmediatePropagation();
}, true);

const clearHandlers = () => {
  document.oncontextmenu = null;
  if (document.body) document.body.oncontextmenu = null;
  document.querySelectorAll('*').forEach((el) => {
    el.oncontextmenu = null;
  });
};

clearHandlers();
document.addEventListener('DOMContentLoaded', clearHandlers);
