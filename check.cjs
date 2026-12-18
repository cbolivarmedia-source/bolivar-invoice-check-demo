// One USD product per fictional order. Amounts are whole cents.
// This small teaching example does not issue payment decisions.
function check(r) {
  const mismatch = [];
  const fields = ['orderedCases','receivedCases','unitsPerCase','billedUnits','centsPerCase','centsPerUnit'];
  const missing = fields.filter(f => !Number.isSafeInteger(r[f]) || r[f] < (f === 'receivedCases' ? 0 : 1) || r[f] > 1000000);
  if (missing.length) return { example:r.example, outcome:'needs_review', issues:[],
    reason:'Supply a valid whole number for ' + missing.join(', ') + '. Do not infer a pack size.' };
  const received = r.receivedCases*r.unitsPerCase;
  const available = Math.min(r.orderedCases, r.receivedCases)*r.unitsPerCase;
  if (r.billedUnits > available) mismatch.push('quantity');
  // Cross-multiply to avoid rounding a fractional unit price.
  if (r.centsPerUnit*r.unitsPerCase !== r.centsPerCase) mismatch.push('unit_price');
  const amount = cents => '$'+(cents/100).toFixed(2);
  return {
    example:r.example, outcome:mismatch.length ? 'defect' : 'pass', issues:mismatch,
    orderTotal:amount(r.orderedCases*r.centsPerCase),
    invoiceTotal:amount(r.billedUnits*r.centsPerUnit),
    receivedUnits:received, billedUnits:r.billedUnits, excessUnits:Math.max(0,r.billedUnits-available),
    agreedPerCase:amount(r.centsPerCase), billedEquivalentPerCase:amount(r.centsPerUnit*r.unitsPerCase),
    reason: mismatch.length ? 'Check '+mismatch.join(' and ').replace('_',' ')+ ' against the records.' : 'Within the received balance at the agreed price.'
  };
}
module.exports = check;
if (require.main === module) {
  const rows = require('./examples.json');
  console.log(JSON.stringify(rows.map(check),null,2));
}
