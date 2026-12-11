/* The remembered product: the home page leads with the product this visitor looked at last. It is silent: no
 * prompt, no notice, no reset text (Neo 12-10; DIRECTION "WHAT LEADS"). Only the product id and a date are kept, in
 * this browser, for 90 days; nothing is sent to a server. readInterest and rememberInterest are
 * ms-environmental's (public/app.js at 3ab6181) with its service list swapped for our products (the ids of the home page's bands).
 * With no JavaScript, or on a first visit, the page stays in its written, MCP-first order.
 */
(() => {
  'use strict';
  const INTEREST_KEY = 'rhobear:interest:v1';
  const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
  const PRODUCTS = ['mcp', 'voice', 'speech', 'calls', 'herald', 'forge', 'gorho', 'api', 'server', 'reviews'];

  const forget = () => {try{localStorage.removeItem(INTEREST_KEY)}catch(e){/* storage blocked: nothing to remove */}};
  // Anything but a known product id with a real date from the last 90 days (no date, not a number, in the future,
  // not JSON) is dropped and removed.
  const readInterest = () => {
    try {
      const d = JSON.parse(localStorage.getItem(INTEREST_KEY) || 'null');
      const age = d && typeof d.at === 'number' && Number.isFinite(d.at) ? Date.now() - d.at : NaN;
      if(!d || !PRODUCTS.includes(d.id) || !(age >= 0 && age <= MAX_AGE_MS)){forget();return null}
      return d;
    }catch(e){forget();return null}
  };
  const rememberInterest = (id) => {
    if(!PRODUCTS.includes(id)) return;
    try{localStorage.setItem(INTEREST_KEY,JSON.stringify({id,at:Date.now()}))}catch(e){/* no persistence in restrictive browsers */}
  };

  const retag = (el, tag) => {
    const n = document.createElement(tag);
    for(const a of el.attributes) n.setAttribute(a.name, a.value);
    n.append(...el.childNodes); el.replaceWith(n);
  };
  // Home page only: put the remembered product's band first and give it the hero's headline and button.
  const main = document.querySelector('main[data-home]');
  const d = main && readInterest();
  const band = d && main.querySelector(`section[data-product="${d.id}"]`);
  if(band && band !== main.firstElementChild){
    const was = main.firstElementChild.querySelector('h1'); if(was) retag(was, 'h2');
    const h = band.querySelector('h2'); if(h) retag(h, 'h1');
    const cta = band.querySelector('[data-cta]'); if(cta){cta.classList.remove('more');cta.classList.add('btn')}
    band.querySelectorAll('.reveal').forEach(el => el.classList.remove('reveal'));
    main.prepend(band);
  }

  // A product page sets the interest; so does a click on a product link.
  if(document.body.dataset.product) rememberInterest(document.body.dataset.product);
  document.querySelectorAll('a[data-product]').forEach(a=>a.addEventListener('click',()=>rememberInterest(a.dataset.product)));
})();
