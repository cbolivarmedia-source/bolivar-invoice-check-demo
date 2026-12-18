const test = require('node:test');
const assert = require('node:assert/strict');
const check = require('./check.cjs');
const cases = require('./examples.json');
const [equal, match, missing, partial] = cases;
test('Equal totals, wrong quantity and price', () => {
  const r=check(equal);
  assert.equal(r.orderTotal,'$240.00');
  assert.equal(r.orderTotal,r.invoiceTotal);
  assert.equal(r.outcome,'defect');
  assert.deepEqual(r.issues,['quantity','unit_price']);
  assert.equal(r.excessUnits,120);
});
test('Case and unit conversion matches',()=>assert.equal(check(match).outcome,'pass'));
test('Unknown factor needs review',()=>assert.equal(check(missing).outcome,'needs_review'));
test('Partial delivery is 24 units short',()=>{
  assert.equal(check(partial).excessUnits,24);
  assert.deepEqual(check(partial).issues,['quantity']);
});
test('Partial billing within balance is allowed',()=>assert.equal(check({...match,billedUnits:50}).outcome,'pass'));
test('Quantity also limited by order',()=>assert.deepEqual(check({...match,receivedCases:12,billedUnits:121}).issues,['quantity']));
test('One-cent difference is detectable',()=>assert.deepEqual(check({...match,centsPerUnit:201}).issues,['unit_price']));
test('Zero received is a real quantity',()=>assert.equal(check({...match,receivedCases:0}).excessUnits,120));
test('Invalid inputs cannot pass',()=>{
  for(const v of [0,1.2,-7,undefined,'12',1000001]) assert.equal(check({...match,unitsPerCase:v}).outcome,'needs_review');
});
