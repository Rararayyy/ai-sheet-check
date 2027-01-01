// All amounts are integer fen. The dataset is synthetic. No network or customer data.
(function(root){
  'use strict';
  const base = [
    ['A101', '青石', 68000, '成交'],
    ['A102', '青石', 120000, '成交'],
    ['A103', '春山', 90000, '撤销'],
    ['A104', '北桥', 50000, '成交']
  ];
  function fixture(i) {
    if (![0,1,2].includes(i)) throw new RangeError('Unknown test case');
    const rows=base.map(row=>row.slice());
    if (i>0) rows.push([i===1?'A102':'A105', ...base[1].slice(1)]);
    return rows;
  }
  function sum(rows, mode='id') {
    if (!['id','none','amount'].includes(mode)) throw new RangeError('Unknown method');
    const keys=new Set(), counted=[];
    let total=0;
    for (const [id,customer,amount,status] of rows) {
      if (status!=='成交') continue;
      const key=mode==='id'?id:JSON.stringify([customer,amount]);
      if (mode!=='none' && keys.has(key)) continue;
      keys.add(key);
      counted.push(id);
      total+=amount;
    }
    return {total,counted};
  }
  function task(i) {
    const data = fixture(i).map(([id,client,amount,state])=>[id,client,(amount/100).toFixed(2),state].join(','));
    return ['只统计成交订单。相同订单号的重复记录只计一次。请列出计入的订单号，逐行说明排除的原因，最后给出合计金额（元）。','','订单号,客户,金额（元）,状态',...data].join('\n');
  }
  const api={fixture,sum,task};
  if (typeof module==='object' && module.exports) module.exports=api;
  else root.SheetCheck=api;
})(globalThis);
