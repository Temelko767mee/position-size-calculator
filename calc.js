// Position sizing for accounts and quotes in the same currency (e.g. USD).
(function (root) {
  function positionSize({ balance, riskPercent, entry, stop, contractSize, lotStep = 0.01 }) {
    const values = [balance, riskPercent, entry, stop, contractSize, lotStep];
    if (!values.every((v) => Number.isFinite(v) && v > 0)) return { error: "Fill in every field with a number above zero." };
    if (riskPercent > 100) return { error: "Risk cannot be more than 100%." };
    if (entry === stop) return { error: "Entry and stop-loss cannot be the same price." };

    const lossPerLot = Math.abs(entry - stop) * contractSize;
    const riskAmount = balance * (riskPercent / 100);
    // Round down so the real risk never exceeds the target.
    const steps = Math.floor(riskAmount / lossPerLot / lotStep + 1e-9);
    const lots = Number((steps * lotStep).toFixed(8));
    const actualRisk = lots * lossPerLot;
    return {
      lots,
      riskAmount,
      actualRisk,
      actualPercent: (actualRisk / balance) * 100,
      minLotRisk: lotStep * lossPerLot,
      side: stop < entry ? "Buy" : "Sell",
    };
  }
  const api = { positionSize };
  if (typeof module !== "undefined") module.exports = api;
  else root.Calc = api;
})(this);
