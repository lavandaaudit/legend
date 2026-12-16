/* IBONARIUM KYIV — landmarks_png.js (БАТЧ 19 «ПІДПИСАНЕ МІСТО»):
   нові ізометричні PNG-асети визначних місць Києва замінюють процедурні
   силуети IB.LM. Футпринти (wT×dT) синхронізовані з world.js — колізії
   і мінімапа не міняються, міняється лише канвас-спрайт.
   Якір ay = H_png - (wT+dT)*8 — нижня вершина ромба-основи PNG сідає
   точно на південний кут футпринта (той самий якір, що у landmarks.js). */
IB.LMPNG=(function(){
  const P=IB.PAL;
  /* [ключ, файл, wT, dT] — футпринти узгоджені з LMS у world.js */
  const MAP=[
    ['independence','independence',7,7],
    ['sophia_cath','sophia_cath',6,5],
    ['sophia_bell','sophia_bell',3,3],
    ['golden_gate','golden_gate',4,3],
    ['lavra_cath','lavra_cath',6,5],
    ['lavra_bell','lavra_bell',3,3],
    ['lavra_refect','lavra_refect',5,4],
    ['caves_chapel','caves_chapel',3,3],
    ['motherland','motherland',4,4],
    ['st_andrew','st_andrew',5,4],
    ['gostyny','gostyny',7,3],
    ['samson','samson',3,3],
    ['lachida','lachida',7,3],
    ['stadium','stadium_lob',8,6],
    ['stadium2','stadium_troy',9,7],
    ['chapel','chapel',3,3],
    ['chapel2','chapel2',3,3],
    ['chapel3','chapel3',3,3],
    ['mm13','base_vv13',8,5],
    ['univ','univ',7,4],
    ['vdnh','vdnh',9,8],
    ['vokzal','vokzal',8,4],
    ['aero','aero',8,6],
    ['rport','rport',7,6],
    ['darn_tec','darn_tec',10,8],
    /* БАТЧ 31 «KYIV OPEN WORLD»: +33 нові PNG-локації */
    ['mykh_zol','mykh_zol',5,4],['volodymyr_cath','volodymyr_cath',6,5],['opera','opera',5,4],
    ['mariinsky','mariinsky',6,4],['rada','rada',6,4],['nbu','nbu',5,4],
    ['chimeras','chimeras',4,3],['klov_palace','klov_palace',5,4],['palats_sportu','palats_sportu',6,4],
    ['palace_ukraina','palace_ukraina',7,4],['askoldova','askoldova',3,3],['pamiatnyk_kh','pamiatnyk_kh',3,3],
    ['vidubichi_mon','vidubichi_mon',5,4],['bot_gard','bot_gard',8,6],['kpi_main','kpi_main',8,5],
    ['zoo','zoo',5,4],['tv_tower','tv_tower',2,2],['babyn_yar_mem','babyn_yar_mem',4,3],
    ['mamsloboda','mamsloboda',6,4],['dream_town','dream_town',9,5],['dar_vokzal','dar_vokzal',6,4],
    ['aladdin','aladdin',5,4],['pyramid','pyramid',5,4],['bykivnia','bykivnia',4,3],
    ['library','library',7,5],['pyrohiv','pyrohiv',7,5],['feofania','feofania',5,4],
    ['besarab','besarab',4,3],['funicular','funicular',3,3],['pyrohoscha','pyrohoscha',4,3],
    ['kyrylo','kyrylo',4,3],['florivsky','florivsky',5,4],['mohyla','mohyla',5,3],
    /* БАТЧ 32 «НОВІ КВАРТАЛИ + ВОДА»: Трипілля ТЕЦ, голубий храм, монумент Слави */
    ['tri_tec','tri_tec',12,8],['church_blue','church_blue',5,4],['obelisk_glory','obelisk_glory',3,3],
  ];
  /* простий сірий силует-фолбек (поки PNG не завантажено / файла нема) */
  function fallback(wT,dT){
    const W=(wT+dT)*16+4,H=(wT+dT)*8+34+8;
    const c=IB.mk(W,H),g=c.g;
    const N=[2+dT*16,8+34],E=[2+(wT+dT)*16,8+wT*8+34],S=[2+wT*16,8+(wT+dT)*8+34],Wc=[2,8+dT*8+34];
    IB.PA(g,[Wc,S,[S[0],S[1]+26],[Wc[0],Wc[1]+26]],P.c3);
    IB.PA(g,[S,E,[E[0],E[1]+26],[S[0],S[1]+26]],P.c2);
    IB.PA(g,[N,E,S,Wc],P.c4);
    IB.P(g,Wc[0],N[1]-2,wT*16+4,4,P.gr2);
    return {c,wT,dT,hpx:26,ay:8+34+26};
  }
  /* 1. СИНХРОННА РЕЄСТРАЦІЯ: усі ключі мають існувати ДО buildWorld */
  for(const[key,,wT,dT]of MAP){
    if(!IB.LM[key])IB.LM[key]=fallback(wT,dT);
    else{IB.LM[key].wT=wT;IB.LM[key].dT=dT;}
  }
  /* 2. АСИНХРОННЕ ЗАМІЩЕННЯ PNG */
  function load(){
    const jobs=[];
    for(const[key,file,wT,dT]of MAP){
      jobs.push(new Promise(res=>{
        const im=new Image();
        im.onload=()=>{try{apply(key,im,wT,dT);}catch(e){}res();};
        im.onerror=()=>res();   /* нема файла — лишається фолбек */
        im.src='assets/'+file+'.png';
      }));
    }
    return Promise.all(jobs);
  }
  function apply(key,im,wT,dT){
    const base=IB.LM[key];
    if(!base)return;
    const W=(wT+dT)*16+4;
    const s=W/im.width;
    const H=IB.M.max((wT+dT)*8+6,IB.M.round(im.height*s));
    const c=IB.mk(W,H),g=c.g;
    g.imageSmoothingEnabled=false;
    g.drawImage(im,(W-im.width*s)/2,0,im.width*s,im.height*s);
    base.c=c;
    base.ay=H-(wT+dT)*8;
    base.hpx=IB.M.max(12,IB.M.round(im.height*s)-((wT+dT)*8));   /* для тіней */
  }
  return {load,MAP};
})();
