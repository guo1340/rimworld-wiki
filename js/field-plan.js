(() => {
  'use strict';
  // For each feasible size of A only the smallest adequate B can be optimal.
  // Bounds in the form keep integer products below 2^53.
  function plan(target, stored, capA, sampleA, yieldA, capB, sampleB, yieldB) {
    const need = Math.max(0, target - stored);
    const harvest = (tiles, sample, units) => Math.floor(tiles * units / sample);
    const maxA = harvest(capA, sampleA, yieldA);
    const maxB = harvest(capB, sampleB, yieldB);
    const goal = Math.min(need, maxA + maxB);
    let best;
    for (let a = 0; a <= capA; a++) {
      const pickedA = harvest(a, sampleA, yieldA);
      const left = Math.max(0, goal - pickedA);
      if (left > maxB) continue;
      const b = left ? Math.ceil(left * sampleB / yieldB) : 0;
      const units = pickedA + harvest(b, sampleB, yieldB);
      if (!best || a + b < best.tiles || (a + b === best.tiles && units < best.units)) {
        best = {a, b, tiles: a + b, units, balance: stored + units - target};
      }
    }
    return best;
  }
  const panel = document.querySelector('#field-inputs');
  const inputs = [...panel.querySelectorAll('input')];
  const output = panel.querySelector('[role="status"]');
  const detail = panel.querySelector('.field-detail');
  function update() {
    if (inputs.some(input => !input.validity.valid)) {
      output.textContent = 'Enter whole numbers within the limits below.';
      detail.textContent = '';
      return;
    }
    const {a, b, tiles, units, balance} = plan(...inputs.map(input => input.valueAsNumber));
    output.textContent = tiles + (tiles === 1 ? ' tile' : ' tiles') + ' · A × ' + a + ' · B × ' + b;
    const result = balance < 0 ? 'Short by ' + (-balance) + ' even at maximum output.' :
      balance ? balance + ' above target.' : 'Target met exactly.';
    detail.textContent = 'Expected harvest of ' + units + ' units. ' + result;
  }
  panel.addEventListener('input', update);
  panel.querySelector('button').addEventListener('click', () => {
    inputs.forEach(input => input.value = input.defaultValue);
    update();
  });
  update();
  panel.hidden = false;
})();
