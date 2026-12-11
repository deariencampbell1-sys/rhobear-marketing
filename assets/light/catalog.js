// The catalog's kind filter: a chip shows only that kind's rows; the first chip shows them all.
document.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-filter] button.chip');
  if (!chip) return;
  const group = chip.parentElement, all = chip === group.querySelector('button.chip');
  group.querySelectorAll('button.chip').forEach((b) => { b.classList.toggle('on', b === chip); b.setAttribute('aria-pressed', String(b === chip)); });
  document.querySelectorAll(`tr[data-${group.dataset.filter}]`).forEach((r) => { r.hidden = !all && r.dataset[group.dataset.filter] !== chip.textContent; });
});
