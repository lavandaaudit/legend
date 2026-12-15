/* IBONARIUM KYIV — quest28.js (БАТЧ 30 «СЮЖЕТ БІЛЬШИЙ», запит гравця:
   «сюжет розширити — більше квестів»).
   КВЕСТ «СХОВАНКИ КИЄВА»: обійти ВСІ схованки міста (wd.safes) — у кожній
   залишити запис для вцілілих і поповнити запас. Прогрес у журналі великої
   карти (TAB/M) — клік по схованці веде GPS-маршрут.
   Нагорода за всі: батарейки, протигаз, патрони, аптечка.
   Стиль і механіка — як у quest19.js «СЕРЦЕ МІСТА». */
IB.QUEST28=(function(){
  function state(){const G=IB.G;if(!G)return{};return G.flags.q28||(G.flags.q28={});}
  function targets(){
    if(!IB.WORLD||!IB.WORLD.safes)return[];
    return IB.WORLD.safes;
  }
  function progress(){
    const st=state(),ts=targets();let r=0;
    for(const s of ts)if(st[s.n])r++;
    return {r,total:ts.length,fin:ts.length>0&&r>=ts.length};
  }
  function tick(){
    if(!IB.G||!IB.WORLD||!IB.PL)return;
    if(IB.WORLD.interior||IB.WORLD.metro)return;      /* тільки на вулицях міста */
    const P=progress();
    if(P.fin)return;
    const st=state();
    for(const s of targets()){
      if(st[s.n])continue;
      if(IB.dist(IB.PL.x,IB.PL.y,s.x+0.5,s.y+0.5)<2.2){
        st[s.n]=1;
        const p2=progress();
        IB.toast('СХОВАНКА: '+s.n+' — КВЕСТ «СХОВАНКИ КИЄВА» ('+p2.r+'/'+p2.total+')','gold');
        IB.toast('+ ЗАПИС ДЛЯ ВЦІЛІЛИХ ЗАЛИШЕНО • КІЛЬКА ПАТРОНІВ З ПОЛУЧКИ','gold');
        IB.addItem('ammo',3);
        IB.AUDIO.sfx('landmark');
        if(p2.fin){
          IB.banner('КВЕСТ «СХОВАНКИ КИЄВА» — ВИКОНАНО! МІСТО ЗНАЄ СВОЇХ');
          IB.addItem('battery',2);IB.addItem('mask',1);IB.addItem('ammo',12);IB.addItem('medkit',1);
          IB.toast('НАГОРОДА: 2×БАТАРЕЙКА, ПРОТИГАЗ, 12×ПАТРОНИ, АПТЕЧКА','gold');
          IB.AUDIO.sfx('mission');
        }
        return;                                       /* одна схованка за раз */
      }
    }
  }
  function journal(){
    const st=state();
    return targets().map(s=>({
      x:s.x+0.5,y:s.y+0.5,
      n:'«СХОВАНКИ КИЄВА»: '+s.n,done:!!st[s.n],i:s.n,h:s.z||'',
    }));
  }
  return {progress,tick,journal,state};
})();
