# Amer Karim — Transformer Efficiency and Losses (كفاءة المحول والقدرة المفقودة)

An Arabic electricity page for the transformer chapter: the efficiency worked out from meter readings, the iron and copper losses at a partial load with the load that gives the best efficiency, and the efficiency once the power factor is below one. Transformer-Turns-Ratio covers the turns and the ideal transformer; AC-Circuits says in its limits that it has no core loss, so this page takes the real one.

Live page: https://amerkarimhm.github.io/Amer-Karim-Transformer-Efficiency/

## What it does

**Card 1 — efficiency from the meters.** With the primary and secondary voltages and currents, and taking the power factor as one,

    P_in = V₁ I₁        P_out = V₂ I₂        η = P_out / P_in × 100

The page reports the input power, the output power, the loss in watts and the efficiency. It refuses readings where the output is larger than the input, because that is a measurement error, not a free-energy machine.

**Card 2 — iron and copper losses at a partial load.** The iron loss does not change with the load, while the copper loss goes with the square of the load fraction x,

    copper loss = x² P_cu(full load)        η = x P / (x P + P_iron + x² P_cu)

The page reports the copper loss at that load, the total loss, the efficiency, and the load fraction where the efficiency peaks, which is where the two losses are equal, `x = √(P_iron / P_cu)`.

**Card 3 — a power factor below one.** A real load draws

    P_out = V I cos φ        η = P_out / (P_out + losses)

The page reports the real output power, the apparent power in VA beside it, the input power and the efficiency, which is how a transformer feeding a motor behaves rather than a bank of lamps.

## Refusals (all in Arabic)

- A voltage or current of zero or less.
- Readings where the output power is larger than the input power.
- A negative loss, or both losses zero.
- A load fraction of zero or less, or above 2.
- A power factor of zero or less, or above 1.
- Anything that is not a number.

## Limits

- Card 1 assumes a power factor of one on both sides. If the load is inductive, use card 3, or the efficiency will read too high.
- The iron loss is taken as constant with load and with frequency. A real core's loss rises with both, and with the voltage.
- The copper loss is taken as a single figure at full load and scaled by the square of the load current, which assumes the winding resistance does not change with temperature.
- No magnetising current, no leakage reactance, no voltage regulation, and no inrush. The page says nothing about the transformer's temperature rise or its insulation class.
- The best-efficiency load is a pure number; the page does not check whether the transformer can actually be run there continuously.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
