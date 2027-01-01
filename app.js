'use strict';
const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('nav button')];
const titles=['同一客户买了两次','原样复制 A102','新订单 A105'];
const notes=['两笔订单都来自青石。一笔春山订单已撤销。','表尾增加的记录与第二行完全一致。','对比第 2 题，只有最后一行的订单号发生了变化。'];
const entries=['','',''],feedback=['','',''],correct=[false,false,false];
let active=0;
function score(){
  $('score').textContent='答对 '+correct.filter(Boolean).length+' / 3';
  $('result').textContent=feedback[active];
  $('result').style.color=correct[active]?'var(--green)':'var(--red)';
}
function show(index){
  active=index;
  tabs.forEach((el,i)=>el.setAttribute('aria-pressed',i===index?'true':'false'));
  const rows=SheetCheck.fixture(index);
  $('tbody').replaceChildren();
  rows.forEach(([id,user,fen,state],j)=>{
    const tr=document.createElement('tr');
    if(j===4) tr.className='new';
    else if(state==='撤销') tr.className='off';
    [id,user,(fen/100).toLocaleString('en-US'),state].forEach(value=>{
      const td=document.createElement('td');td.textContent=value;tr.appendChild(td);
    });
    $('tbody').appendChild(tr);
  });
  $('title').textContent=titles[index];$('rows').textContent=rows.length+' 行模拟数据';
  $('note').textContent=notes[index];$('manual').hidden=true;$('msg').textContent='';
  $('amount').value=entries[active];score();
}
tabs.forEach((el,i)=>el.addEventListener('click',()=>show(i)));
$('copy').onclick=async()=>{
  const i=active,txt=SheetCheck.task(i);
  try {
    await navigator.clipboard.writeText(txt);
    if(active===i){$('msg').textContent='第 '+(i+1)+' 题已复制。';$('manual').hidden=true;}
  } catch(err){
    if(active!==i)return;
    $('msg').textContent='可在下方直接复制。';
    $('manual').hidden=false;$('manual').value=txt;$('manual').select();
  }
};
function download(name,data,mime){
  const url=URL.createObjectURL(new Blob([data],{type:mime}));
  const a=document.createElement('a'); a.href=url;a.download=name;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
$('csv').onclick=()=>download('orders-0'+(active+1)+'.csv','\ufeff'+SheetCheck.task(active).split('\n').slice(2).join('\r\n')+'\r\n','text/csv;charset=utf-8');
$('amount').oninput=()=>{
  entries[active]=$('amount').value;feedback[active]='';correct[active]=false;score();
};
$('answer').onsubmit=event=>{
  event.preventDefault();
  entries[active]=$('amount').value;
  const raw=entries[active].trim().replace(/^([¥￥])\s*/,'').replace(/元$/,'').trim().replace(/，/g,',');
  const expected=SheetCheck.sum(SheetCheck.fixture(active));
  correct[active]=false;
  if(!/^(?:\d{1,10}|\d{1,3}(?:,\d{3}){1,3})(?:\.\d{1,2})?$/.test(raw)){
    feedback[active]='请填写有效金额，最多两位小数。';
  }else {
    const cents=Math.round(Number(raw.replace(/,/g,''))*100);
    correct[active]=cents===expected.total;
    if(correct[active])feedback[active]='合计正确。应计入 '+expected.counted.join('、')+'。';
    else if(active===1&&cents===358000)feedback[active]='多算了 1,200 元。检查 A102 有没有被计入两次。';
    else if(active===2&&cents===238000)feedback[active]='少算了 1,200 元。A102 和 A105 的客户和金额相同，但订单号不同。';
    else feedback[active]='合计不符。请核对撤销状态和订单号，或展开对照结果。';
  }
  score();
};
const card=sheetReport();
$('chart').innerHTML=card;
$('export').onclick=()=>download('ai-field-notes-01.svg',card,'image/svg+xml;charset=utf-8');
show(0);
