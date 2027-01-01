// Same computed results for the offline report and the published card.
(function(root) {
  'use strict';
  const engine = typeof module === 'object' ? require('./check.js') : root.SheetCheck;
  const modes=['none','amount','id'];
  const labels=['直接累加','按客户和金额去重','按订单号去重'];
  function report(){
    const fmt=n=>new Intl.NumberFormat('en-US').format(n/100);
    const ink='#f7efdf', gold='#f6b879', muted='#bbc7d4', paper='#0b1522';
    let parts=['<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1140" viewBox="0 0 1440 1140" role="img" aria-labelledby="title"><title id="title">三种算法对四笔模拟订单的检验结果，金额单位为元</title><rect width="1440" height="1140" fill="'+paper+'"/>'];
    function label(x,y,txt,sz=38,c=ink,wt=500,anchor='start',face='PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif',space=0){
      parts.push('<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="'+face+'" font-size="'+sz+'" font-weight="'+wt+'" text-anchor="'+anchor+'" letter-spacing="'+space+'">'+txt+'</text>');
    }
    function rect(x,y,w,h,fill){parts.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>')}
    rect(74,65,7,34,gold);
    label(102,92,'PHOENIX',32,gold,700,'start','Georgia, serif',4);
    label(1360,92,'AI FIELD NOTES     /     01',29,muted,500,'end','Arial, sans-serif',3);
    label(74,215,'三种算法都算对了。再加一行呢？',76,ink,700);
    label(76,297,'模拟订单  /  只算成交，同一订单号只算一次。',39,muted);
    rect(76,345,1286,1,'#576576');
    label(76,422,'原表',37,gold,600);
    label(310,422,'A101   680',37);label(571,422,'A102   1,200',37);label(857,422,'A103   900',37,'#96a1b1');rect(854,407,188,3,'#cba584');label(1059,421,'撤销',27,'#b7c2cd');label(1360,422,'A104   500',37,ink,500,'end');
    label(76,502,'多复制一行',37,gold,600);label(310,502,'把 A102 原样复制到表尾，总额应当不变。',38);
    label(76,577,'只改订单号',37,gold,600);label(310,577,'把副本改成 A105，同一客户又买了一单。',38);
    rect(76,634,1286,62,'#1a293b');
    const cx=[629,919,1214];
    label(99,678,'计算方法',33,muted);
    ['原表','多复制一行','只改订单号'].forEach((s,i)=>label(cx[i],678,s,33,muted,500,'middle'));
    modes.forEach((mode,r)=>{
      let y=761+95*r;
      if (mode==='id') rect(76,y-61,1286,94,'#153337');
      label(99,y,labels[r],38,mode==='id'?'#a2ebd5':ink,600);
      for(let i=0;i<3;i++){
        let rows=engine.fixture(i),v=engine.sum(rows,mode).total,bad=v!==engine.sum(rows).total;
        label(cx[i],y,fmt(v),46,bad?'#ff9b86':(mode==='id'?'#a2ebd5':ink),600,'middle','Arial, sans-serif');
        if(bad) label(cx[i]+93,y-3,'×',41,'#ff9b86',700);
      }
      rect(76,y+34,1286,1,'#364654');
    });
    label(76,1072,'一关防止多算，另一关防止误删。',39,gold,600);
    label(1363,1072,'金额单位为元',30,muted,500,'end');
    parts.push('</svg>');
    return parts.join('');
  }
  if(typeof module==='object' && module.exports)module.exports=report;
  else root.sheetReport=report;
})(globalThis);
