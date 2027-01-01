const {test}=require('node:test');
const assert=require('node:assert/strict');
const {fixture,sum,task}=require('./check.js');
for (const [i,expected,ids] of [
  [0,238000,['A101','A102','A104']],
  [1,238000,['A101','A102','A104']],
  [2,358000,['A101','A102','A104','A105']]
]) {
  test('case '+i+' counts the correct IDs and is order-independent',()=>{
    const rows=fixture(i);
    assert.deepEqual(sum(rows),{total:expected,counted:ids});
    assert.equal(sum([...rows].reverse()).total,expected);
  });
}
test('the two extra-row cases differ only by the final ID',()=>{
  assert.equal(task(2).replace('A105','A102'),task(1));
});
test('both flawed implementations pass the initial sample and fail different controls',()=>{
  assert.deepEqual([0,1,2].map(i=>sum(fixture(i),'none').total),[238000,358000,358000]);
  assert.deepEqual([0,1,2].map(i=>sum(fixture(i),'amount').total),[238000,238000,238000]);
});
test('identical rows are idempotent, distinct IDs remain distinct',()=>{
  const rows=fixture(2);
  assert.equal(sum(rows.concat(rows)).total,358000);
  assert.equal(sum([]).total,0);
});
test('the challenge never leaks the expected totals',()=>{
  for (const n of [0,1,2]) assert.doesNotMatch(task(n),/2380|3580/);
});
