'use strict';

function winterFoodPlan({ people, rate, days, buffer, ready, raw }) {
  // Fixed-point tenths prevent a whole meal from appearing due to floating-point noise.
  const dailyTenths = people * Math.round(rate * 10);
  const target = Math.ceil(dailyTenths * (days + buffer) / 10);
  const cookable = Math.floor(raw / 10);
  const available = ready + cookable;
  const missing = Math.max(0, target - available);
  const ingredients = Math.max(0, (target - ready) * 10 - raw);
  return {
    readyDays: Math.floor(ready * 10 / dailyTenths),
    bridge: Math.max(0, Math.ceil(dailyTenths * days / 10) - available),
    target, cookable, available, missing, ingredients,
    coverage: Math.floor(available * 100 / dailyTenths) / 10,
    cook: Math.max(0, target - ready),
    rice: Math.ceil(ingredients / 6),
    potatoes: Math.ceil(ingredients / 11),
    corn: Math.ceil(ingredients / 22)
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = winterFoodPlan;
} else {
  const el = id => document.getElementById('winter-' + id);
  const form = el('plan');
  const inputs = Array.from(form.querySelectorAll('input'));
  const number = n => n.toLocaleString('en-US');
  const write = (id, text) => { el(id).textContent = text; };

  function update() {
    const invalid = inputs.find(field => !field.validity.valid);
    for (const field of inputs) field.setAttribute('aria-invalid', String(!field.validity.valid));
    el('results').hidden = !!invalid;
    el('error').hidden = !invalid;
    if (invalid) {
      const kind = invalid.step === '1' ? 'a whole number' : 'a number in tenths';
      write('error', `Enter ${kind} from ${invalid.min} to ${invalid.max} for ${invalid.labels[0].textContent.toLowerCase()}.`);
      return;
    }
    const values = Object.fromEntries(inputs.map(f => [f.name, f.valueAsNumber]));
    const { days, buffer, ready } = values;
    const plan = winterFoodPlan(values);
    const { target, coverage, missing, cookable, ingredients, available, cook } = plan;
    el('results').classList.toggle('covered', !missing);
    write('status', !target ? 'No days to cover' : missing ? 'Food shortfall' : 'Target covered');
    write('days', `${number(coverage)} days of food at this rate · ${number(days + buffer)} days planned`);
    const stocked = Math.min(ready, target);
    el('ready').style.width = (target ? stocked * 100 / target : 0) + '%';
    el('cook').style.width = (target ? Math.min(target - stocked, cookable) * 100 / target : 0) + '%';
    write('stock', `${number(ready)} ready`);
    write('potential', `${number(cookable)} cookable`);
    write('target', number(target));
    write('gap', number(missing));
    write('buy', number(ingredients));
    const cooking = cook ? `Cook ${number(cook)} more simple meal${cook === 1 ? '' : 's'} in batches.` : 'No further cooking needed for this plan.';
    const advice = missing ? `Gather or trade for ${number(ingredients)} more raw unit${ingredients === 1 ? '' : 's'}.`
      : `Surplus after the reserve is ${number(available - target)} whole meal${available - target === 1 ? '' : 's'}.`;
    write('action', `${advice} ${cooking}`);
    const untilHarvest = plan.bridge ? `You still need ${number(plan.bridge)} meals before harvest, even after cooking your stock.` :
      missing ? 'Your food reaches harvest. Only the reserve is short.' : 'Harvest and reserve are both covered.';
    write('outage', `Without cooking: ${number(plan.readyDays)} full ${plan.readyDays === 1 ? 'day' : 'days'} on ready meals. ${untilHarvest}`);
    el('crops').hidden = !missing;
    for (const key of ['rice', 'potatoes', 'corn']) write(key, number(plan[key]) + (plan[key] === 1 ? ' tile' : ' tiles'));
  }

  form.addEventListener('input', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  form.addEventListener('submit', event => event.preventDefault());
  form.hidden = false;
  update();
}
