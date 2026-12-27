// Runs in the page's MAIN world at document_start, before page scripts.
// Neutralizes preventDefault() calls for contextmenu events only, so the
// browser's native right-click menu is never cancelled by the page.
(() => {
  if (window.__enableRightClickInstalled) return;
  window.__enableRightClickInstalled = true;

  const originalPreventDefault = Event.prototype.preventDefault;
  Event.prototype.preventDefault = function () {
    if (this.type !== 'contextmenu') return originalPreventDefault.call(this);
  };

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
})();
