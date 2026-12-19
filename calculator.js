// Simple Naver Ads budget calculator. All figures are in KRW and are estimates.
(function () {
  const form = document.getElementById('calc');
  if (!form) return;

  const $ = id => document.getElementById(id);
  const num = id => Math.max(0, parseFloat($(id).value) || 0);
  const won = n => '₩' + Math.round(n).toLocaleString('en-US');
  const n1 = n => (Math.round(n * 10) / 10).toLocaleString('en-US');

  function update() {
    const spend = num('c-spend');
    const cpc = num('c-cpc');
    const rate = num('c-rate') / 100;
    const fee = num('c-fee') / 100;
    const target = num('c-target');

    const clicks = cpc > 0 ? spend / cpc : 0;
    const conv = clicks * rate;
    const total = spend * (1 + fee);

    $('o-clicks').textContent = n1(clicks);
    $('o-conv').textContent = n1(conv);
    $('o-total').textContent = won(total);
    $('o-cpa').textContent = conv > 0 ? won(total / conv) : '–';
    $('o-need').textContent = rate > 0 && cpc > 0 && target > 0 ? won((target / rate) * cpc) : '–';
  }

  form.addEventListener('input', update);
  form.addEventListener('submit', e => e.preventDefault());
  update();
})();
