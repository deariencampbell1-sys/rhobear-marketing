/* The Voice page's try-it boxes. The widget (api.rhobear.ai/try/widget.js, rhobear-builds cloud/docs/FREE-TRIES.md)
 * draws over each [data-rhobear-try] box in a shadow root while the free tries are switched on, marks each box it drew
 * (host.rhobearTry === true), and tells the page with a "rhobear-try" event. Its event speaks for the whole site, not
 * for one box: it may skip a box (calls switched off) or fail drawing one. So each box decides for itself: a box the
 * widget drew is the widget; any other box says trying is closed. Until the widget answers, a box says "Loading"; with
 * no JavaScript it says only its <noscript> line. Nothing here signs anyone in or sends anything.
 */
(() => {
  'use strict';
  const boxes = () => document.querySelectorAll('[data-rhobear-try]');
  const set = (b, state) => {
    const wait = b.querySelector('[data-try-wait]'), off = b.querySelector('[data-try-off]');
    if (wait) wait.hidden = state !== 'wait';
    if (off) off.hidden = state !== 'off';
    // A box the widget began but did not finish (never marked) has an empty shadow root, which hides the page's own
    // words: show them. A marked box is the widget's: its controls are never touched, however late its event is.
    if (state === 'off' && b.rhobearTry !== true && b.shadowRoot && !b.shadowRoot.querySelector('slot')) b.shadowRoot.replaceChildren(document.createElement('slot'));
  };
  boxes().forEach((b) => set(b, 'wait'));
  let settled = false;
  document.addEventListener('rhobear-try', (e) => {
    settled = true;
    const on = !!(e.detail && e.detail.enabled);
    boxes().forEach((b) => set(b, on && b.rhobearTry === true ? 'on' : 'off'));
  });
  // The widget loads after this script (both defer, in order); give it time, then call every box closed.
  addEventListener('load', () => setTimeout(() => { if (!settled) boxes().forEach((b) => { if (b.rhobearTry !== true) set(b, 'off'); }); }, 8000));
})();
