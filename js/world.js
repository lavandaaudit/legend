/* ================================================================
   IBONARIUM KYIV — world.js v3 «ШИРОКИЙ КИЇВ» (карта v4.8, запит гравця:
   «виправляєм карту — робимо ширшою, збільшуємо відстані метро і збільшуємо
   всі райони; дуже щільна забудова — збільш дороги і двори; кпі зроби
   великим районом — корпуси, парк КПІ і зоопарк; великий район КПІ і
   Шулявка; конча-заспа чомусь внизу — виправ її там де вона має бути»).

   • ФІНАЛЬНА СІТКА 2500x2040 тайлів — КАРТА ШИРША (+34% по осі захід-схід)
   • РЕАЛЬНА РЕПРОЄКЦІЯ: 60 тайлів на км, Майдан (30.5239E, 50.4523N) ->
     (1250,950); захід/схід/південь обласних окраїн стиснуті, місто — як на
     географічній карті: ШУЛЯВКА•КПІ — ВЕЛИКИЙ РАЙОН (кампус + парк КПІ +
     зоопарк), КОНЧА-ЗАСПА — НА УЗБЕРЕЖЖІ ДНІПРА (y≈1450-1750, не «внизу»)
   • 10 АДМІНІСТРАТИВНИХ РАЙОНІВ + місцевості — ті самі індекси зон (квести
     і листи працюють без змін), бокси ×1.3-2.0
   • СІТКА КВАРТАЛІВ 26x25 (було 20x19), ВУЛИЦІ 4 тайли, АРТЕРІЇ 4-6 тайлів,
     ДВОРИ ШИРШІ (куртини дерев, лавиці, гойдалки у глибині двору)
   • МЕТРО — 52 станції за реальними координатами входів: відстані між
     станціями відповідають реальним (60 тайл/км), тунелі/депо/пересадки
     перераховані автоматично
   • ДНІПРО за реальними берегами: водосховище з греблею на півночі (y≈123),
     острови Муромець/Труханів/Гідропарк/Долобецький/Жуків, Конча-Заспа на
     своєму березі; Десна, Либідь, Русанівський канал, усі озера на місцях
   • ДОРОГИ: Берестейський пр. → Хрещатик → міст Патона → Броварський пр.,
     Оболонський пр., Велика Васильківська, Харківське шосе, Столичне шосе
     на Конча-Заспу, кільцева, набережні обох берегів
   • ЗАЛІЗНИЦЯ: вокзал → Південний міст → Дарницький вузол → Бровари,
     західна гілка на Святошин → Ірпінь → Бучу, трамвай Пущі-Водиці
   • КПІ: головний корпус (kpi_main), 6 корпусів kpi_block, ПАРК КПІ з
     алейками/фонтаном/квітниками/гойдалками, ЗООПАРК з огорожею і хвірткою,
     база ВВ13 на території кампусу біля ст. Політехнічний інститут
   • ЗАБУДОВА: до 8500 будівель (ліміт гравця), infill і добивка як у v4.7
   ================================================================ */

IB.TER={grass:0,park:1,field:2,sidewalk:3,pave:4,cobble:5,concrete:6,plaza:7,rubble:8,dirt:9,sand:10,rail:11,water:12,road:13,
  rock:14,tunnel:15,track:16,plat:17,
  floorw:18,floort:19,floorc:20,floorr:21};

/* ---- ЗОНИ: 46 районів/місцевостей ---- */
IB.ZONES=[
  {k:'RIV', n:'ДНІПРО', d:0},                                 /* 0 вода */
  {k:'OBO', n:'ОБОЛОНЬ', d:2},                                /* 1 */
  {k:'PVD', n:'ПУЩА-ВОДИЦЯ', d:1},                            /* 2 */
  {k:'KUR', n:'КУРЕНІВКА • ВИНОГРАДАР', d:2},                 /* 3 */
  {k:'POD', n:'ПОДІЛ', d:2},                                  /* 4 */
  {k:'OLD', n:'СТАРЕ МІСТО', d:3},                            /* 5 */
  {k:'MHR', n:'МАЙДАН • ХРЕЩАТИК', d:4},                      /* 6 */
  {k:'PCH', n:'ПЕЧЕРСЬК • ЛИПКИ', d:3},                       /* 7 */
  {k:'LVR', n:'КИЄВО-ПЕЧЕРСЬКА ЛАВРА', d:4},                  /* 8 */
  {k:'HDR', n:'ГІДРОПАРК', d:1},                              /* 9 */
  {k:'ISL', n:'ДНІПРОВСЬКІ ОСТРОВИ', d:1},                    /* 10 */
  {k:'VSK', n:'ЛІВОБЕРЕЖЖЯ • ВОСКРЕСЕНКА', d:2},              /* 11 */
  {k:'RUS', n:'РУСАНІВКА • БЕРЕЗНЯКИ', d:2},                  /* 12 */
  {k:'SOC', n:'СОЦМІСТЕЧКО • ДВРЗ', d:3},                     /* 13 */
  {k:'TR',  n:'ТРОЄЩИНА', d:2},                               /* 14 */
  {k:'VYG', n:'ВИГУРІВЩИНА • ЛІСОВИЙ', d:2},                  /* 15 */
  {k:'BYK', n:'БИКІВНЯ • ДЕСНА', d:1},                        /* 16 */
  {k:'DAR', n:'ДАРНИЦЯ • РЕМБАЗА', d:3},                      /* 17 */
  {k:'PZN', n:'ПОЗНЯКИ • ОСОКОРКИ', d:2},                     /* 18 */
  {k:'HRK', n:'ХАРКІВСЬКИЙ МАСИВ', d:2},                      /* 19 */
  {k:'BRT', n:'БОРТНИЧІ • АЕРАЦІЯ', d:1},                     /* 20 */
  {k:'SOL', n:"СОЛОМ'ЯНКА", d:2},                             /* 21 */
  {k:'CHK', n:'ЧОКОЛІВКА • ЖУЛЯНИ', d:2},                     /* 22 */
  {k:'VID', n:'ВІДРАДНИЙ • СОВКИ', d:1},                      /* 23 */
  {k:'SHU', n:'ШУЛЯВКА • КПІ', d:2},                          /* 24 */
  {k:'NIV', n:'НІВКИ • СИРЕЦЬ', d:2},                         /* 25 */
  {k:'LUK', n:"ЛУК'ЯНІВКА", d:2},                             /* 26 */
  {k:'SVT', n:'СВЯТОШИН', d:2},                               /* 27 */
  {k:'AKD', n:'АКАДЕММІСТЕЧКО • НОВОБІЛИЧІ', d:2},            /* 28 */
  {k:'LIB', n:'ЛИБІДСЬКА', d:2},                              /* 29 */
  {k:'DEM', n:'ДЕМІЇВСЬКА', d:2},                             /* 30 */
  {k:'GOL', n:'ГОЛОСІЇВ', d:2},                               /* 31 */
  {k:'TRM', n:'ТЕРЕМКИ', d:1},                                /* 32 */
  {k:'PIR', n:'ПИРІГІВ • ФЕОФАНІЯ', d:1},                     /* 33 */
  {k:'KZS', n:'КОНЧА-ЗАСПА', d:1},                            /* 34 */
  {k:'KHT', n:'ХОТІВ • ЧАБАНИ • ГАТНЕ', d:1},                 /* 35 */
  {k:'VSH', n:'ВИШНЕВЕ', d:1},                                /* 36 */
  {k:'BRH', n:'БОРЩАГІВКИ • КРЮКІВЩИНА', d:1},                /* 37 */
  {k:'BCH', n:'БУЧА • ІРПІНЬ', d:1},                          /* 38 */
  {k:'GTM', n:'ГОСТОМЕЛЬ • МОЩУН', d:1},                      /* 39 */
  {k:'VRZ', n:'ВОРЗЕЛЬ • МИХАЙЛІВКА', d:1},                   /* 40 */
  {k:'BRV', n:'БРОВАРИ', d:2},                                /* 41 */
  {k:'KNJ', n:'КНЯЖИЧІ • ТРЕБУХІВ', d:1},                     /* 42 */
  {k:'BOR', n:'БОРИСПІЛЬ', d:2},                              /* 43 */
  {k:'PRL', n:'ПРОЛІСКИ • ЩАСЛИВЕ', d:1},                     /* 44 */
  {k:'LSP', n:'ЛІСИ ПЕРЕДМІСТЯ', d:1},                        /* 45 */
  {k:'VYSHG',n:'ВИШГОРОД • ГРЕБЛЯ', d:1},                     /* 46 */
  {k:'LSV', n:'ЛІСОВИЙ МАСИВ', d:2},                          /* 47 */
  {k:'TRP', n:'ТРИПІЛЛЯ • ТЕЦ', d:2},                         /* 48 */
];
IB.SEctORS=null;

IB.buildWorld=function(){
  const W=2500,H=2040;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const T=IB.TER;
  const rnd=IB.rnd, ri=IB.ri, hsh=IB.hsh, M=IB.M;
  ter.fill(T.grass);
  for(let i=0;i<W*H;i++){vrn[i]=ri(0,2);}

  /* ================= 1. ГЕОГРАФІЯ: РІЧКИ, ОЗЕРА, ОСТРОВИ ================= */
/* Дніпро v4.8 «ШИРОКИЙ КИЇВ»: береги за реальними довготами Києва (60 тайл/км). */
  const RW=[[-1905,1361],[-1366,1353],[-700,1327],[-167,1297],[100,1340],[299,1327],[499,1306],[632,1289],[699,1246],[785,1208],[865,1221],[932,1240],[999,1321],[1032,1355],[1059,1378],[1132,1404],[1198,1438],[1265,1472],[1332,1497],[1418,1523],[1485,1519],[1551,1523],[1618,1540],[1685,1574],[1765,1625],[1841,1693],[1881,1766],[1931,1851],[1991,1957],[2071,2064]];
  const RE=[[-1905,1531],[-1366,1574],[-700,1553],[-167,1523],[100,1514],[299,1489],[433,1446],[532,1429],[632,1421],[719,1412],[799,1404],[885,1429],[965,1459],[1045,1497],[1132,1527],[1198,1553],[1265,1565],[1332,1591],[1418,1629],[1485,1672],[1551,1714],[1618,1757],[1685,1800],[1765,1842],[1841,1902],[1881,1970],[1931,2055],[1991,2113],[2071,2149]];
  function shoreX(pts,y){
    if(y<=pts[0][0])return pts[0][1];
    for(let i=0;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1];
      if(y<=b[0]){
        const t=(y-a[0])/(b[0]-a[0]);
        return M.round(a[1]+(b[1]-a[1])*t);
      }
    }
    return pts[pts.length-1][1];
  }
  for(let y=0;y<H;y++){
    const a=shoreX(RW,y)-2,b=shoreX(RE,y)+2;
    for(let x=a;x<=b;x++){if(inb(x,y)&&ter[idx(x,y)]!==T.road){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}}
  }
  /* Десна: від північного сходу впадає в Дніпро біля Троєщини */
  const DSX=[[2129,0],[2000,66],[1851,153],[1723,233],[1608,313],[1531,366],[1497,399]];
  function dsPt(y){
    for(let i=0;i<DSX.length-1;i++){
      const a=DSX[i],b=DSX[i+1];
      if(y>=a[1]&&y<=b[1]){
        const t=(y-a[1])/(b[1]-a[1]);
        return M.round(a[0]+(b[0]-a[0])*t);
      }
    }
    return null;
  }
  for(let y=0;y<413;y++){
    const c=dsPt(y);
    if(c==null)continue;
    for(let x=c;x<=c+12;x++){if(inb(x,y)&&ter[idx(x,y)]!==T.water){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}}
  }
  /* гирло Десни — розлив біля злиття з Дніпром */
  for(let y=389;y<=415;y++){
    const c=shoreX(RW,y);
    for(let x=c-6;x<=c+26;x++){if(inb(x,y)&&ter[idx(x,y)]!==T.water){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}}
  }
  /* Либідь — мала річка південного сходу правого берега */
  const LIB0=[[1004,1165],[1106,1198],[1212,1245],[1319,1298],[1425,1332],[1523,1352]];
  for(let i=0;i<LIB0.length-1;i++){
    const a=LIB0[i],b=LIB0[i+1];
    const st=M.max(M.abs(b[0]-a[0]),M.abs(b[1]-a[1]));
    for(let s2=0;s2<=st;s2++){
      const x=M.round(a[0]+(b[0]-a[0])*s2/st),yy=M.round(a[1]+(b[1]-a[1])*s2/st)+M.round(4*M.sin(x*0.05));
      for(let d=0;d<=1;d++){if(inb(x,yy+d)&&ter[idx(x,yy+d)]!==T.water&&ter[idx(x,yy+d)]!==T.road){ter[idx(x,yy+d)]=T.water;vrn[idx(x,yy+d)]=0;}}
    }
  }
  /* Русанівський канал */
  const RUSC=[[1438,965],[1489,999],[1540,1019]];
  for(let i=0;i<RUSC.length-1;i++){
    const a=RUSC[i],b=RUSC[i+1];
    const st=M.max(M.abs(b[0]-a[0]),M.abs(b[1]-a[1]));
    for(let s2=0;s2<=st;s2++){
      const x=M.round(a[0]+(b[0]-a[0])*s2/st),yy=M.round(a[1]+(b[1]-a[1])*s2/st);
      for(let d=0;d<3;d++){if(inb(x,yy+d)&&ter[idx(x,yy+d)]!==T.water&&ter[idx(x,yy+d)]!==T.road){ter[idx(x,yy+d)]=T.water;vrn[idx(x,yy+d)]=0;}}
    }
  }
  /* ---- озера ---- */
  function lake(cx,cy,rx,ry,skip){
    for(let y=cy-ry;y<=cy+ry;y++)for(let x=cx-rx;x<=cx+rx;x++){
      if(!inb(x,y))continue;
      const q=((x-cx)/rx)**2+((y-cy)/ry)**2;
      if(q<=1&&(ter[idx(x,y)]===T.grass||ter[idx(x,y)]===T.field)){ter[idx(x,y)]=T.water;vrn[idx(x,y)]=0;}
    }
  }
  const LKS=[[1267,619],[1289,599],[1080,712],[1310,519],[603,592],[633,562],[663,532],[693,502],[714,712],[446,879],[1004,1072],[1170,1218],[1497,839],[1502,746],[1795,1085],[1642,1198],[1693,1212],[1719,1238],[1753,1258],[1548,566],[1574,592],[1148,1245],[999,1198],[1599,479],[1348,133]];
  for(const lk of LKS)lake(lk[0],lk[1],lk[2],lk[3]);
  /* Бортницька станція аерації — поле ставків */
  for(let yy=1485;yy<=1563;yy+=16)for(let xx=1693;xx<=1761;xx+=20)lake(xx,yy,8,6);
  /* ---- острови ---- */
  function island(cx,cy,rx,ry,kind,sandQ){
    for(let y=cy-ry;y<=cy+ry;y++)for(let x=cx-rx;x<=cx+rx;x++){
      if(!inb(x,y))continue;
      const q=((x-cx)/rx)**2+((y-cy)/ry)**2;
      if(q<=1&&ter[idx(x,y)]===T.water){ter[idx(x,y)]=q>sandQ?T.sand:kind;vrn[idx(x,y)]=ri(0,2);}
    }
  }
  island(1336,399,72,165,T.grass,0.75);
  island(1331,712,62,130,T.grass,0.8);
  island(1438,1148,52,58,T.grass,0.72);
  island(1548,1265,46,105,T.grass,0.8);
  island(1646,1598,52,88,T.grass,0.78);
  /* Рибальський півострів — у руслі навпроти Липок */
  for(let y=706;y<=832;y++)for(let x=1170;x<=1319;x++){
    if(inb(x,y)&&ter[idx(x,y)]===T.water){ter[idx(x,y)]=T.grass;vrn[idx(x,y)]=ri(0,2);}
  }
  for(let y=706;y<=686;y++)for(let x=1170;x<=1255;x++){
    if(inb(x,y)&&ter[idx(x,y)]===T.water){ter[idx(x,y)]=T.grass;vrn[idx(x,y)]=ri(0,2);}
  }
  /* ---- пагорби (правий берег високий) ---- */
  function hill(x0,y0,x1,y1,e){
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(inb(x,y)&&ter[idx(x,y)]!==T.water)elev[idx(x,y)]=M.max(elev[idx(x,y)],e);}
  }
  hill(1140,779,1276,885,1);
  hill(1170,832,1284,932,2);
  hill(1212,885,1340,999,2);
  hill(1233,952,1353,1052,3);
  hill(1276,999,1425,1112,3);
  hill(1340,1099,1455,1198,2);
  hill(978,1065,1191,1232,1);
  hill(1063,1365,1233,1565,1);
  hill(1340,1465,1510,1698,2);
  hill(510,766,680,899,1);
/* ================= 2. ДОРОГИ ================= */
  function R(x,y,t,force){
    if(!inb(x,y))return;
    const i=idx(x,y);
    if(!force&&ter[i]===T.water)return;
    ter[i]=t;vrn[i]=0;
  }
  function VR(x0,x1,y0,y1,t,f){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)R(x,y,t,f);}
  function HR(y0,y1,x0,x1,t,f){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)R(x,y,t,f);}
  function RD(x0,y0,x1,y1,w,t,f){   /* дорога-діагональ (траса) */
    const st=M.max(M.abs(x1-x0),M.abs(y1-y0));
    for(let i=0;i<=st;i++){
      const x=M.round(x0+(x1-x0)*i/st),y=M.round(y0+(y1-y0)*i/st);
      for(let a=0;a<w;a++)for(let b=0;b<w;b++)R(x+a,y+b,t,f);
    }
  }
  const rd=T.road, pv=T.pave, cob=T.cobble, drt=T.dirt, sw=T.sidewalk;
  /* Берестейський проспект: Святошин → КПІ → Бесарабка */
  RD(646,872,757,881,6,rd,true);
  RD(757,881,850,894,6,rd,true);
  RD(850,894,921,919,6,rd,true);
  RD(921,919,997,925,6,rd,true);
  RD(997,925,1106,949,6,rd,true);
  RD(1106,949,1113,955,6,rd,true);
  /* Хрещатик — парадна магістраль: Бесарабка → Майдан → Європейська */
  RD(1113,955,1182,972,5,rd,true);
  RD(1182,972,1248,987,5,rd,true);
  RD(1248,987,1273,940,5,rd,true);
  /* Європейська → Володимирський спуск */
  RD(1273,940,1267,899,4,pv,true);
  RD(1267,899,1238,845,4,pv,true);
  /* Володимирська: Золоті ворота → Софія → Поділ */
  RD(1215,995,1218,938,4,cob,true);
  RD(1218,938,1208,872,4,cob,true);
  RD(1208,872,1212,845,4,cob,true);
  /* Велика Васильківська → Палац Україна → Деміївська → ВДНГ */
  RD(1113,955,1158,1047,5,rd,true);
  RD(1158,1047,1178,1132,5,rd,true);
  RD(1178,1132,1183,1202,5,rd,true);
  RD(1183,1202,1150,1274,5,rd,true);
  RD(1150,1274,1101,1290,5,rd,true);
  RD(1101,1290,1040,1342,5,rd,true);
  /* Васильківська → Іподром → Теремки */
  RD(1040,1342,1048,1390,4,rd,true);
  RD(1048,1390,1099,1451,4,rd,true);
  /* Оболонський проспект */
  RD(1152,518,1146,590,5,rd,true);
  RD(1146,590,1145,637,5,rd,true);
  RD(1145,637,1133,698,5,rd,true);
  RD(1133,698,1118,752,5,rd,true);
  RD(1118,752,1106,792,5,rd,true);
  /* Броварський проспект: від мосту Патона на північний схід */
  RD(1480,1074,1553,1032,5,rd,true);
  RD(1553,1032,1617,992,5,rd,true);
  RD(1617,992,1680,965,5,rd,true);
  RD(1680,965,1787,919,5,rd,true);
  RD(1787,919,1915,865,5,rd,true);
  RD(1915,865,2085,799,5,rd,true);
  RD(2085,799,2174,699,5,rd,true);
  RD(2174,699,2241,646,5,rd,true);
  RD(2241,646,2301,579,5,rd,true);
  /* Харківське шосе: від мосту Патона на південний схід */
  RD(1480,1074,1574,1165,5,rd,true);
  RD(1574,1165,1638,1245,5,rd,true);
  RD(1638,1245,1723,1332,5,rd,true);
  RD(1723,1332,1808,1418,5,rd,true);
  RD(1808,1418,1893,1485,5,rd,true);
  RD(1893,1485,2000,1531,5,rd,true);
  /* Житомирське шосе: Святошин → Ірпінь */
  RD(646,872,552,832,4,rd,true);
  RD(552,832,467,779,4,rd,true);
  RD(467,779,339,699,4,rd,true);
  RD(339,699,265,632,4,rd,true);
  /* Ірпінь → Буча */
  RD(265,632,212,599,3,rd,true);
  RD(212,599,169,579,3,rd,true);
  RD(169,579,159,486,3,rd,true);
  /* Гостомель дорога */
  RD(169,366,216,333,3,drt,true);
  RD(216,333,276,333,3,drt,true);
  /* Буча дорога */
  RD(159,486,169,366,3,rd,true);
  /* Столичне шосе → Корчевате → Конча-Заспа */
  RD(1042,1412,1127,1485,4,rd,true);
  RD(1127,1485,1212,1531,4,rd,true);
  RD(1212,1531,1297,1565,4,rd,true);
  RD(1297,1565,1370,1578,4,rd,true);
  RD(1370,1578,1446,1591,4,rd,true);
  RD(1446,1591,1514,1598,4,rd,true);
  /* Хотів • Чабани */
  RD(893,1698,808,1731,3,drt,true);
  RD(808,1731,723,1765,3,drt,true);
  /* Кільцева захід */
  RD(510,1099,488,899,4,rd,true);
  RD(488,899,467,699,4,rd,true);
  RD(467,699,446,499,4,rd,true);
  RD(446,499,425,233,4,rd,true);
  /* Кільцева південь → Столичне */
  RD(446,1798,552,1818,4,rd,true);
  RD(552,1818,680,1811,4,rd,true);
  RD(680,1811,850,1765,4,rd,true);
  RD(850,1765,1021,1725,4,rd,true);
  RD(1021,1725,1148,1698,4,rd,true);
  /* Антоновича → Відрадний */
  RD(1021,1165,978,1198,3,rd,true);
  RD(978,1198,935,1232,3,rd,true);
  /* Сирецька/Дорогожицька */
  RD(856,713,935,766,3,rd,true);
  RD(935,766,1021,819,3,rd,true);
  RD(1021,819,1093,859,3,rd,true);
  /* Політехнічна вулиця */
  RD(921,927,935,965,3,rd,true);
  RD(935,965,948,1005,3,rd,true);
  /* Воскресенський проспект (лівий берег) */
  RD(1531,532,1574,632,4,rd,true);
  RD(1574,632,1608,732,4,rd,true);
  RD(1608,732,1625,832,4,rd,true);
  /* Бортницька вулиця */
  RD(1659,1565,1744,1565,3,drt,true);
  RD(1744,1565,1829,1565,3,drt,true);
  /* Дарницька вулиця */
  RD(1659,1032,1744,999,3,rd,true);
  RD(1744,999,1829,965,3,rd,true);
  /* Пухівка • Десна */
  RD(1744,499,1829,433,3,drt,true);
  RD(1829,433,1915,366,3,drt,true);
  /* Княжичі • Требухів */
  RD(2323,632,2353,766,3,rd,true);
  RD(2353,766,2383,899,3,rd,true);
  RD(2383,899,2413,1032,3,rd,true);
  /* Бориспільська траса */
  RD(2000,1531,2144,1698,4,rd,true);
  RD(2144,1698,2234,1765,4,rd,true);
  RD(2234,1765,2293,1665,4,rd,true);
  RD(2293,1665,2353,1565,4,rd,true);
  /* Трипілля ТЕЦ під'їзд */
  RD(1531,1731,1617,1798,3,drt,true);
  RD(1617,1798,1702,1835,3,drt,true);
  /* Вишгород дорога */
  RD(1191,366,1233,233,3,rd,true);
  RD(1233,233,1276,133,3,rd,true);
  /* Пірнів дорога */
  RD(1255,133,1319,100,3,drt,true);
  RD(1319,100,1361,86,3,drt,true);
  /* Лісовий масив дорога */
  RD(1680,832,1744,832,3,rd,true);
  RD(1744,832,1808,832,3,rd,true);
  /* Видубицькі вулиці */
  RD(1429,1236,1468,1198,3,rd,true);
  RD(1468,1198,1489,1165,3,rd,true);
  /* Грушевського → міст Патона */
  RD(1273,940,1297,999,3,rd,true);
  RD(1297,999,1327,1045,3,rd,true);
  /* Патона → Броварський */
  RD(1480,1074,1531,1032,3,rd,true);
  /* Дніпро-ст → Метроміст */
  RD(1346,1032,1382,1112,3,rd,true);
  /* Вишневе • Крюківщина */
  RD(488,1099,552,1165,3,rd,true);
  RD(552,1165,595,1265,3,rd,true);
  RD(595,1265,637,1332,3,rd,true);
  /* Вишневе дорога */
  RD(467,1298,552,1332,3,rd,true);
  RD(552,1332,637,1345,3,rd,true);
  /* Проліски • Щасливе */
  RD(2457,1565,2442,1465,3,drt,true);
  RD(2442,1465,2465,1365,3,drt,true);
  /* ---- Набережне шосе правого берега (вздовж Дніпра) ---- */
  for(let y=233;y<=1698;y++){
    const ex=shoreX(RW,y)-3;
    if(y>805&&y<885)continue;               /* розрив біля Труханового мосту */
    if(y>=885&&y<=892)continue;             /* розрив біля Річкового порту */
    for(let a=0;a<2;a++)R(ex-a,y,rd,true);
  }
  /* ---- Дніпровська набережна лівого берега ---- */
  for(let y=299;y<=1618;y++){
    const ex=shoreX(RE,y)+3;
    if(y>832&&y<932)continue;
    for(let a=0;a<2;a++)R(ex+a,y,rd,true);
  }
  /* Труханів острів — дорога вздовж острова */
  for(let y=599;y<=832;y++){const c=shoreX(RW,y)+4;for(let a=0;a<2;a++)R(c+a,y,rd);}
  /* Пуща-Водицький трамвай + дорога */
  for(let y=532;y<=832;y++){const tx=765+M.round(10*M.sin(y*0.02));R(tx,y,T.rail);R(tx+1,y,T.rail);}
  VR(757,765,532,699,drt);HR(646,646,723,808,drt);
/* ================= 3. ЗАЛІЗНИЦЯ ================= */
  /* магістраль: вокзал → Святошин → Ірпінь → Буча */
  RD(1095,966,999,945,1,T.rail,true);
  RD(999,945,893,912,1,T.rail,true);
  RD(893,912,786,872,1,T.rail,true);
  RD(786,872,680,832,1,T.rail,true);
  RD(680,832,552,752,1,T.rail,true);
  RD(552,752,425,632,1,T.rail,true);
  RD(425,632,276,499,1,T.rail,true);
  RD(276,499,169,433,1,T.rail,true);
  RD(169,433,127,353,1,T.rail,true);
  /* вокзал → Південний міст → Дарниця → Бровари */
  RD(1095,966,1127,1065,1,T.rail,true);
  RD(1127,1065,1148,1132,1,T.rail,true);
  RD(1148,1132,1212,1212,1,T.rail,true);
  RD(1212,1212,1276,1265,1,T.rail,true);
  RD(1276,1265,1353,1265,1,T.rail,true);
  RD(1353,1265,1425,1245,1,T.rail,true);
  RD(1425,1245,1489,1198,1,T.rail,true);
  RD(1489,1198,1574,1132,1,T.rail,true);
  RD(1574,1132,1659,1099,1,T.rail,true);
  RD(1659,1099,1744,1032,1,T.rail,true);
  RD(1744,1032,1829,965,1,T.rail,true);
  RD(1829,965,1957,899,1,T.rail,true);
  RD(1957,899,2085,832,1,T.rail,true);
  RD(2085,832,2144,699,1,T.rail,true);
  RD(2144,699,2204,566,1,T.rail,true);
  RD(2204,566,2249,499,1,T.rail,true);
  /* Дарницький залізничний вузол — сортувальна станція */
  HR(1012,1022,1723,1893,T.rail);HR(965,975,1723,1893,T.rail);VR(1743,1745,1012,975,T.rail);
/* ================= 4. МОСТИ ================= */
  const BRIDGES=[[572,"ПІВНІЧНИЙ МІСТ"],[692,"ПОДІЛЬСЬКО-ВОСКРЕСЕНСЬКИЙ МІСТ"],[1074,"МІСТ ПАТОНА"],[1238,"ПІВДЕННИЙ МІСТ"]];
  for(const[by,name]of BRIDGES){
    const c=shoreX(RW,by),e=shoreX(RE,by);
    for(let x=c-8;x<=e+8;x++){
      for(let d=0;d<4;d++){
        const i=idx(x,by+d);if(!inb(x,by+d))continue;
        ter[i]=T.road;brg[i]=1;vrn[i]=0;blk[i]=0;
      }
    }
  }
  /* Метроміст М1: Дніпро → Гідропарк (діагональ) */
  (function(){
    const a=[1346,1032],b=[1462,1174];
    const st=M.max(M.abs(b[0]-a[0]),M.abs(b[1]-a[1]));
    for(let i=0;i<=st;i++){
      const x=M.round(a[0]+(b[0]-a[0])*i/st),y=M.round(a[1]+(b[1]-a[1])*i/st);
      for(let d=0;d<3;d++){
        const i2=idx(x,y+d);if(!inb(x,y+d))continue;
        if(ter[i2]===T.water||brg[i2]===1){ter[i2]=T.road;brg[i2]=1;vrn[i2]=0;blk[i2]=0;}
      }
    }
  })();
  /* Деснянський міст: Троєщина → за Десну */
  (function(){
    const by=679;
    const a=shoreX(RW,by)+30,e=shoreX(RE,by)+90;
    for(let x=1617;x<=2000;x++){
      for(let d=0;d<3;d++){
        const i=idx(x,by+d);if(!inb(x,by+d))continue;
        ter[i]=T.road;brg[i]=1;vrn[i]=0;blk[i]=0;
      }
    }
  })();
  /* Труханів міст: Поділ → Труханів */
  (function(){
    const by=815;
    const a=shoreX(RW,by)-6,e=shoreX(RW,by)+60;
    for(let x=a;x<=e;x++){
      for(let d=0;d<3;d++){
        const i=idx(x,by+d);if(!inb(x,by+d))continue;
        ter[i]=T.road;brg[i]=1;vrn[i]=0;blk[i]=0;
      }
    }
  })();
  /* мости через озера + технічний канал Трипільської ТЕЦ */
  const LBRIDGES=[[1244,1131,1165],[1197,981,1017],[478,1581,1617],[132,1329,1367],[1084,1775,1815]];
  for(const[by,bx0,bx1]of LBRIDGES){
    for(let x=bx0;x<=bx1;x++){
      for(let d=0;d<3;d++){
        const i=idx(x,by+d);if(!inb(x,by+d))continue;
        ter[i]=T.road;brg[i]=1;vrn[i]=0;blk[i]=0;
      }
    }
  }
  /* під'їзна дорога на Трипілля від Конча-Заспи */
  RD(1514,1618,1600,1735,2,rd);
  /* технічний канал ТЕЦ: від Дніпра до машинного залу */
  for(let x=1604;x<=1640;x++){
    for(let d=0;d<3;d++){
      const i=idx(x,1747+d);if(!inb(x,1747+d))continue;
      ter[i]=T.water;vrn[i]=0;blk[i]=2;
    }
  }
/* ================= 5. ТРОТУАРИ/ПЛЯЖІ ================= */
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    const i=idx(x,y);
    if(ter[i]!==T.grass&&ter[i]!==T.field)continue;
    if(blk[i])continue;
    let near=false;
    for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(inb(x+ddx,y+ddy)&&ter[idx(x+ddx,y+ddy)]===T.road)near=true;}
    if(near&&hsh(x,y,77)<0.9)ter[i]=T.sidewalk;
  }
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    if(ter[idx(x,y)]!==T.grass)continue;
    for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
      if(inb(x+ddx,y+ddy)&&ter[idx(x+ddx,y+ddy)]===T.water){if(hsh(x,y,55)<0.55)ter[idx(x,y)]=T.sand;break;}
    }
  }
/* ================= 6. ВИШГОРОДСЬКА ГРЕБЛЯ ================= */
  (function(){
    const by=113;
    const c=shoreX(RW,by)-8,e=shoreX(RE,by)+8;
    for(let x=c;x<=e;x++){
      for(let d=0;d<4;d++){
        const i=idx(x,by+d);if(!inb(x,by+d))continue;
        ter[i]=T.road;brg[i]=1;vrn[i]=0;blk[i]=0;
      }
    }
    /* ГЕС: бетонні корпуси біля греблі */
    for(let y=by-12;y<=by+6;y++)for(let x=c-16;x<=c-4;x++){if(inb(x,y)&&ter[idx(x,y)]!==T.road){ter[idx(x,y)]=T.concrete;vrn[idx(x,y)]=0;}}
  })();
/* ================= 7. ЗОНИ ================= */
  const ISL=[[1336,399],[1331,712],[1438,1148],[1548,1265],[1646,1598]];
  function zoneAt(x,y){
    if(ter[idx(x,y)]===T.water){
      /* острови */
      if(x>=ISL[0][0]-ISL[0][2]&&x<=ISL[0][0]+ISL[0][2]&&y>=ISL[0][1]-ISL[0][3]&&y<=ISL[0][1]+ISL[0][3])return 10;
      if(x>=ISL[1][0]-ISL[1][2]&&x<=ISL[1][0]+ISL[1][2]&&y>=ISL[1][1]-ISL[1][3]&&y<=ISL[1][1]+ISL[1][3])return 10;
      if(x>=ISL[2][0]-ISL[2][2]&&x<=ISL[2][0]+ISL[2][2]&&y>=ISL[2][1]-ISL[2][3]&&y<=ISL[2][1]+ISL[2][3])return 9;
      if(x>=ISL[3][0]-ISL[3][2]&&x<=ISL[3][0]+ISL[3][2]&&y>=ISL[3][1]-ISL[3][3]&&y<=ISL[3][1]+ISL[3][3])return 10;
      if(x>=ISL[4][0]-ISL[4][2]&&x<=ISL[4][0]+ISL[4][2]&&y>=ISL[4][1]-ISL[4][3]&&y<=ISL[4][1]+ISL[4][3])return 10;
      if(x>=LKS[24][0]-LKS[24][2]&&x<=LKS[24][0]+LKS[24][2]&&y>=LKS[24][1]-LKS[24][3]&&y<=LKS[24][1]+LKS[24][3])return 46;
      if(x>=LKS[21][0]-LKS[21][2]&&x<=LKS[21][0]+LKS[21][2]&&y>=LKS[21][1]-LKS[21][3]&&y<=LKS[21][1]+LKS[21][3])return 31;
      if(x>=LKS[22][0]-LKS[22][2]&&x<=LKS[22][0]+LKS[22][2]&&y>=LKS[22][1]-LKS[22][3]&&y<=LKS[22][1]+LKS[22][3])return 23;
      if(x>=LKS[23][0]-LKS[23][2]&&x<=LKS[23][0]+LKS[23][2]&&y>=LKS[23][1]-LKS[23][3]&&y<=LKS[23][1]+LKS[23][3])return 15;
      if(x>=LKS[14][0]-LKS[14][2]&&x<=LKS[14][0]+LKS[14][2]&&y>=LKS[14][1]-LKS[14][3]&&y<=LKS[14][1]+LKS[14][3])return 18;
      return 0;
    }
    if(x>=1382&&x<1494&&y>=1086&&y<1210)return 9;   /* Гідропарк */
    if(x>=1260&&x<1412&&y>=230&&y<568)return 10;   /* острів */
    if(x>=1265&&x<1397&&y>=578&&y<846)return 10;   /* острів */
    if(x>=1498&&x<1598&&y>=1156&&y<1374)return 10;   /* острів */
    if(x>=1590&&x<1702&&y>=1506&&y<1690)return 10;   /* острів */
    if(x>=1170&&x<1319&&y>=706&&y<832)return 10;   /* Рибальський півострів */
    if(x>=1353&&x<1553&&y>=1052&&y<1258)return 9;   /* ГІДРОПАРК • Венеціанський острів */
    if(x>=1340&&x<1506&&y>=1445&&y<1751)return 34;   /* КОНЧА-ЗАСПА — узбережжя Дніпра (виправлено: не внизу) */
    if(x>=859&&x<1055&&y>=845&&y<1072)return 24;   /* ШУЛЯВКА • КПІ — великий район */
    if(x>=1510&&x<1625&&y>=1665&&y<1875)return 48;   /* ТРИПІЛЛЯ • ТЕЦ */
    if(x>=1319&&x<1446&&y>=1059&&y<1278)return 8;   /* Лавра */
    if(x>=1199&&x<1310&&y>=932&&y<1025)return 6;   /* Майдан • Хрещатик */
    if(x>=1055&&x<1157&&y>=779&&y<992)return 26;   /* Лук'янівка */
    if(x>=1148&&x<1302&&y>=779&&y<952)return 4;   /* Поділ */
    if(x>=1131&&x<1293&&y>=885&&y<1059)return 5;   /* Старе місто */
    if(x>=1250&&x<1446&&y>=912&&y<1099)return 7;   /* Печерськ • Липки */
    if(x>=1148&&x<1259&&y>=1025&&y<1232)return 29;   /* Либідська */
    if(x>=1127&&x<1238&&y>=1158&&y<1412)return 30;   /* Деміївська */
    if(x>=1033&&x<1280&&y>=1258&&y<1545)return 31;   /* Голосіїв */
    if(x>=991&&x<1238&&y>=1358&&y<1545)return 32;   /* Теремки */
    if(x>=884&&x<1114&&y>=1451&&y<1778)return 33;   /* Пирогів • Феофанія */
    if(x>=969&&x<1216&&y>=925&&y<1132)return 21;   /* Солом'янка */
    if(x>=799&&x<1021&&y>=1052&&y<1352)return 22;   /* Чоколівка • Жуляни */
    if(x>=1021&&x<1199&&y>=1052&&y<1352)return 23;   /* Відрадний • Совки */
    if(x>=1387&&x<1557&&y>=839&&y<1005)return 12;   /* Русанівка • Березняки */
    if(x>=1340&&x<1651&&y>=772&&y<985)return 11;   /* Воскресенка */
    if(x>=1395&&x<1668&&y>=686&&y<892)return 15;   /* Вигурівщина */
    if(x>=1370&&x<1736&&y>=446&&y<799)return 14;   /* Троєщина */
    if(x>=1531&&x<1863&&y>=792&&y<1052)return 13;   /* Соцмістечко • ДВРЗ */
    if(x>=1540&&x<1838&&y>=1012&&y<1352)return 19;   /* Харківський масив */
    if(x>=1497&&x<1795&&y>=1145&&y<1485)return 18;   /* Позняки • Осокорки */
    if(x>=1766&&x<1936&&y>=1312&&y<1665)return 20;   /* Бортничі */
    if(x>=1459&&x<1821&&y>=992&&y<1312)return 17;   /* Дарниця */
    if(x>=1638&&x<1949&&y>=686&&y<945)return 47;   /* Лісовий масив */
    if(x>=650&&x<1050&&y>=632&&y<992)return 25;   /* Нівки • Сирець */
    if(x>=608&&x<923&&y>=792&&y<1039)return 27;   /* Святошин */
    if(x>=480&&x<837&&y>=686&&y<1079)return 28;   /* Академмістечко */
    if(x>=522&&x<944&&y>=1085&&y<1578)return 37;   /* Борщагівки */
    if(x>=416&&x<710&&y>=1185&&y<1478)return 36;   /* Вишневе */
    if(x>=714&&x<1029&&y>=1518&&y<1835)return 35;   /* Хотів • Чабани */
    if(x>=1072&&x<1289&&y>=446&&y<859)return 1;   /* Оболонь */
    if(x>=863&&x<1182&&y>=619&&y<872)return 3;   /* Куренівка • Виноградар */
    if(x>=531&&x<842&&y>=386&&y<666)return 2;   /* Пуща-Водиця */
    if(x>=1170&&x<1412&&y>=0&&y<379)return 46;   /* Вишгород • Гребля */
    if(x>=2241&&x<2390&&y>=486&&y<845)return 41;   /* Бровари */
    if(x>=1693&&x<2085&&y>=486&&y<1045)return 16;   /* Биківня • Десна */
    if(x>=2346&&x<2480&&y>=1312&&y<1835)return 43;   /* Бориспіль */
    if(x>=2320&&x<2465&&y>=686&&y<1112)return 42;   /* Княжичі • Требухів */
    if(x>=2420&&x<2499&&y>=1312&&y<1578)return 44;   /* Проліски • Щасливе */
    if(x<180&&y>=133&&y<499)return 40;   /* Ворзель • Михайлівка */
    if(x<297&&y>=133&&y<566)return 39;   /* Гостомель • Мощун */
    if(x<297&&y>=499&&y<832)return 38;   /* Буча • Ірпінь */
    if(x>=2085&&y>=1875&&y<1665)return 45;   /* ліс пд-схід */
    return 45;   /* ліси передмістя */
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)zone[idx(x,y)]=zoneAt(x,y);
  /* ---- масиви колізій ---- */
  for(let i=0;i<W*H;i++){if(ter[i]===T.water)blk[i]=2;}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(x<2||y<2||x>=W-2||y>=H-2)blk[idx(x,y)]=4;}
  /* ---- road mask ---- */
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(ter[idx(x,y)]!==T.road)continue;
    let m=0;
    const isr=(x,y)=>inb(x,y)&&(ter[idx(x,y)]===T.road);
    if(isr(x,y-1))m|=1; if(isr(x+1,y))m|=2; if(isr(x,y+1))m|=4; if(isr(x-1,y))m|=8;
    rdm[idx(x,y)]=m;
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=idx(x,y);
    if(rdm[i]!==15)continue;
    const n15=(dx,dy)=>inb(x+dx,y+dy)&&rdm[idx(x+dx,y+dy)]===15;
    if(n15(0,-1)||n15(0,1)||n15(-1,0)||n15(1,0))rdm[i]=16;
  }
/* ================= 8. ЛОКАЦІЇ-ДОМІНАНТИ ================= */
  /* футпринти = РОЗМІРИ ×2 фінального світу (як у landmarks_png MAP ×2) */
  const LMS=[
    ['sophia_cath',1218,938],
    ['sophia_bell',1222,946],
    ['golden_gate',1215,995],
    ['mykh_zol',1243,927],
    ['volodymyr_cath',1173,1011],
    ['opera',1200,977],
    ['independence',1248,987],
    ['lachida',1245,977],
    ['besarab',1113,955],
    ['askoldova',1339,979],
    ['pamiatnyk_kh',1282,947],
    ['gostyny',1235,868],
    ['samson',1215,857],
    ['pyrohoscha',1217,859],
    ['mohyla',1213,852],
    ['funicular',1224,897],
    ['rport',1236,887],
    ['st_andrew',1210,831],
    ['florivsky',1161,770],
    ['kyrylo',1127,635],
    ['mariinsky',1305,999],
    ['rada',1313,994],
    ['nbu',1305,1010],
    ['chimeras',1302,1003],
    ['klov_palace',1308,1055],
    ['palats_sportu',1247,1035],
    ['palace_ukraina',1178,1132],
    ['lavra_cath',1391,1069],
    ['lavra_bell',1404,1079],
    ['lavra_refect',1382,1075],
    ['caves_chapel',1425,1155],
    ['motherland',1395,1130],
    ['museum',1387,1122],
    ['vidubichi_mon',1420,1196],
    ['bot_gard',1385,1175],
    ['obelisk_glory',1273,934],
    ['univ',1175,1003],
    ['kpi_main',998,933],
    ['zoo',987,920],
    ['tv_tower',1036,789],
    ['babyn_yar_mem',924,818],
    ['mamsloboda',884,1008],
    ['dream_town',1169,568],
    ['stadium',1237,987],
    ['stadium2',1544,524],
    ['dar_vokzal',1624,1023],
    ['darn_tec',1786,1097],
    ['aladdin',1664,1324],
    ['pyramid',1615,1214],
    ['bykivnia',1736,819],
    ['library',1092,1396],
    ['vdnh',1040,1342],
    ['pyrohiv',1048,1589],
    ['feofania',1091,1724],
    ['vokzal',1095,966],
    ['aero',934,1288],
    ['chapel',160,486],
    ['chapel2',159,373],
    ['chapel3',1471,223],
    ['church_blue',1514,542],
    ['mm13',1007,940],
    ['tri_tec',1580,1735],
    ['radio_tower',856,713],
    ['radio_tower',637,965],
    ['radio_tower',1370,566],
    ['radio_tower',1736,832],
    ['radio_tower',1829,1099],
    ['radio_tower',169,433],
    ['radio_tower',1744,1165],
    ['radio_tower',1106,566],
    ['radio_tower',1531,1765],
    ['radio_tower',2323,632],
  ];
  const lms=[];
  for(const[key,x,y]of LMS){
    const d=IB.LM[key];
    if(!d){IB.M&&IB.M.log&&IB.M.log('LM missing '+key);continue;}
    const wT=d.wT,dT=d.dT;
    for(let yy=y;yy<y+dT;yy++)for(let xx=x;xx<x+wT;xx++){
      if(inb(xx,yy)&&ter[idx(xx,yy)]!==T.water){ter[idx(xx,yy)]=T.concrete;blk[idx(xx,yy)]=3;}
    }
    lms.push({key,x,y,wT,dT,zone:zoneAt(x,y)});
  }
/* ================= 9. КАТЕГОРІЇ БУДІВЕЛЬ (футпринти фінального світу) ================= */
  const CATS={
    panel9:[6,6],panel9b:[6,6],khrus:[6,4],khrus2:[6,4],hist2:[6,4],hist2b:[6,4],hist2c:[6,4],
    hist3:[8,4],admin3:[8,4],admin4:[8,6],shop1:[6,2],shop2:[6,2],factory:[8,6],factory2:[8,6],
    garage:[2,2],khrus_dmg:[6,4],panel9_dmg:[6,6],hist_ruin:[4,2],
    dacha1:[6,4],dacha2:[6,4],dacha3:[6,4],panel_c1:[6,6],panel_c2:[6,6],panel_c3:[8,6],
    tower_g:[6,6],fnmarket:[10,6],vill1:[6,4],vill2:[4,4],
    retroA:[4,4],retroB:[4,4],retroC:[4,4],retroD:[6,4],retroE:[4,4],
    towerb1:[6,6],towerb2:[6,6],bhouse1:[4,4],bhouse2:[4,4],
    wood1:[4,4],wood2:[4,4],cottage_b:[4,4],panel_b1:[6,6],panel_b2:[6,6],panel_v1:[6,6],
    moderna:[6,6],buscenter:[8,6],stalin:[8,6],attic:[6,4],clinic:[6,4],
    obol_tower:[6,6],podil_merch:[5,3],old_manor:[7,3],khres_grand:[8,5],pech_villa:[5,3],
    left_panel:[6,6],ind_hangar:[9,5],kpi_block:[8,5],solom_stal:[6,4],holos_tower:[6,6],troj_panel:[6,6],
    market:[8,4],school:[10,5],kdg:[7,4],tower16:[6,6],glass:[6,6],zhek:[6,4],mall:[10,6],
    panel14:[6,6],khrus3:[6,4],hist4:[8,6],depo_m:[10,6],hangar:[12,6],gym:[8,6],rinok:[8,4],
    panel15:[6,6],gum_b:[8,6],office_c:[8,6],magazin:[6,3],warehouse_b:[9,5],busdepot_b:[10,5],
    tec_hall:[10,6],cool_b:[5,5],villa_r:[4,4],cottage2_b:[4,4],
  };
  const VARS={panel9:4,panel9b:3,panel14:2,khrus:6,khrus2:4,khrus3:2,hist2:6,hist2b:4,hist2c:4,hist3:4,hist4:2,
    admin3:3,admin4:3,shop1:3,shop2:4,factory:4,factory2:4,garage:4,khrus_dmg:4,panel9_dmg:3,hist_ruin:3,
    dacha1:2,dacha2:2,dacha3:1,retroA:1,retroB:1,retroC:1,retroD:1,retroE:1,towerb1:2,towerb2:2,
    bhouse1:1,bhouse2:2,wood1:1,wood2:1,cottage_b:1,panel_b1:1,panel_b2:1,panel_v1:1,
    moderna:2,buscenter:2,stalin:2,attic:2,clinic:2,
    obol_tower:2,podil_merch:2,old_manor:2,khres_grand:2,pech_villa:2,left_panel:2,ind_hangar:2,
    kpi_block:2,solom_stal:2,holos_tower:2,troj_panel:2,
    market:2,school:2,kdg:2,tower16:2,glass:2,zhek:2,mall:2,panel_c1:1,panel_c2:1,panel_c3:1,tower_g:1,
    fnmarket:1,vill1:1,vill2:1,depo_m:1,hangar:1,gym:1,rinok:1,
    panel15:2,gum_b:1,office_c:1,magazin:1,warehouse_b:1,busdepot_b:1,tec_hall:1,cool_b:1,villa_r:1,cottage2_b:1};
  const blds=[];
  const POOL=k=>VARS[k]||1;
  const keepOut=[];
  function keep(x0,y0,x1,y1){keepOut.push({x0,y0,x1,y1});}
  function blocked(x,y){
    const t=ter[idx(x,y)];
    if(t===T.water||t===T.road||t===T.rail||t===T.plaza||t===T.cobble||t===T.dirt)return true;
    if(blk[idx(x,y)])return true;
    return false;
  }
  function placeB(x,y,cat,z,noDoor){
    const w=CATS[cat][0],d=CATS[cat][1];
    if(x<4||y<4||x+w>W-4||y+d>H-4)return null;
    for(let yy=y-1;yy<=y+d;yy++)for(let xx=x-1;xx<=x+w;xx++){
      if(!inb(xx,yy))return null;
      if(blocked(xx,yy))return null;
      for(const k of keepOut){if(xx>=k.x0&&xx<=k.x1&&yy>=k.y0&&yy<=k.y1)return null;}
    }
    for(let yy=y;yy<y+d;yy++)for(let xx=x;xx<x+w;xx++){
      const i=idx(xx,yy);
      ter[i]=T.concrete;blk[i]=1;vrn[i]=0;
    }
    const b={cat,x,y,wT:w,dT:d,zone:z,mural:false,var:ri(0,(POOL(cat)||1)-1)};
    blds.push(b);
    if((cat==='panel9'||cat==='panel9b'||cat==='panel_c1'||cat==='panel_c2'||cat==='panel14'||cat==='troj_panel'||cat==='left_panel'||cat==='obol_tower'||cat==='holos_tower')&&hsh(x,y,44)<0.3)b.mural=true;
    if((cat==='khrus'||cat==='khrus2'||cat==='khrus3')&&hsh(x,y,45)<0.12)b.mural=true;
    if(cat==='fnmarket')b.sign=0;
    else if(cat==='shop1'||cat==='shop2'||cat==='market'||cat==='magazin')b.sign=1+ri(0,IB.SPRG_NS-2);
    else if((cat==='hist2'||cat==='hist3'||cat==='hist4'||cat==='admin3'||cat==='khrus'||cat==='stalin')&&hsh(x,y,447)<0.4)b.sign=1+ri(0,IB.SPRG_NS-2);
    if(cat!=='garage'&&cat!=='fnmarket'&&!b.mural&&hsh(x,y,448)<0.34)b.graf=ri(0,IB.SPRG_NG-1);
    if(!noDoor&&cat!=='garage'&&cat!=='hist_ruin'){
      const dx=x+((w/2)|0),dy=y+d;
      if(inb(dx,dy)&&!blk[idx(dx,dy)]&&ter[idx(dx,dy)]!==T.road&&ter[idx(dx,dy)]!==T.water&&ter[idx(dx,dy)]!==T.rail){
        const propsLen=props.length;
        const dp=prop('doorp',dx,dy,{s:0,meta:'enter'});
        dp.bld=blds.length-1;
        b.door={x:dx,y:dy};
        b.floors=IB.BLD_FLOORS(b);
        if(inb(dx,dy+1)&&blk[idx(dx,dy+1)]===0)prop('doormat',dx,dy+1,{s:0});
      }
    }
    return b;
  }
  /* ДВІР: ґрунт, лавиці, дерева, гойдалки — двори ширші (v4.8) */
  function courtyard(x0,y0,w,d,z){
    for(let yy=y0;yy<y0+d;yy++)for(let xx=x0;xx<x0+w;xx++){
      if(!inb(xx,yy))continue;
      const i=idx(xx,yy);
      const t=ter[i];
      if(blk[i]||t===T.road||t===T.water||t===T.sidewalk||t===T.plaza||t===T.rail)continue;
      ter[i]=(z===6||z===7)?T.pave:T.dirt;
    }
    const cx2=(x0+w/2)|0,cy2=(y0+d/2)|0;
    const r=hsh(cx2,cy2,61);
    if(r<0.8&&inb(cx2,cy2)&&!blk[idx(cx2,cy2)])prop('bench',cx2,cy2,{s:1});
    if(r<0.55&&inb(cx2-3,cy2)&&!blk[idx(cx2-3,cy2)]){
      const tw=hsh(cx2,cy2,62);
      prop(tw<0.30?'tree_o':tw<0.50?'tree_o2':tw<0.66?'tree_b':tw<0.80?'tree_big':tw<0.90?'tree_a':'tree_p',cx2-3,cy2,{s:0});
    }
    if(r<0.6&&inb(cx2+3,cy2)&&!blk[idx(cx2+3,cy2)])prop('bush',cx2+3,cy2,{s:0});
    if(r>0.5&&inb(cx2-6,cy2)&&!blk[idx(cx2-6,cy2)])prop('tree_'+(hsh(cx2,cy2,63)<0.5?'o':'b'),cx2-6,cy2,{s:0});
    if(r<0.35&&inb(cx2+6,cy2)&&!blk[idx(cx2+6,cy2)])prop('bush',cx2+6,cy2,{s:0});
    if(r>0.66&&(z===1||z===11||z===14)&&inb(cx2,cy2-1)&&!blk[idx(cx2,cy2-1)]){prop('swing',cx2,cy2-1,{s:1});prop('slide',cx2+1,cy2-1,{s:1});}
    if(r>0.52&&inb(x0,cy2)&&!blk[idx(x0,cy2)])prop('dumpster',x0,cy2,{s:1,loot:'dumpster'});
  }
/* ================= 10. ПРОПСИ ================= */
  const props=[];
  let propId=0;
  const wdTowers=[];
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  /* стіни Лаври */
  for(let x=1336;x<=1417;x++){ if(x>=1359&&x<=1363)continue; prop('wall_m',x,1066,{s:1}); prop('wall_m',x,1105,{s:1}); }
  for(let y=1067;y<=1103;y++){ prop('wall_m',1336,y,{s:1}); if(y!==1087&&y!==1088)prop('wall_m',1417,y,{s:1}); }
  prop('gate_m',1356,1066,{s:0});
  /* ---- ПЛОЩІ (ДО забудови) ---- */
  keep(1234,983,1262,1009);   /* Майдан */
  keep(1198,864,1224,882);   /* Контрактова */
  keep(1203,932,1233,954);   /* Софійська */
  keep(824,1302,1044,1314);   /* смуга аеродрому Жуляни */
  keep(1249,983,1289,1011);   /* стадіон Динамо */
  keep(1558,516,1594,544);   /* стадіон Троєщина */
  keep(988,941,1128,1013);   /* парк КПІ */
  keep(965,906,1017,934);   /* зоопарк */
  keep(1004,939,1020,953);   /* база ВВ13 • КПІ */
  for(let y=1234;y<=983;y++)for(let x=1262;x<=1009;x++){
    const i=idx(x,y);
    if(inb(x,y)&&ter[i]!==T.road&&ter[i]!==T.water){ter[i]=T.plaza;vrn[i]=0;blk[i]=0;}
  }
  for(let y=1198;y<=864;y++)for(let x=1224;x<=882;x++){
    const i=idx(x,y);
    if(inb(x,y)&&ter[i]!==T.road&&ter[i]!==T.water&&!blk[i])ter[i]=T.cobble;
  }
  for(let y=1203;y<=932;y++)for(let x=1233;x<=954;x++){
    const i=idx(x,y);
    if(inb(x,y)&&ter[i]!==T.road&&ter[i]!==T.water&&!blk[i])ter[i]=T.pave;
  }
/* ================= 11. ГЕНЕРАТОР РАЙОНІВ ================= */
  function district(x0,y0,x1,y1,z,cats,dens,opts={}){
    const gx0=Math.min(x0,x1),gx1=Math.max(x0,x1),gy0=Math.min(y0,y1),gy1=Math.max(y0,y1);
    const stepX=opts.stepX||26,stepY=opts.stepY||25,sw=opts.sw||4;
    for(let gx=gx0;gx<=gx1;gx+=stepX)for(let gy=gy0;gy<=gy1;gy++){for(let a=0;a<sw;a++)R(gx+a,gy,rd);}
    for(let gy=gy0;gy<=gy1;gy+=stepY)for(let gx=gx0;gx<=gx1;gx++){for(let a=0;a<sw;a++)R(gx,gy+a,rd);}
    for(let by=gy0+sw;by<gy1-7;by+=stepY){
      for(let bx=gx0+sw;bx<gx1-10;bx+=stepX){
        const zc=zone[idx(bx+2,by+2)];
        if(zc!==z)continue;
        if(ter[idx(bx+2,by+2)]===T.water)continue;
        const roll=hsh(bx,by,771);
        const cw=stepX-sw-2,ch=stepY-sw-2;
        const X0=bx+1,X1=bx+cw-2,Y0=by+1,Y1=by+ch-2;
        const bigs=cats.filter(c=>CATS[c][0]>=5&&CATS[c][1]>=5);
        const lows=cats.filter(c=>CATS[c][0]>=5&&CATS[c][1]<=4);
        const pickFrom=(arr,i)=>arr.length?arr[((hsh(bx+i,by,1901)*arr.length)|0)%arr.length]:cats[((hsh(bx+i,by,1773)*cats.length)|0)%cats.length];
        if(roll<0.08){
          for(let ti=0;ti<3;ti++){
            const tx=bx+ri(0,cw),ty=by+ri(0,ch);
            if(inb(tx,ty)&&!blk[idx(tx,ty)]&&ter[idx(tx,ty)]===T.grass)
              prop(hsh(tx,ty,872)<0.5?'tree_o':'tree_b',tx,ty,{s:0});
          }
          continue;
        }
        if(roll<0.60){
          const cA=pickFrom(bigs,1),cB=pickFrom(bigs,2);
          const cC=pickFrom(lows,3),cD=pickFrom(lows,4);
          let n=0;
          const ax=X0,ay=Y0;
          if(placeB(ax,ay,cA,z))n++;
          const bx2=X1-CATS[cB][0]+1;
          if(bx2>ax+CATS[cA][0]&&placeB(bx2,ay,cB,z))n++;
          const cy2=Y1-CATS[cC][1]+1;
          if(cy2>ay+CATS[cA][1]&&placeB(X0,cy2,cC,z))n++;
          const dx2=X1-CATS[cD][0]+1;
          if(dx2>X0+CATS[cC][0]&&placeB(dx2,cy2,cD,z))n++;
          if(n>=2)courtyard(X0+1,ay+CATS[cA][1]+1,X1-X0-1,M.max(3,cy2-ay-CATS[cA][1]-1),z);
          if(n===0){
            const cat=cats[((hsh(bx,by,1773)*cats.length)|0)%cats.length];
            placeB(X0+ri(0,M.max(0,X1-X0-CATS[cat][0]+1)),Y0+ri(0,M.max(0,Y1-Y0-CATS[cat][1]+1)),cat,z);
          }
        } else if(roll<0.80){
          let x=X0;
          for(let i=0;i<3&&x<=X1-3;i++){
            const cat=pickFrom(lows,1772+i);
            const[wd,dd]=CATS[cat];
            if(placeB(x,Y0,cat,z))x+=wd+2; else x+=3;
          }
          courtyard(X0,Y0+5,X1-X0+1,M.max(3,Y1-Y0-4),z);
        } else {
          const tall=pickFrom(bigs,5);
          let n=0;
          if(placeB(X0+M.max(0,((X1-X0-CATS[tall][0])>>1)),Y0,tall,z))n++;
          const cC=pickFrom(lows,6);
          const cy2=Y1-CATS[cC][1]+1;
          if(cy2>Y0+CATS[tall][1]&&placeB(X0,cy2,cC,z))n++;
          const dx2=X1-CATS[cC][0]+1;
          if(dx2>X0+CATS[cC][0]&&placeB(dx2,cy2,cC,z))n++;
          if(n===0){
            const cat=cats[((hsh(bx,by,1773)*cats.length)|0)%cats.length];
            placeB(X0+ri(0,M.max(0,X1-X0-CATS[cat][0]+1)),Y0+ri(0,M.max(0,Y1-Y0-CATS[cat][1]+1)),cat,z);
          }
        }
        if(hsh(bx,by,1781)<0.3)prop(hsh(bx,by,1782)<0.5?'dumpster':'barrels',bx+2,by+ch,{s:1,loot:hsh(bx,by,1783)<0.5?'dumpster':'barrels'});
      }
    }
  }
/* ================= 12. РАЙОНИ ================= */
  /* ---- РАЙОНИ ПРАВОГО БЕРЕГА (v4.8 «ШИРОКИЙ КИЇВ»: бокси ×1.3-2, сітка 26×25, дороги 4) ---- */
  /* ОБЛОНЬ: панельки, вежі, новобудови */
  district(1072,446,1289,859,1,['panel9','panel9b','panel14','panel15','obol_tower','tower16','moderna','khrus','school','kdg','shop1','glass'],0.8);
  placeB(1127,699,'fnmarket',1);placeB(1165,579,'mall',1);placeB(1131,712,'market',1);
  /* ПУЩА-ВОДИЦЯ: дачі серед лісів і ставків */
  district(531,386,842,666,2,['dacha1','dacha2','vill1','wood1','wood2','cottage_b'],0.5,{stepX:21,stepY:18});
  placeB(680,566,'clinic',2);placeB(765,632,'shop2',2);
  /* КУРЕНІВКА • ВИНОГРАДАР */
  district(863,619,1182,872,3,['khrus','khrus2','khrus3','panel9','vill1','attic','shop1'],0.76);
  placeB(978,766,'school',3);placeB(1097,819,'market',3);
  /* ПОДІЛ: історична забудова + ринок */
  district(1148,779,1302,952,4,['hist2','hist2b','hist2c','hist3','hist4','podil_merch','attic','shop1','shop2','old_manor','stalin'],0.78);
  placeB(1174,912,'rinok',4);placeB(1267,832,'school',4);
  /* СТАРЕ МІСТО */
  district(1131,885,1293,1059,5,['hist2','hist2b','hist2c','hist3','hist4','old_manor','stalin','attic','shop1'],0.8);
  placeB(1233,1019,'admin3',5);
  /* НІВКИ • СИРЕЦЬ */
  district(650,632,1050,992,25,['khrus','khrus2','khrus3','vill1','vill2','attic','shop1','stalin'],0.68,{stepX:20,stepY:17});
  placeB(808,799,'school',25);placeB(914,845,'kdg',25);placeB(723,832,'clinic',25);
  /* ЛУК'ЯНІВКА: сталінки + історична */
  district(1055,779,1157,992,26,['stalin','hist2','hist3','attic','admin3','shop2','hist4'],0.78);
  placeB(1089,899,'market',26);
  /* ШУЛЯВКА • КПІ — ВЕЛИКИЙ РАЙОН (студентські корпуси + панельки) */
  district(859,845,1055,1072,24,['panel9','panel15','khrus','khrus3','kpi_block','moderna','shop1','admin3','attic'],0.76);
  placeB(893,1019,'fnmarket',24);placeB(1021,1059,'clinic',24);placeB(893,1052,'school',24);
  /* СВЯТОШИН: панельки і парки */
  district(608,792,923,1039,27,['panel9','panel9b','moderna','khrus','zhek','shop1','stalin'],0.74);
  placeB(680,952,'school',27);placeB(829,1005,'market',27);
  /* АКАДЕММІСТЕЧКО • НОВОБІЛИЧІ */
  district(480,686,837,1079,28,['glass','moderna','panel14','panel15','panel9','khrus','vill1','cottage_b','school','kdg'],0.7,{stepX:20});
  placeB(574,932,'fnmarket',28);placeB(723,799,'buscenter',28);
  /* БОРЩАГІВКИ: панельне ядро + приватні котеджі */
  placeB(616,1165,'gum_b',37);placeB(701,1265,'magazin',37);
  district(522,1085,944,1331,37,['panel15','panel9','panel9b','moderna','glass','khrus','magazin','school','gum_b'],0.74);
  district(522,1331,944,1578,37,['cottage_b','vill1','vill2','khrus','khrus2','wood1','dacha2','cottage2_b'],0.62,{stepX:21,stepY:18});
  placeB(765,1298,'shop2',37);placeB(850,1365,'kdg',37);
  /* СОЛОМ'ЯНКА */
  district(969,925,1216,1132,21,['stalin','solom_stal','admin3','admin4','attic','hist3','clinic','shop1','school'],0.78);
  placeB(1042,1065,'rinok',21);placeB(1148,1112,'clinic',21);placeB(1097,1032,'admin4',21);
  /* ЧОКОЛІВКА • ЖУЛЯНИ */
  district(799,1052,1021,1352,22,['khrus','khrus2','khrus3','panel9','vill1','dacha1','attic'],0.72,{stepX:20});
  placeB(872,1165,'school',22);placeB(914,1298,'fnmarket',22);
  /* ВІДРАДНИЙ • СОВКИ */
  district(1021,1052,1199,1352,23,['vill1','vill2','dacha1','dacha2','wood2','cottage_b','khrus'],0.58,{stepX:21,stepY:18});
  placeB(1063,1198,'shop1',23);
  /* ПЕЧЕРСЬК • ЛИПКИ */
  district(1250,912,1446,1099,7,['admin3','admin4','stalin','hist3','hist4','old_manor','khres_grand','pech_villa','clinic','buscenter'],0.76);
  placeB(1340,1032,'market',7);placeB(1382,1085,'admin4',7);
  /* ЛИБІДСЬКА */
  district(1148,1025,1259,1232,29,['admin4','buscenter','moderna','glass','tower16','panel9b','shop2','office_c'],0.72);
  placeB(1140,1178,'mall',29);placeB(1199,1232,'gym',29);
  /* ДЕМІЇВСЬКА */
  district(1127,1158,1238,1412,30,['panel9','stalin','khrus','khrus3','shop1','kdg','attic'],0.74);
  placeB(1114,1298,'school',30);placeB(1170,1352,'market',30);
  /* ГОЛОСІЇВ */
  district(1033,1258,1280,1545,31,['panel9','panel9b','holos_tower','moderna','khrus','kdg','shop1','school'],0.74);
  placeB(1106,1398,'fnmarket',31);placeB(1191,1485,'clinic',31);
  /* ТЕРЕМКИ: новобудови */
  district(991,1358,1238,1545,32,['glass','moderna','panel14','panel15','tower16','panel9b','shop1','kdg'],0.72);
  placeB(1063,1485,'mall',32);placeB(1170,1511,'fnmarket',32);
  /* ПИРІГІВ • ФЕОФАНІЯ */
  district(884,1451,1114,1778,33,['cottage_b','vill1','vill2','khrus','khrus2','wood1','dacha2','cottage2_b'],0.5,{stepX:21,stepY:18});
  placeB(999,1631,'shop2',33);
  /* КОНЧА-ЗАСПА: дачі й пансіонати над Дніпром (виправлено: не внизу карти) */
  district(1340,1445,1506,1751,34,['dacha1','dacha2','vill1','wood1','wood2','cottage_b'],0.45,{stepX:22,stepY:19});
  placeB(1404,1565,'shop2',34);placeB(1446,1498,'kdg',34);
  /* ---- РАЙОНИ ЛІВОГО БЕРЕГА ---- */
  /* ТРОЄЩИНА: колоритні башти + Воскресенський собор */
  district(1370,446,1736,799,14,['panel_c1','panel_c2','panel_c3','troj_panel','tower_g','panel15','moderna','khrus','shop1','school','kdg'],0.78);
  placeB(1468,599,'fnmarket',14);placeB(1617,699,'market',14);placeB(1531,666,'school',14);placeB(1659,566,'kdg',14);
  /* ВИГУРІВЩИНА */
  district(1395,686,1668,892,15,['retroA','retroB','retroC','retroD','retroE','shop1','khrus'],0.7);
  placeB(1489,799,'shop2',15);
  /* ВОСКРЕСЕНКА • РАЙДУЖНИЙ */
  district(1340,772,1651,985,11,['panel9','panel9b','panel14','left_panel','khrus','glass','shop1','school'],0.76);
  placeB(1404,845,'fnmarket',11);placeB(1553,912,'market',11);
  /* РУСАНІВКА • БЕРЕЗНЯКИ */
  district(1387,839,1557,1005,12,['panel9','panel9b','moderna','khrus2','attic','shop1','clinic'],0.76);
  placeB(1382,952,'fnmarket',12);placeB(1480,992,'school',12);
  /* СОЦМІСТЕЧКО • ДВРЗ */
  district(1531,792,1863,1052,13,['panel9','left_panel','ind_hangar','factory','factory2','warehouse_b','garage','khrus','shop2','towerb1'],0.66);
  placeB(1617,885,'fnmarket',13);placeB(1744,965,'market',13);
  /* ДАРНИЦЯ • РЕМБАЗА */
  district(1459,992,1821,1312,17,['factory','factory2','ind_hangar','garage','hist_ruin','zhek','khrus','panel9','admin3'],0.6,{stepX:21});
  placeB(1531,1165,'fnmarket',17);placeB(1680,1245,'rinok',17);
  /* ПОЗНЯКИ • ОСОКОРКИ: новобудови над озерами */
  district(1497,1145,1795,1485,18,['panel14','glass','panel9','panel9b','moderna','tower16','shop1','mall','kdg','school'],0.76);
  placeB(1574,1298,'mall',18);placeB(1702,1378,'fnmarket',18);placeB(1617,1432,'school',18);
  /* ЧЕРВОНИЙ ХУТІР: квартал за Вирлицею + автопарк */
  placeB(1851,1132,'busdepot_b',18);placeB(1893,1099,'school',18);
  district(1838,1142,2000,1075,18,['panel15','panel14','glass','tower16','moderna','khrus','villa_r','magazin','shop1','school'],0.74);
  placeB(1872,1112,'magazin',18);
  /* ХАРКІВСЬКИЙ МАСИВ */
  district(1540,1012,1838,1352,19,['towerb1','towerb2','panel14','panel15','panel9','left_panel','moderna','shop2','school'],0.76);
  placeB(1638,1132,'fnmarket',19);placeB(1766,1218,'market',19);
  /* БОРТНИЧІ */
  district(1766,1312,1936,1665,20,['vill1','vill2','wood1','wood2','dacha2','cottage_b','khrus','cottage2_b'],0.52,{stepX:21,stepY:18});
  placeB(1702,1498,'shop2',20);
  /* ЛІСОВИЙ МАСИВ: панельки + ДВРЗ-2 у лісі */
  district(1638,686,1949,945,47,['panel15','troj_panel','panel9','factory','ind_hangar','khrus','villa_r','school','shop1'],0.7);
  placeB(1702,799,'magazin',47);placeB(1808,865,'factory',47);placeB(1680,766,'school',47);
  /* ---- ПЕРЕДМІСТЯ ---- */
  district(73,233,265,732,38,['vill1','vill2','wood1','wood2','dacha1','dacha2','cottage_b','cottage2_b'],0.6,{stepX:21,stepY:18});
  district(714,1518,1029,1835,35,['vill1','vill2','wood1','wood2','dacha1','dacha2','cottage_b','cottage2_b'],0.5,{stepX:23,stepY:19});
  district(416,1185,710,1478,36,['cottage_b','vill1','vill2','dacha2','wood2','school'],0.62,{stepX:20});
  district(159,233,297,466,39,['vill2','wood1','wood2','dacha2','cottage_b'],0.42,{stepX:23,stepY:19});
  district(73,133,180,466,40,['wood1','wood2','vill2','dacha1'],0.38,{stepX:23,stepY:19});
  district(2241,486,2390,845,41,['panel_b1','panel_b2','panel_v1','moderna','khrus','shop2','fnmarket','vill1'],0.72);
  district(2320,686,2465,1112,42,['vill1','vill2','wood2','cottage_b','dacha1'],0.5,{stepX:23,stepY:19});
  district(2346,1312,2480,1835,43,['panel_b1','panel_v1','moderna','buscenter','khrus','fnmarket','shop2'],0.72);
  district(2420,1312,2509,1578,44,['vill1','dacha2','cottage_b','wood2'],0.45,{stepX:23,stepY:19});
  /* Вишгород + ПІРНІВ (дачі біля затоки) */
  district(1170,70,1412,379,46,['panel_v1','wood1','vill1','cottage_b'],0.55,{stepX:21});
  placeB(1276,233,'shop2',46);
  district(1299,156,1424,179,46,['dacha1','dacha2','vill1','wood1','cottage2_b','villa_r'],0.55,{stepX:21,stepY:18});
  placeB(1353,166,'magazin',46);
  /* ТРИПІЛЛЯ • ТЕЦ: електростанція + селище енергетиків */
  district(1510,1665,1625,1875,48,['tec_hall','cool_b','factory','factory2','warehouse_b','garage','khrus','vill1','cottage2_b'],0.6,{stepX:23,stepY:19});
  placeB(1744,1831,'shop2',48);
  /* ---- INFILL: заповнення прогалин між кварталами новими будівлями ---- */
  (function(){
    const CITY_Z={1:1,3:1,4:1,5:1,6:1,7:1,11:1,12:1,13:1,14:1,15:1,17:1,18:1,19:1,21:1,22:1,23:1,24:1,25:1,26:1,27:1,28:1,29:1,30:1,31:1,32:1,37:1,47:1};
    const INFILL={
      1:['panel9','panel14','obol_tower','glass','tower16','moderna'],
      3:['khrus','khrus3','attic','panel9'],
      4:['hist2','hist2b','hist3','podil_merch','stalin'],
      5:['hist2','hist4','old_manor','stalin'],
      6:['khres_grand','stalin','shop1','admin3'],
      7:['admin3','stalin','pech_villa','clinic'],
      11:['panel9','left_panel','glass'],
      12:['panel9','panel9b','attic'],
      13:['panel9','ind_hangar','left_panel'],
      14:['troj_panel','panel_c1','panel_c2','tower_g'],
      15:['retroA','retroB','retroD','khrus'],
      17:['ind_hangar','factory','zhek','khrus'],
      18:['panel14','glass','moderna','tower16'],
      19:['towerb1','towerb2','panel14','left_panel'],
      21:['stalin','solom_stal','attic','admin3'],
      22:['khrus','khrus3','panel9'],
      23:['vill1','dacha1','khrus'],
      24:['kpi_block','panel9','moderna'],
      25:['khrus2','vill1','attic'],
      26:['stalin','hist3','attic'],
      27:['panel9b','moderna','zhek'],
      28:['glass','moderna','panel14'],
      29:['admin4','buscenter','glass'],
      30:['panel9','stalin','khrus'],
      31:['holos_tower','panel9','kdg'],
      32:['glass','panel14','moderna'],
      37:['cottage_b','vill1','khrus'],
      47:['troj_panel','panel15','khrus'],
    };
    let n=0;
    for(let by=8;by<H-8;by+=2)for(let bx=8;bx<W-8;bx+=2){
      const z=zone[idx(bx+2,by+2)];
      if(!CITY_Z[z])continue;
      if(ter[idx(bx,by)]!==T.grass&&ter[idx(bx,by)]!==T.sidewalk&&ter[idx(bx,by)]!==T.dirt)continue;
      const r=hsh(bx,by,991);
      if(r>0.52)continue;
      const cats=INFILL[z];if(!cats)continue;
      const cat=cats[((hsh(bx+7,by+3,992)*cats.length)|0)%cats.length];
      if(placeB(bx,by,cat,z))n++;
    }
    IB.INFILL_N=n;
  })();
/* ================= 13. ВИЗНАЧНІ БУДІВЛІ-ДОМІНАНТИ (гарантовані) ================= */
  /* Іподром: трек з огорожею */
  (function(){
    const cx2=1021,cy2=1395,rx2=30,ry2=16;
    for(let a=0;a<72;a++){
      const ang=a/72*Math.PI*2;
      const x=M.round(cx2+M.cos(ang)*(rx2+3)),y=M.round(cy2+M.sin(ang)*(ry2+3));
      if(inb(x,y)&&blk[idx(x,y)]===0&&ter[idx(x,y)]!==T.road&&a%2===0)prop('fence',x,y,{s:0});
    }
    for(let x=cx2-16;x<=cx2+12;x+=2){if(inb(x,cy2-ry2-4)&&!blk[idx(x,cy2-ry2-4)])prop('bench',x,cy2-ry2-4,{s:1});}
    if(placeB(cx2-10,cy2+5,'factory',32)){}
    prop('tank',cx2+12,cy2+7,{s:1});prop('chimney',cx2+14,cy2+5,{s:1});
    prop('kiosk',cx2,cy2-7,{s:1,loot:'crate'});
    prop('lamp_b',cx2,cy2,{s:1});
  })();
  /* АЕРОПОРТ ЖУЛЯНИ: смуга + ангари + термінал */
  (function(){
    HR(1304,1309,824,1044,drt);              /* злітна смуга */
    keep(824,1302,1044,1314);
    placeB(874,1294,'hangar',22,true);placeB(914,1294,'hangar',22,true);
    placeB(844,1312,'garage',22);placeB(850,1312,'garage',22);placeB(856,1312,'garage',22);
    prop('fence',874,1312,{s:0});prop('fence',884,1312,{s:0});prop('fence',894,1312,{s:0});
    prop('lamp_b',904,1310,{s:1});prop('crate',944,1312,{s:1,loot:'crate'});
  })();
  /* БОРТНИЦЬКА СТАНЦІЯ АЕРАЦІЇ */
  (function(){
    placeB(1710,1451,'ind_hangar',20,true);placeB(1719,1458,'ind_hangar',20,true);
    prop('tank',1706,1445,{s:1});prop('tank',1708,1438,{s:1});prop('chimney',1717,1448,{s:1});prop('chimney',1719,1448,{s:1});
    prop('fpipe_h',1723,1445,{s:0});prop('fboiler',1727,1445,{s:1});
    wdTowers.push({x:1714,y:1451,n:'ВЕЖА АЕРАЦІЇ • БОРТНИЧІ'});
  })();
  /* ДЕПО МЕТРО (3) */
  placeB(1744,1012,'depo_m',17);placeB(1161,552,'depo_m',1);placeB(1897,1092,'depo_m',19);
  /* Стадіони — майданчики */
  (function(){
    for(let y=1249;y<=1011;y++)for(let x=983;x<=1289;x++){
      if(inb(x,y)&&ter[idx(x,y)]!==T.road&&ter[idx(x,y)]!==T.water&&!blk[idx(x,y)])ter[idx(x,y)]=T.park;
    }
    for(let x=1251;x<=1287;x+=2){if(inb(x,981)&&!blk[idx(x,981)])prop('bench',x,981,{s:1});}
  })();
  (function(){
    for(let y=516;y<=544;y++)for(let x=1558;x<=1594;x++){
      if(inb(x,y)&&ter[idx(x,y)]!==T.road&&!blk[idx(x,y)])ter[idx(x,y)]=T.park;
    }
  })();
  /* Майдан Незалежності: прибираємо будівлі, що пролізли */
  for(let bi2=blds.length-1;bi2>=0;bi2--){
    const b=blds[bi2];
    if(b.x+b.wT>1234&&b.x<1262&&b.y+b.dT>983&&b.y<1009)blds.splice(bi2,1);
    if(b.x+b.wT>1198&&b.x<1224&&b.y+b.dT>864&&b.y<882)blds.splice(bi2,1);
    if(b.x+b.wT>1203&&b.x<1233&&b.y+b.dT>932&&b.y<954)blds.splice(bi2,1);
  }
  for(let y=1234;y<=983;y++)for(let x=1262;x<=1009;x++){
    const i=idx(x,y);
    if(inb(x,y)&&ter[i]!==T.road&&ter[i]!==T.water){ter[i]=T.plaza;vrn[i]=0;blk[i]=0;}
  }
  for(let y=1198;y<=864;y++)for(let x=1224;x<=882;x++){
    const i=idx(x,y);
    if(inb(x,y)&&ter[i]!==T.road&&ter[i]!==T.water&&!blk[i])ter[i]=T.cobble;
  }
  for(let y=1203;y<=932;y++)for(let x=1233;x<=954;x++){
    const i=idx(x,y);
    if(inb(x,y)&&ter[i]!==T.road&&ter[i]!==T.water&&!blk[i])ter[i]=T.pave;
  }
  keep(1234,983,1262,1009);   /* Майдан — без забудови */
  keep(1198,864,1224,882);   /* Контрактова */
  keep(1203,932,1233,954);   /* Софійська */
/* ================= 14. КПІ КЕМПУС • ПАРК • ЗООПАРК (v4.8: великий район КПІ) ================= */
  (function(){
    const km=998,my=933;                     /* kpi_main */
    for(let bi2=blds.length-1;bi2>=0;bi2--){
      const b=blds[bi2];
      if(b.x+b.wT>988&&b.x<1128&&b.y+b.dT>941&&b.y<1013)blds.splice(bi2,1);   /* парк КПІ */
      if(b.x+b.wT>965&&b.x<1017&&b.y+b.dT>906&&b.y<934)blds.splice(bi2,1);   /* зоопарк */
    }
    for(let y=941;y<=1013;y++)for(let x=988;x<=1128;x++){
      const i=idx(x,y);
      if(!inb(x,y)||ter[i]===T.water||ter[i]===T.road)continue;
      if(blk[i])blk[i]=0;
      ter[i]=T.park;vrn[i]=0;
    }
    for(let x=988+26;x<=1128-10;x++){const y=941+26+M.round(3*M.sin(x*0.08));for(let d=0;d<2;d++)if(inb(x,y+d)&&ter[idx(x,y+d)]===T.park)ter[idx(x,y+d)]=T.pave;}
    for(let y=941+34;y<=941+34;y+=12){for(let x=988+24;x<=1128-24;x++){const i=idx(x,y);if(inb(x,y)&&ter[i]===T.park)ter[i]=T.pave;}}
    prop('fountain',988+50,941+30,{s:0});
    for(let i2=0;i2<10;i2++){const fx=988+((hsh(i2,7,511)*110)|0)-30,fy=941+((hsh(i2,11,512)*60)|0)+10;if(inb(fx,fy)&&ter[idx(fx,fy)]===T.park)prop('flowerbed',fx,fy,{s:0});}
    for(let i2=0;i2<14;i2++){const bx=988+((hsh(i2,3,521)*115)|0)-28,by=941+((hsh(i2,5,522)*62)|0)+9;if(inb(bx,by)&&!blk[idx(bx,by)]&&ter[idx(bx,by)]!==T.water)prop('bench',bx,by,{s:1});}
    for(let i2=0;i2<10;i2++){const px=988+((hsh(i2,9,531)*115)|0)-28,py=941+((hsh(i2,13,532)*62)|0)+9;if(inb(px,py)&&!blk[idx(px,py)]&&ter[idx(px,py)]!==T.water)prop('park_lamp',px,py,{s:0});}
    prop('playground',988+66,941+30,{s:0});
    for(let x=988+14;x<=1128-14;x+=3){prop('tree_chestnut',x,941+1,{s:0});prop('tree_chestnut',x,1013-1,{s:0});}
    for(let y=906;y<=934;y++){prop('fence_park',965,y,{s:0});prop('fence_park',1017,y,{s:0});}
    for(let x=965;x<=1017;x++){prop('fence_park',x,906,{s:0});}
    prop('park_gate',965+26,906-2,{s:0});
    for(let y=906;y<=934;y++)for(let x=965;x<=1017;x++){
      const i=idx(x,y);
      if(!inb(x,y)||ter[i]===T.water||ter[i]===T.road)continue;
      if(blk[i])blk[i]=0;
      ter[i]=T.park;vrn[i]=0;
    }
    for(let i2=0;i2<12;i2++){const tx=965-14+((hsh(i2,1,541)*58)|0),ty=906-8+((hsh(i2,2,542)*28)|0);if(inb(tx,ty)&&!blk[idx(tx,ty)]&&ter[idx(tx,ty)]===T.park)prop(hsh(tx,ty,543)<0.4?'tree_park':hsh(tx,ty,543)<0.7?'tree_willow':'bush',tx,ty,{s:0});}
    prop('bench',965+8,906+12,{s:1});prop('bench',1017-6,906+12,{s:1});prop('fountain',965+16,906+6,{s:0});
    placeB(km-30,my+6,'kpi_block',24,true);
    placeB(km+12,my+4,'kpi_block',24,true);
    placeB(km+24,my-6,'kpi_block',24,true);
    placeB(km-22,my-4,'kpi_block',24,true);
    placeB(km+36,my+4,'kpi_block',24,true);
    placeB(km+48,my-4,'kpi_block',24,true);
  })();
/* ================= 15. АЗС ================= */
  const GASST=[];
  function gasStation(gx,gy,zn){
    for(let yy=gy;yy<gy+6;yy++)for(let xx=gx;xx<gx+7;xx++){
      if(!inb(xx,yy))continue;const i=idx(xx,yy);
      if(ter[i]===T.water||ter[i]===T.road)continue;
      ter[i]=T.concrete;vrn[i]=0;blk[i]=1;
    }
    for(let yy=gy+1;yy<=gy+4;yy++)for(let xx=gx+1;xx<=gx+5;xx++)blk[idx(xx,yy)]=0;
    for(let xx=gx+2;xx<=gx+4;xx++){if(inb(xx,gy+5))blk[idx(xx,gy+5)]=0;}
    prop('gas_canopy',gx+3,gy+1,{s:0});
    prop('gas_pump',gx+1,gy+2,{s:1,meta:'pump'});
    prop('gas_pump',gx+4,gy+2,{s:1,meta:'pump'});
    prop('gas_sign',gx+6,gy+5,{s:1});
    prop('kiosk',gx+1,gy+5,{s:1,loot:'trunk'});
    prop('barrels',gx+5,gy+5,{s:1,loot:'barrels'});
    prop('lamp_b',gx+3,gy+4,{s:1});
    GASST.push({x:gx+3.5,y:gy+3,n:'АЗС • '+(IB.ZONES[zn]?IB.ZONES[zn].n:'')});
  }
  gasStation(1148,646,1); gasStation(723,899,27); gasStation(999,792,25); gasStation(637,666,2); gasStation(1042,1198,22); gasStation(1106,1365,30); gasStation(1170,1065,21); gasStation(1446,932,7);
  gasStation(1680,1132,17); gasStation(1744,1232,19); gasStation(1702,1432,20); gasStation(2308,766,41); gasStation(2398,1498,43); gasStation(148,499,38); gasStation(233,699,39); gasStation(595,1398,37);
  for(const gs of GASST)keep((gs.x|0)-4,(gs.y|0)-2,(gs.x|0)+4,(gs.y|0)+6);
/* ================= 16. МЕТРО: 52 ВХОДИ НА ПОВЕРХНІ ================= */
  const stations=[];
  for(const st of IB.MSTATIONS){
    prop('metro_m',st.x,st.y,{s:1,meta:st.n});
    blk[idx(st.x,st.y)]=0;
    stations.push({x:st.x,y:st.y,n:st.n});
    keep(st.x-3,st.y-3,st.x+3,st.y+3);
    if(inb(st.x+2,st.y+1)&&blk[idx(st.x+2,st.y+1)]===0)prop('lamp_b',st.x+2,st.y+1,{s:1});
  }
  /* підземні переходи */
  const passages=[
    {a:[1245,985],b:[1251,991],n:'ПІДЗЕМНИЙ ПЕРЕХІД — МАЙДАН'},
    {a:[1232,1007],b:[1244,990],n:'ПІДЗЕМНИЙ ПЕРЕХІД — ХРЕЩАТИК'},
    {a:[1208,874],b:[1214,876],n:'ПІДЗЕМНИЙ ПЕРЕХІД — ПОДІЛ'},
    {a:[1249,1032],b:[1243,1035],n:'ПІДЗЕМНИЙ ПЕРЕХІД — ПАЛАЦ СПОРТУ'},
  ];
  for(const p of passages){prop('stairs',p.a[0],p.a[1],{s:0,meta:'pass'});prop('stairs',p.b[0],p.b[1],{s:0,meta:'pass'});}
/* ================= 17. БАЗА ВВ13 • КПІ ================= */
  const BASE={x:1012.5,y:946.6,r:6.5};
  keep(1004,939,1020,953);
  prop('sandbag',1007,943,{s:1});prop('sandbag',1015,944,{s:1});prop('sandbag',1008,946,{s:0});
  prop('barr',1007,946,{s:1});prop('barr',1015,946,{s:1});prop('tank',1006,948,{s:1});
  prop('cache',1014,948,{s:0,loot:'crate'});prop('dumpster',1005,945,{s:1,loot:'dumpster'});
  prop('lamp_b',1009,948,{s:1});prop('lamp_b',1015,949,{s:1});prop('flag',1012,945,{s:0});
  prop('doorp',1012,947,{s:0,meta:'vv13'});
/* ================= 17.5 ПІРСИ І ЧОВНИ НА ВОДІ ================= */
  (function(){
    const PIERS=[[1497,839],[999,1198],[1599,479],[1348,133],[1795,1085],[1429,1162],[1267,785]];
    for(const[px,py]of PIERS){if(inb(px,py)&&ter[idx(px,py)]===T.water)prop('pier_w',px,py,{s:0});}
    const BOATS=[[1382,766],[1472,1145],[1744,1765],[1361,33],[1574,1065],[1702,1698]];
    for(const[bx,by,bt]of BOATS){if(inb(bx,by)&&ter[idx(bx,by)]===T.water)prop(bt,bx,by,{s:0});}
  })();
/* ================= 18. СХОВАНКИ ================= */
  const safes=[
    {x:1153,y:586,n:'КВАРТИРА ВІКТОРА',z:'ОБОЛОНЬ'},
    {x:637,y:532,n:'ХАТА ЛІСНИКА • ПУЩА-ВОДИЦЯ',z:'ПУЩА-ВОДИЦЯ'},
    {x:1208,y:839,n:'ПОДІЛЬСЬКИЙ ПІДВАЛ',z:'ПОДІЛ'},
    {x:1208,y:992,n:'СКЛАД БІЛЯ ЗОЛОТИХ ВОРОТ',z:'СТАРЕ МІСТО'},
    {x:1442,y:1158,n:'ТАБІР НА ГІДРОПАРКУ',z:'ГІДРОПАРК'},
    {x:1489,y:885,n:'КВАРТИРА НА ЛІВОБЕРЕЖЖІ',z:'ЛІВОБЕРЕЖЖЯ • ВОСКРЕСЕНКА'},
    {x:1659,y:1178,n:'СКЛАД У ПРОМЗОНІ ДАРНИЦІ',z:'ДАРНИЦЯ • РЕМБАЗА'},
    {x:1076,y:1019,n:'ГАРАЖ БІЛЯ ВОКАЗАЛУ',z:'СОЛОМ\'ЯНКА'},
    {x:1531,y:566,n:'БУНКЕР ТРОЄЩИНИ',z:'ТРОЄЩИНА'},
    {x:1497,y:925,n:'ПІДВАЛ РУСАНІВКИ',z:'РУСАНІВКА • БЕРЕЗНЯКИ'},
    {x:1702,y:1165,n:'ПІДВАЛ ХАРКІВСЬКОГО',z:'ХАРКІВСЬКИЙ МАСИВ'},
    {x:1744,y:1498,n:'ХАТА БОРТНИЧІВ',z:'БОРТНИЧІ'},
    {x:1106,y:1332,n:'КВАРТИРА ГОЛОСІЄВА',z:'ГОЛОСІЇВ'},
    {x:1084,y:1698,n:'КОТЕДЖ ФЕОФАНІЇ',z:'ПИРІГІВ • ФЕОФАНІЯ'},
    {x:1446,y:1598,n:'ДАЧА КОНЧА-ЗАСПА',z:'КОНЧА-ЗАСПА'},
    {x:1063,y:1485,n:'ХАТА ТЕРЕМКІВ',z:'ТЕРЕМКИ'},
    {x:893,y:1178,n:'ПОДВАЛ ЧОКОЛІВКИ',z:'ЧОКОЛІВКА • ЖУЛЯНИ'},
    {x:1016,y:999,n:'ЛАБОРАНТСЬКА КПІ',z:'ШУЛЯВКА • КПІ'},
    {x:978,y:746,n:'ПОДВАЛ КУРЕНІВКИ',z:'КУРЕНІВКА • ВИНОГРАДАР'},
    {x:680,y:912,n:'СХОВАНКА СВЯТОШИНА',z:'СВЯТОШИН'},
    {x:595,y:899,n:'НОВОБІЛИЧІ • ПІДВАЛ',z:'АКАДЕММІСТЕЧКО • НОВОБІЛИЧІ'},
    {x:808,y:1232,n:'ХАТА БОРЩАГІВКИ',z:'БОРЩАГІВКИ • КРЮКІВЩИНА'},
    {x:535,y:1325,n:'КОТЕДЖ ВИШНЕВОГО',z:'ВИШНЕВЕ'},
    {x:850,y:1665,n:'ПІДВАЛ ЧАБАНІВ',z:'ХОТІВ • ЧАБАНИ • ГАТНЕ'},
    {x:148,y:399,n:'КОТЕДЖ • БУЧА',z:'БУЧА • ІРПІНЬ'},
    {x:190,y:632,n:'ДАЧА В ІРПНІ',z:'БУЧА • ІРПІНЬ'},
    {x:212,y:353,n:'ХАТА • ГОСТОМЕЛЬ',z:'ГОСТОМЕЛЬ • МОЩУН'},
    {x:254,y:399,n:'ХАТА ЛІСНИКА • МОЩУН',z:'ГОСТОМЕЛЬ • МОЩУН'},
    {x:116,y:286,n:'ХАТА • ВОРЗЕЛЬ',z:'ВОРЗЕЛЬ • МИХАЙЛІВКА'},
    {x:2308,y:699,n:'СХОВАНКА БРОВАРІВ',z:'БРОВАРИ'},
    {x:2368,y:899,n:'ХАТА КНЯЖИЧІВ',z:'КНЯЖИЧІ • ТРЕБУХІВ'},
    {x:2413,y:1565,n:'ПІДВАЛ БОРИСПОЛЯ',z:'БОРИСПІЛЬ'},
    {x:2457,y:1465,n:'ХАТА ПРОЛІСКІВ',z:'ПРОЛІСКИ • ЩАСЛИВЕ'},
    {x:1297,y:199,n:'ПОДВАЛ ВИШГОРОДА',z:'ВИШГОРОД • ГРЕБЛЯ'},
    {x:1829,y:832,n:'КОТРИЦЯ БИКІВНІ',z:'БИКІВНЯ • ДЕСНА'},
    {x:1336,y:399,n:'СТОЯНКА МУРОМЦЯ',z:'ДНІПРОВСЬКІ ОСТРОВИ'},
    {x:1242,y:772,n:'СХОВИЩЕ РИБАЛЬСЬКОГО',z:'ДНІПРОВСЬКІ ОСТРОВИ'},
    {x:1548,y:1265,n:'ДАЧА ДОЛОБЕЦЬКОГО',z:'ДНІПРОВСЬКІ ОСТРОВИ'},
    {x:1042,y:686,n:'ДАЧА ВИНОГРАДАРЯ',z:'КУРЕНІВКА • ВИНОГРАДАР'},
    {x:1289,y:985,n:'СКЛЕП ПЕЧЕРСЬКА',z:'ПЕЧЕРСЬК • ЛИПКИ'},
  ];
  for(const s of safes)prop('cache',s.x,s.y,{s:0,meta:'safe'});
/* ================= 19. NPC ================= */
  const npcs=[
    {x:1157.5,y:606.5,n:'ВАЛЕНТИНА — ТОРГОВКА З ОБЛОНІ',role:'trader'},
    {x:1246.5,y:982.5,n:'СЕРГІЙ — ТАБІР МАЙДАНУ',role:'camp'},
    {x:1429.5,y:1162.5,n:'ОЛЯ — МЕДСЕСТРА ГІДРОПАРКУ',role:'medic'},
    {x:1489.5,y:1079.5,n:'ПАТОН — ВАРТОВИЙ МОСТУ',role:'guard'},
    {x:1489.5,y:872.5,n:'ГАНЯ — ЛІВОБЕРЕЖЖЯ',role:'trader2'},
    {x:1012.5,y:992.5,n:'ОЛЕГ — ВАРТОВИЙ КПІ',role:'guard'},
    {x:1212.5,y:879.5,n:'МІКОЛА — РИБАЛКА З ПОШТОВОЇ',role:'trader2'},
    {x:1523.5,y:579.5,n:'ОЛЕКСІЙ — ТРОЄЩИНА',role:'camp'},
    {x:1702.5,y:1178.5,n:'ЗОЯ — ХАРКІВСЬКИЙ МАСИВ',role:'trader2'},
    {x:1106.5,y:1312.5,n:'ГРИЦЬКО — ГОЛОСІЇВСЬКИЙ',role:'camp'},
    {x:144.5,y:446.5,n:'ТАРАС — БУЧА',role:'trader2'},
    {x:2323.5,y:666.5,n:'ІГОР — БРОВАРИ',role:'trader2'},
    {x:2405.5,y:1498.5,n:'ВІРА — БОРИСПІЛЬ',role:'trader2'},
    {x:680.5,y:872.5,n:'СТЕПАН — СВЯТОШИН',role:'guard'},
  ];
  for(const n of npcs){keep((n.x|0)-2,(n.y|0)-2,(n.x|0)+2,(n.y|0)+2);}
  /* радіовежі */
  const towers=[].concat(wdTowers,[
    {x:856,y:713,n:'ВИШКА СИРЕЦЬ'},
    {x:637,y:965,n:'ВИШКА СВЯТОШИНА'},
    {x:1370,y:566,n:'ВИШКА ТРОЄЩИНИ'},
    {x:1736,y:832,n:'ВИШКА БИКІВНІ'},
    {x:1829,y:1099,n:'ВИШКА ЧЕРВОНОГО ХУТОРА'},
    {x:169,y:433,n:'ВИШКА ІРПЕНЯ'},
    {x:1744,y:1165,n:'ВИШКА ВИРЛИЦІ'},
    {x:1106,y:566,n:'ВИШКА ОБЛОНІ'},
    {x:1531,y:1765,n:'ВИШКА ЖУКОВОГО'},
    {x:2323,y:632,n:'ВИШКА БРОВАРІВ'},
  ]);
  for(const t of towers){keep((t.x|0)-2,(t.y|0)-2,(t.x|0)+2,(t.y|0)+2);}
/* ================= 20. АВТО ================= */
  const CARS=IB.SPR.CARS;
  const cars=[];
  function addCar(mdl,x,y,dir,drivable,fuel,hp,exact){
    const vr=hsh((x*7+y)|0,3,715)<0.42?(hsh(x|0,y|0,716)<0.5?'a':'b'):null;
    cars.push({mdl,var:vr,x:exact?x:x+0.5,y:exact?y:y+0.5,dir,drivable,fuel,hp,broken:!drivable,looted:false});
  }
  function curbOff(x,y,dir,hw,side){
    const dv=[[1,0],[-1,0],[0,1],[0,-1]][dir];
    const p=side===-1?[dv[1],-dv[0]]:[-dv[1],dv[0]];
    let r=0;while(r<5&&inb(x+p[0]*(r+1),y+p[1]*(r+1))&&ter[idx(x+p[0]*(r+1),y+p[1]*(r+1))]===T.road&&!brg[idx(x+p[0]*(r+1),y+p[1]*(r+1))])r++;
    let l=0;while(l<5&&inb(x-p[0]*(l+1),y-p[1]*(l+1))&&ter[idx(x-p[0]*(l+1),y-p[1]*(l+1))]===T.road&&!brg[idx(x-p[0]*(l+1),y-p[1]*(l+1))])l++;
    const hi=r+0.5-hw-0.07, lo=hw+0.07-(l+0.5);
    return [p,M.max(lo,hi)];
  }
  addCar('vaz',1157,606,0,true,45,95);
  addCar('truck',1140,626,1,true,60,120);
  const MDLS=['vaz','lanos','skoda','taxi','suv','vaz','lanos','truck','vaz','police','skoda','van','lanos','delivery','taxi','ambulance'];
  let carN=2;
  outer:
  for(let y=60;y<H-8;y+=4)for(let x=60;x<W-8;x+=4){
    if(carN>=190)break outer;
    if(ter[idx(x,y)]!==T.road||brg[idx(x,y)]||hsh(x,y,707)>0.3)continue;
    const rm=rdm[idx(x,y)];
    if(rm===15||rm===16)continue;
    const vert=(rm&1||rm&4)&&!(rm&2||rm&8);
    const horiz=(rm&2||rm&8)&&!(rm&1||rm&4);
    const dir=vert?(hsh(x,y,709)<0.5?1:3):(horiz?(hsh(x,y,710)<0.5?0:2):(hsh(x,y,711)<0.5?0:2));
    const mdl=MDLS[ri(0,MDLS.length-1)];
    const[cp,off]=curbOff(x,y,dir,CARS[mdl].wt*0.5);
    addCar(mdl,x+0.5+cp[0]*off,y+0.5+cp[1]*off,dir,hsh(x,y,712)<0.6,15+M.round(55*hsh(x,y,713)),70+M.round(30*hsh(x,y,714)),true);
    carN++;
  }
  /* ключові авто біля вузлів */
  addCar('skoda',1246,987,3,true,25,70); addCar('skoda',1429,1236,2,true,38,79); addCar('vaz',1211,872,1,true,51,88); addCar('truck',1446,1074,0,true,64,97); addCar('skoda',1211,872,3,true,37,106); addCar('vaz',1095,966,2,true,50,115); addCar('lanos',1012,946,1,true,63,74); addCar('taxi',1248,987,0,true,36,83); addCar('suv',1659,1072,3,true,49,92); addCar('vaz',1766,1244,2,true,62,101); addCar('vaz',148,399,1,true,35,110); addCar('skoda',2323,632,0,true,48,119); addCar('lanos',552,1325,3,true,61,78); addCar('skoda',1042,1395,2,true,34,87); addCar('vaz',1387,1122,1,true,47,96); addCar('suv',1553,592,0,true,60,105);
/* ================= 21. ДЕРЕВА + ЛІСИ ================= */
  for(let y=4;y<H-4;y+=2)for(let x=4;x<W-4;x+=2){
    const i=idx(x,y);
    if(ter[i]!==T.grass||blk[i])continue;
    const r=hsh(x,y,808);
    const z=zone[i];
    if(z===45||z===39||z===40||z===16||z===2){
      if(r<0.10)prop('pine',x,y,{s:0});
      else if(r<0.16)prop('tree_s',x,y,{s:0});
      else if(r<0.20)prop('tree_big',x,y,{s:0});
      else if(r<0.23)prop('tree_o2',x,y,{s:0});
      else if(r<0.26)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===38){
      if(r<0.07){const tw=hsh(x,y,821);prop(tw<0.3?'tree_a':tw<0.6?'tree_b':tw<0.85?'tree_o2':'tree_big',x,y,{s:0});}
      else if(r<0.11)prop('bush',x,y,{s:0});
      continue;
    }
    if(z===9||z===10){
      if(r<0.10){const tw=hsh(x,y,823);prop(tw<0.4?'tree_p':tw<0.7?'tree_willow':tw<0.9?'tree_o':'tree_big',x,y,{s:0});}
      else if(r<0.13)prop('bush',x,y,{s:0});
      continue;
    }
    const p=(z===4||z===5||z===6||z===7)?0.05:0.07;
    if(r<p){const tw=hsh(x,y,818);prop(tw<0.38?'tree_o':tw<0.58?'tree_o2':tw<0.72?'tree_b':tw<0.84?'tree_big':tw<0.92?'tree_p':'tree_a',x,y,{s:0});}
    else if(r<p+0.024)prop('bush',x,y,{s:0});
  }
  for(let y=8;y<H-8;y+=6)for(let x=8;x<W-8;x+=6){
    if(ter[idx(x,y)]!==T.sidewalk||blk[idx(x,y)])continue;
    if(hsh(x,y,909)<0.5)prop(hsh(x,y,910)<0.5?'lamp':'lamp_b',x,y,{s:1});
  }
  for(let y=8;y<H-8;y++)for(let x=8;x<W-8;x++){
    if(ter[idx(x,y)]!==T.sidewalk||blk[idx(x,y)])continue;
    const r=hsh(x,y,812);
    if(r<0.04)prop(r<0.013?'tree_o':r<0.023?'tree_b':r<0.033?'tree_o2':'tree_chestnut',x,y,{s:0});
  }
/* ================= 22. ТРОТУАРИ ДРУГИЙ ПРОХІД ================= */
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    const i=idx(x,y);
    if(ter[i]!==T.grass&&ter[i]!==T.field)continue;
    if(blk[i])continue;
    let near=false;
    for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(inb(x+ddx,y+ddy)&&ter[idx(x+ddx,y+ddy)]===T.road)near=true;}
    if(near&&hsh(x,y,78)<0.88)ter[i]=T.sidewalk;
  }
/* ================= 23. ЧИСТІ ЗОНИ КЛЮЧОВИХ ТОЧОК ================= */
  function clearArea(cx,cy,r){
    for(let yy=M.max(1,M.floor(cy-r));yy<=M.min(H-2,M.ceil(cy+r));yy++)
    for(let xx=M.max(1,M.floor(cx-r));xx<=M.min(W-2,M.ceil(cx+r));xx++){
      const i=idx(xx,yy);
      if(ter[i]===T.water)continue;
      if(blk[i]===4)continue;
      if(blk[i])blk[i]=0;
    }
  }
  for(const s of safes)clearArea(s.x+0.5,s.y+0.5,2.2);
  for(const st of stations)clearArea(st.x+0.5,st.y+0.5,2.4);
  for(const gs of GASST)clearArea(gs.x,gs.y+3.8,2.4);
  for(const n of npcs)clearArea(n.x,n.y,1.6);
  for(const t of towers)clearArea(t.x,t.y,1.6);
  for(const c of cars)clearArea(c.x,c.y,0.55);
  for(const p of passages){clearArea(p.a[0]+0.5,p.a[1]+0.5,1.6);clearArea(p.b[0]+0.5,p.b[1]+0.5,1.6);}
  for(const l of lms){
    clearArea(l.x+l.wT/2,l.y-1,2.2);
    clearArea(l.x-1,l.y+l.dT/2,2.2);
    clearArea(l.x+l.wT+0.5,l.y+l.dT/2,2.2);
    clearArea(l.x+l.wT/2,l.y+l.dT+1,2.2);
  }
  clearArea(BASE.x,BASE.y+2,3.2);
  /* база: відновити корпус */
  for(let yy=940;yy<=942;yy++)for(let xx=1009;xx<=1012;xx++){const ii=idx(xx,yy);if(inb(xx,yy)){blk[ii]=1;ter[ii]=T.concrete;}}
/* ================= 24. АУДИТ ПРОХІДНОСТІ ================= */
  (function(){
    const spawnX=BASE.x+2,spawnY=BASE.y+7;
    const seen=new Uint8Array(W*H);
    const q=[[spawnX|0,spawnY|0]];
    seen[idx(spawnX|0,spawnY|0)]=1;
    let reach=0;
    while(q.length){
      const[cx,cy]=q.pop();
      reach++;
      for(const[ddx,ddy]of[[1,0],[-1,0],[0,1],[0,-1]]){
        const nx=cx+ddx,ny=cy+ddy;
        if(!inb(nx,ny))continue;
        const ii=idx(nx,ny);
        if(seen[ii])continue;
        if(blk[ii]||ter[ii]===T.water)continue;
        seen[ii]=1;q.push([nx,ny]);
      }
    }
    const POIS=[];
    for(const st of stations)POIS.push([st.x,st.y]);
    for(const s of safes)POIS.push([s.x,s.y]);
    for(const n of npcs)POIS.push([n.x|0,n.y|0]);
    for(const g of GASST)POIS.push([g.x|0,(g.y|0)+3]);
    for(const l of lms)POIS.push([l.x+(l.wT>>1),l.y+l.dT]);
    POIS.push([BASE.x|0,(BASE.y|0)+2]);
    let carved=0;
    for(const[px,py]of POIS){
      if(!inb(px,py))continue;
      let ok=false;
      outer1:
      for(let rr=0;rr<=3&&!ok;rr++)for(let dy=-rr;dy<=rr;dy++)for(let dx=-rr;dx<=rr;dx++){
        const nx=px+dx,ny=py+dy;
        if(inb(nx,ny)&&seen[idx(nx,ny)]){ok=true;break outer1;}
      }
      if(ok)continue;
      let best=null,bd=1e9;
      for(let yy=M.max(2,py-80);yy<M.min(H-2,py+80);yy+=2)for(let xx=M.max(2,px-90);xx<M.min(W-2,px+90);xx+=2){
        if(seen[idx(xx,yy)]){const d=(xx-px)*(xx-px)+(yy-py)*(yy-py);if(d<bd){bd=d;best=[xx,yy];}}
      }
      if(!best)continue;
      let cx=px,cy=py;
      while(cx!==best[0]){
        cx+=cx<best[0]?1:-1;
        for(let dy=0;dy<=1;dy++){
          const ii=idx(cx,cy+dy);
          if(inb(cx,cy+dy)&&blk[ii]===1){blk[ii]=0;if(ter[ii]===T.concrete)ter[ii]=T.pave;}
        }
      }
      while(cy!==best[1]){
        cy+=cy<best[1]?1:-1;
        for(let dx=0;dx<=1;dx++){
          const ii=idx(cx+dx,cy);
          if(inb(cx+dx,cy)&&blk[ii]===1){blk[ii]=0;if(ter[ii]===T.concrete)ter[ii]=T.pave;}
        }
      }
      carved++;
      const q2=[[best[0],best[1]]];
      while(q2.length){
        const[a,b]=q2.pop();
        if(!inb(a,b))continue;
        const ii=idx(a,b);
        if(seen[ii]||blk[ii]||ter[ii]===T.water)continue;
        seen[ii]=1;q2.push([a+1,b],[a-1,b],[a,b+1],[a,b-1]);
      }
    }
    IB.AUDIT={reach,carved};
  })();
/* ================= 24.5 ДОБИВКА ДО 8500 БУДІВЕЛЬ ================= */
  (function(){
    for(const st of IB.MSTATIONS)keep(st.x-3,st.y-3,st.x+3,st.y+3);
    keep(1004,939,1020,953);   /* база ВВ13 */
    keep(1574,1729,1602,1751);   /* ТЕЦ footprint з підходом */
    const FILL=['khrus','khrus2','khrus3','garage','dacha1','dacha2','vill1','vill2','cottage2_b','villa_r','shop1','attic','magazin'];
    const CITY_Z={1:1,3:1,4:1,5:1,7:1,11:1,12:1,13:1,14:1,15:1,17:1,18:1,19:1,21:1,22:1,23:1,24:1,25:1,26:1,27:1,28:1,29:1,30:1,31:1,32:1,37:1,41:1,43:1,46:1,47:1,48:1};
    for(let p=0;p<6&&blds.length<8500;p++){
      const jx=(p%2), jy=((p>>1)%2);
      for(let by=8+jy;by<H-8&&blds.length<8500;by+=2){
        for(let bx=8+jx;bx<W-8&&blds.length<8500;bx+=2){
          const z=zone[idx(bx+2,by+2)];
          if(!CITY_Z[z])continue;
          const t=ter[idx(bx,by)];
          if(t!==T.grass&&t!==T.sidewalk&&t!==T.field)continue;
          const cat=FILL[(hsh(bx+p*17,by+p*31,3311)*FILL.length)|0];
          placeB(bx,by,cat,z);
        }
      }
    }
    IB.FILL_N=blds.length;
  })();
/* ================= 25. МІНІКАРТА ================= */
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.grass]:'#1c3a1e',[T.park]:'#225028',[T.field]:'#3e4422',[T.sidewalk]:'#3a3f4a',[T.pave]:'#40444e',[T.cobble]:'#3a3830',
    [T.concrete]:'#2e3138',[T.plaza]:'#4e2a20',[T.rubble]:'#2e3138',[T.dirt]:'#3a3228',[T.sand]:'#565638',[T.rail]:'#40404a',[T.water]:'#1c3860',[T.road]:'#4c4c55',[T.rock]:'#43474f'};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){g.fillStyle=MC[ter[idx(x,y)]]||'#1c3a1e';g.fillRect(x,y,1,1);}
  for(const b of blds){g.fillStyle='#5a606c';g.fillRect(b.x,b.y,b.wT,b.dT);}
  for(const l of lms){g.fillStyle='#f0d050';g.fillRect(l.x,l.y,l.wT,l.dT);}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(elev[idx(x,y)]>=2){g.fillStyle='#ffffff10';g.fillRect(x,y,1,1);}}
/* ================= 26. СВІТ ================= */
  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds,lms,props,cars,stations,passages,safes,npcs,towers,mm,base:BASE,gas:GASST,
    bridges:[[572,'ПІВНІЧНИЙ МІСТ',1382],[692,'ПОДІЛЬСЬКО-ВОСКРЕСЕНСЬКИЙ МІСТ',1404],[1074,'МІСТ ПАТОНА',1404],[1238,'ПІВДЕННИЙ МІСТ',1468],[679,'ДЕСНЯНСЬКИЙ МІСТ',1744],[815,'ТРУХАНІВ МІСТ',1242],[1105,'МЕТРОМІСТ М1',1387],[113,'ВИШГОРОДСЬКА ГРЕБЛЯ',1387],[1244,'МІСТ • ГОЛОСІЇВСЬКЕ ОЗЕРО',1165],[1197,'МІСТ • НАТАЛКІВСЬКЕ',1017],[478,'МІСТ • СОНЯЧНЕ ОЗЕРО',1617],[132,'ПІРНІВСЬКА ДАМБА',1367],[1084,'МІСТ • ВИРЛИЦЯ',1815]],
    ridx:idx,inb,clearArea,shoreX,
    lake:{x:1497,y:839,n:'ОЗЕРО ТЕЛЬБІН'},
    mtn:{x:1440,y:1150,n:'ПАГОРБ МОНУМЕНТА'},
    villages:[
      {x:1297,y:199,n:'МІСТО ВИШГОРОД'},
      {x:148,y:399,n:'МІСТО БУЧА'},
      {x:190,y:632,n:'МІСТО ІРПІНЬ'},
      {x:216,y:333,n:'МІСТО ГОСТОМЕЛЬ'},
      {x:116,y:286,n:'СЕЛО ВОРЗЕЛЬ'},
      {x:146,y:343,n:'СЕЛО МИХАЙЛІВКА-РУБЕЖІВКА'},
      {x:254,y:399,n:'СЕЛО МОЩУН'},
      {x:2323,y:632,n:'МІСТО БРОВАРИ'},
      {x:2368,y:466,n:'СЕЛО КНЯЖИЧІ'},
      {x:2405,y:865,n:'СЕЛО ТРЕБУХІВ'},
      {x:2413,y:1531,n:'МІСТО БОРИСПІЛЬ'},
      {x:2457,y:1465,n:'СЕЛО ПРОЛІСКИ'},
      {x:2427,y:1551,n:'СЕЛО ЩАСЛИВЕ'},
      {x:535,y:1325,n:'МІСТО ВИШНЕВЕ'},
      {x:680,y:1398,n:'СЕЛО КРЮКІВЩИНА'},
      {x:765,y:1232,n:'СЕЛО ПЕТРОПАВЛІВСЬКА БОРЩАГІВКА'},
      {x:616,y:1165,n:'СЕЛО СОФІЇВСЬКА БОРЩАГІВКА'},
      {x:850,y:1665,n:'СЕЛО ЧАБАНИ'},
      {x:786,y:1765,n:'СЕЛО ГАТНЕ'},
      {x:893,y:1698,n:'СЕЛО ХОТІВ'},
      {x:978,y:1731,n:'СЕЛО НОВОСІЛКИ'},
      {x:935,y:1798,n:'СЕЛО КРУГЛИК'},
      {x:1915,y:1109,n:'ЧЕРВОНИЙ ХУТІР'},
      {x:1808,y:832,n:'ЛІСОВИЙ МАСИВ'},
      {x:1574,y:1831,n:'СМТ ТРИПІЛЛЯ • ТЕЦ'},
      {x:1353,y:166,n:'ПІРНІВ'},
      {x:1471,y:223,n:'НОВІ ПЕТРІВЦІ'},
      {x:1531,y:366,n:'ДЕНЬБИНСЬКІ ЛУГИ'},
    ],
    freeSpot:(x,y,maxR=6)=>{
      x|=0;y|=0;
      if(!inb(x,y))return {x:M.max(3,M.min(W-4,x)),y:M.max(3,M.min(H-4,y))};
      if(!blk[idx(x,y)]&&ter[idx(x,y)]!==T.water)return {x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        let best=null,bd=1e9;
        for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){
          if(!inb(xx,yy)||blk[idx(xx,yy)]||ter[idx(xx,yy)]===T.water)continue;
          const d=(xx-x)*(xx-x)+(yy-y)*(yy-y);
          if(d<bd){bd=d;best={x:xx+0.5,y:yy+0.5};}
        }
        if(best)return best;
      }
      return null;
    },
    zoneAt:(x,y)=>inb(x|0,y|0)?zone[idx(x|0,y|0)]:0,
    zoneName:z=>IB.ZONES[z]?IB.ZONES[z].n:'—',
    danger:z=>IB.ZONES[z]?IB.ZONES[z].d:0,
    elevAt:(x,y)=>inb(x|0,y|0)?elev[idx(x|0,y|0)]:0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
  };
  IB.WORLD=world;
  return world;
};

/* ================================================================
   МЕТРО — 52 СТАНЦІЇ ЗА РЕАЛЬНОЮ СХЕМОЮ КИЇВСЬКОГО МЕТРОПОЛІТЕНУ.
   Координати входів = фінальні тайли поверхні (projected з реальних
   широти/довготи). Лінії — в порядку станцій маршруту. Пересадки:
     Театральна ↔ Золоті ворота; Хрещатик ↔ Майдан Незалежності;
     Пл. Українських Героїв ↔ Палац спорту.
   ================================================================ */
IB.MSTATIONS=[
  {x:530,y:840,n:'АКАДЕММІСТЕЧКО',line:1},
  {x:598,y:857,n:'ЖИТОМИРСЬКА',line:1},
  {x:677,y:869,n:'СВЯТОШИН',line:1},
  {x:759,y:881,n:'НИВКИ',line:1},
  {x:851,y:894,n:'БЕРЕСТЕЙСЬКА',line:1},
  {x:921,y:927,n:'ШУЛЯВСЬКА',line:1},
  {x:997,y:922,n:'ПОЛІТЕХНІЧНИЙ ІНСТИТУТ',line:1},
  {x:1103,y:946,n:'ВОКАЗАЛЬНА',line:1},
  {x:1176,y:1003,n:'УНІВЕРСИТЕТ',line:1},
  {x:1230,y:1005,n:'ТЕАТРАЛЬНА',line:1},
  {x:1246,y:987,n:'ХРЕЩАТИК',line:1},
  {x:1309,y:1003,n:'АРСЕНАЛЬНА',line:1},
  {x:1346,y:1032,n:'ДНІПРО',line:1},
  {x:1462,y:1174,n:'ГІДРОПАРК',line:1},
  {x:1551,y:1122,n:'ЛІВОБЕРЕЖНА',line:1},
  {x:1659,y:1072,n:'ДАРНИЦЯ',line:1},
  {x:1742,y:1047,n:'ЧЕРНІГІВСЬКА',line:1},
  {x:1766,y:934,n:'ЛІСОВА',line:1},
  {x:1152,y:518,n:'ГЕРОЇВ ДНІПРА',line:2},
  {x:1146,y:590,n:'МІНСЬКА',line:2},
  {x:1145,y:637,n:'ОБОЛОНЬ',line:2},
  {x:1133,y:698,n:'ПОЧАЙНА',line:2},
  {x:1163,y:815,n:'ТАРАСА ШЕВЧЕНКА',line:2},
  {x:1212,y:847,n:'КОНТРАКТОВА ПЛОЩА',line:2},
  {x:1225,y:890,n:'ПОШТОВА ПЛОЩА',line:2},
  {x:1247,y:986,n:'МАЙДАН НЕЗАЛЕЖНОСТІ',line:2},
  {x:1241,y:1032,n:'ПЛОЩА УКРАЇНСЬКИХ ГЕРОЇВ',line:2},
  {x:1158,y:1047,n:'ОЛІМПІЙСЬКА',line:2},
  {x:1178,y:1132,n:'ПАЛАЦ «УКРАЇНА»',line:2},
  {x:1183,y:1202,n:'ЛИБІДСЬКА',line:2},
  {x:1150,y:1274,n:'ДЕМІЇВСЬКА',line:2},
  {x:1101,y:1290,n:'ГОЛОСІЇВСЬКА',line:2},
  {x:1069,y:1338,n:'ВАСИЛЬКІВСЬКА',line:2},
  {x:1040,y:1342,n:'ВИСТАВКОВИЙ ЦЕНТР',line:2},
  {x:1048,y:1390,n:'ІПОДРОМ',line:2},
  {x:1099,y:1451,n:'ТЕРЕМКИ',line:2},
  {x:856,y:713,n:'СИРЕЦЬ',line:3},
  {x:961,y:784,n:'ДОРОГОЖИЧІ',line:3},
  {x:1045,y:831,n:'ЛУК\'ЯНІВСЬКА',line:3},
  {x:1215,y:995,n:'ЗОЛОТІ ВОРОТА',line:3},
  {x:1247,y:1035,n:'ПАЛАЦ СПОРТУ',line:3},
  {x:1312,y:1063,n:'КЛОВСЬКА',line:3},
  {x:1379,y:1100,n:'ПЕЧЕРСЬКА',line:3},
  {x:1387,y:1190,n:'ЗВІРИНЕЦЬКА',line:3},
  {x:1429,y:1236,n:'ВИДУБИЧІ',line:3},
  {x:1608,y:1343,n:'СЛАВУТИЧ',line:3},
  {x:1668,y:1380,n:'ОСОКОРКИ',line:3},
  {x:1642,y:1317,n:'ПОЗНЯКИ',line:3},
  {x:1763,y:1244,n:'ХАРКІВСЬКА',line:3},
  {x:1816,y:1175,n:'ВИРЛИЦЯ',line:3},
  {x:1859,y:1128,n:'БОРИСПІЛЬСЬКА',line:3},
  {x:1929,y:1109,n:'ЧЕРВОНИЙ ХУТІР',line:3},
];
/* лінії тунелів (індекси в MSTATIONS = маршрут) */
IB.MLINES=[
  [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],      /* М1 червона */
  [18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35],   /* М2 синя */
  [36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51],  /* М3 зелена */
];
/* пересадні вузли (коридори між залами) */
IB.MTRANSFERS=[['ТЕАТРАЛЬНА','ЗОЛОТІ ВОРОТА'],['ХРЕЩАТИК','МАЙДАН НЕЗАЛЕЖНОСТІ'],['ПЛОЩА УКРАЇНСЬКИХ ГЕРОЇВ','ПАЛАЦ СПОРТУ']];
/* депо: [назва, x, y, назва станції-вузла] */
IB.MDEPOS=[['ДАРНИЦЬКЕ ДЕПО М1',1744,1012,'ДАРНИЦЯ'],['ОБОЛОНСЬКЕ ДЕПО М2',1161,552,'МІНСЬКА'],['ХАРКІВСЬКЕ ДЕПО М3',1897,1092,'ЧЕРВОНИЙ ХУТІР']];
IB.ZONES_M=[{k:'MET',n:'МЕТРО • ТУНЕЛІ',d:2}];
for(const st of IB.MSTATIONS)IB.ZONES_M.push({k:'M'+st.n,n:'МЕТРО • '+st.n,d:1});

IB.BLD_FLOORS=function(b){
  const F={panel9:4,panel9b:4,panel9_dmg:3,admin4:4,admin3:3,factory:2,factory2:2,
    khrus:2,khrus2:2,khrus3:2,khrus_dmg:2,hist2:2,hist2b:2,hist2c:2,hist3:3,hist4:4,shop1:2,shop2:2,
    dacha1:2,dacha2:2,dacha3:2,
    panel_c1:4,panel_c2:4,panel_c3:5,tower_g:5,fnmarket:2,vill1:2,vill2:2,
    retroA:2,retroB:2,retroC:3,retroD:2,retroE:1,towerb1:5,towerb2:6,bhouse1:2,bhouse2:2,
    wood1:1,wood2:1,cottage_b:2,panel_b1:4,panel_b2:4,panel_v1:4,
    moderna:6,buscenter:5,stalin:4,attic:3,clinic:2,
    obol_tower:6,podil_merch:2,old_manor:3,khres_grand:6,pech_villa:3,
    left_panel:5,ind_hangar:2,kpi_block:4,solom_stal:4,holos_tower:7,troj_panel:5,market:1,school:3,kdg:2,tower16:7,glass:6,zhek:2,mall:3,
    panel14:7,depo_m:2,hangar:2,gym:2,rinok:2};
  return F[b.cat]||2;
};
IB.MROOMS=[];

IB.buildMetro=function(){
  const W=2500,H=2040;
  const T=IB.TER;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const hsh=IB.hsh, ri=IB.ri, M=IB.M;
  ter.fill(T.rock);
  vrn.fill(0);
  blk.fill(1);
  const props=[];let propId=0;
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  function carve(x,y,tt){
    if(!inb(x,y))return;
    const i=idx(x,y);
    ter[i]=tt;blk[i]=0;vrn[i]=0;elev[i]=0;
  }
  function segH(x0,x1,y){
    const st=x0<=x1?1:-1;const pts=[];
    for(let x=x0;x!==x1+st;x+=st){
      carve(x,y-1,T.tunnel);carve(x,y,T.track);carve(x,y+1,T.tunnel);
      pts.push([x,y]);
    }
    return pts;
  }
  function segV(y0,y1,x){
    const st=y0<=y1?1:-1;const pts=[];
    for(let y=y0;y!==y1+st;y+=st){
      carve(x-1,y,T.tunnel);carve(x,y,T.track);carve(x+1,y,T.tunnel);
      pts.push([x,y]);
    }
    return pts;
  }
  const lampPts=[];
  /* маршрут L-подібний з меандром */
  function tunnel(a,b,seed){
    const mx=M.round((a[0]+b[0])/2+hsh(seed,1,10)*14-7);
    const my=M.round((a[1]+b[1])/2+hsh(seed,2,11)*14-7);
    const p1=segH(a[0],mx,a[1]);lampPts.push(...p1.filter((_,i)=>i%5===2));
    const p2=segV(a[1],my,mx);lampPts.push(...p2.filter((_,i)=>i%5===2));
    const p3=segH(mx,b[0],my);lampPts.push(...p3.filter((_,i)=>i%5===2));
    const p4=segV(my,b[1],b[0]);lampPts.push(...p4.filter((_,i)=>i%5===2));
  }
  /* ---- 52 ЗАЛИ СТАНЦІЙ ---- */
  const stations=[];
  for(let si=0;si<IB.MSTATIONS.length;si++){
    const s=IB.MSTATIONS[si],x=s.x,y=s.y;
    for(let yy=y-2;yy<=y+2;yy++)for(let xx=x-4;xx<=x+4;xx++)carve(xx,yy,T.plat);
    for(let xx=x-7;xx<=x+7;xx++)carve(xx,y+3,T.track);
    carve(x,y-2,T.plat);
    prop('stairs',x,y-2,{s:0,meta:'up'});
    blk[idx(x,y-2)]=0;
    prop('metro_m2',x-2,y,{s:0});
    prop('bench',x+3,y-1,{s:1});
    if(hsh(x,y,101)<0.8)prop('shelf',x+3,y+1,{s:1,loot:'metro'});
    if(hsh(x,y,102)<0.6)prop('shelf',x-3,y+1,{s:1,loot:'metro'});
    if(hsh(x,y,103)<0.5)prop('barrels',x-4,y+2,{s:1,loot:'barrels'});
    lampPts.push([x,y]);
    if(hsh(x,y,134)<0.72)prop('arcade_vend',x-3,y-1,{s:1});
    if(hsh(x,y,135)<0.55)prop('arcade1',x+2,y-2,{s:1});
    if(hsh(x,y,136)<0.4)prop('arcade_pin',x-1,y+1,{s:1});
    if(hsh(x,y,137)<0.3)prop('arcade_dance',x+4,y-2,{s:1});
    if(hsh(x,y,138)<0.35)prop('arcade_claw',x-4,y-1,{s:1});
    if(hsh(x,y,139)<0.4)prop('arcade_cash',x+3,y-2,{s:1});
    const wn=1+((hsh(x,y,131)*3)|0);
    for(let wi=0;wi<wn;wi++){
      const wx2=x+1+wi*5;
      if(wx2+2<W-4&&inb(wx2,y+3)){
        const kind=wi===0?'wagon_a':((hsh(x,wi,132)<0.5?'wagon_b':'wagon_c'));
        prop(kind,wx2,y+3,{s:1});
      }
    }
    stations.push({x,y,n:s.n});
  }
  /* ---- ТУНЕЛІ ТРЬОХ ЛІНІЙ ---- */
  for(let li=0;li<IB.MLINES.length;li++){
    const line=IB.MLINES[li];
    for(let k=0;k<line.length-1;k++){
      const a=IB.MSTATIONS[line[k]],b=IB.MSTATIONS[line[k+1]];
      tunnel([a.x,a.y+3],[b.x,b.y+3],li*17+k*7+3);
    }
  }
  /* ---- ПЕРЕСАДНІ КОРИДОРІ ---- */
  for(let ti=0;ti<IB.MTRANSFERS.length;ti++){
    const[a,b]=IB.MTRANSFERS[ti];
    const sa=stations.find(s=>s.n===a),sb=stations.find(s=>s.n===b);
    if(!sa||!sb)continue;
    const corridor=(x0,y0,x1,y1)=>{
      let cx=x0,cy=y0;
      while(cx!==x1){cx+=cx<x1?1:-1;carve(cx,cy,T.plat);lampPts.push([cx,cy]);}
      while(cy!==y1){cy+=cy<y1?1:-1;carve(cx,cy,T.plat);lampPts.push([cx,cy]);}
    };
    corridor(sa.x+4,sa.y,sb.x-4,sb.y);
    prop('metro_m2',M.round((sa.x+sb.x)/2),sa.y,{s:0});
  }
  /* ---- ДЕПО ---- */
  for(const[name,dx,dy,near]of IB.MDEPOS){
    const st=stations.find(s=>s.n===near);
    if(!st)continue;
    tunnel([st.x,st.y+3],[dx,dy],77);
    for(let yy=dy-3;yy<=dy+3;yy++)for(let xx=dx-6;xx<=dx+6;xx++)carve(xx,yy,T.plat);
    for(let xx=dx-9;xx<=dx+9;xx++)carve(xx,dy+4,T.track);
    prop(kind_wagon(dx,dy),dx-2,dy+4,{s:1});
    prop(kind_wagon(dx,dy),dx+1,dy+4,{s:1});
    prop('fdoor',dx+4,dy-2,{s:1});
    prop('fbox',dx+5,dy,{s:1,loot:'parts'});
    prop('lamp_m',dx,dy,{s:0});
    lampPts.push([dx,dy]);
    IB.MROOMS.push({x:dx,y:dy,srv:false,n:name,ty:'depot',letter:'D'});
  }
  function kind_wagon(x,y){return hsh(x,y,141)<0.5?'wagon_a':'wagon_b';}
  /* ---- ЛАБІРИНТНІ ВІДГАЛУДКИ ---- */
  for(let bi=0;bi<40;bi++){
    const base=lampPts[(hsh(bi,4,77)*lampPts.length)|0];
    if(!base)continue;
    let cx=base[0],cy=base[1];
    const len=4+((hsh(bi,5,78)*5)|0);
    for(let st=0;st<len;st++){
      const dir=(hsh(bi,st,79)*4)|0;
      if(dir===0){const p=segH(cx,cx+3,cy);cx+=3;lampPts.push(p[2]);}
      else if(dir===1){const p=segH(cx,cx-3,cy);cx-=3;lampPts.push(p[2]);}
      else if(dir===2){const p=segV(cy,cy+3,cx);cy+=3;lampPts.push(p[2]);}
      else {const p=segV(cy,cy-3,cx);cy-=3;lampPts.push(p[2]);}
    }
    if(bi%3===2){
      const rt=hsh(bi,9,133);
      const srv=rt<0.28,wrk=rt>=0.28&&rt<0.5,boil=rt>=0.5&&rt<0.66,pump=rt>=0.66&&rt<0.82;
      for(let yy=cy-2;yy<=cy+2;yy++)for(let xx=cx-3;xx<=cx+3;xx++)carve(xx,yy,T.plat);
      if(srv){
        prop('rack',cx-2,cy-1,{s:1});prop('rack',cx-1,cy-1,{s:1});prop('rack',cx,cy-1,{s:1});
        prop('shelf',cx+2,cy,{s:1,loot:'metro'});
        prop('corpse',cx-2,cy+1,{s:0});
      } else if(wrk){
        prop('bench_w',cx,cy-1,{s:1,meta:'craft'});
        prop('barrels',cx-2,cy+1,{s:1,loot:'barrels'});
        prop('shelf',cx+2,cy,{s:1,loot:'metro'});
      } else if(boil){
        prop('fboiler',cx-2,cy-1,{s:1});prop('fboiler',cx,cy-1,{s:1});
        prop('fpipe_valve',cx+2,cy-1,{s:1});prop('fpipe_bend',cx-2,cy+1,{s:1});
        prop('barrels',cx+2,cy+1,{s:1,loot:'barrels'});
        prop('shelf',cx,cy+1,{s:1,loot:'metro'});
      } else if(pump){
        prop('fpiston',cx-2,cy-1,{s:1});prop('fpiston',cx-1,cy-1,{s:1});
        prop('fpipe_glass',cx+1,cy,{s:1});prop('fpipe_valve',cx-2,cy+1,{s:1});
        prop('fbox',cx+2,cy+1,{s:1});
      } else {
        prop('fmachine',cx-2,cy-1,{s:1});prop('fmachine2',cx,cy-1,{s:1});
        prop('fconveyor',cx+1,cy+1,{s:1});prop('frobot',cx-2,cy+1,{s:1});
        prop('fbox',cx+2,cy,{s:1});prop('fscreen',cx,cy+1,{s:1});
      }
      prop('lamp_m',cx,cy,{s:0});
      lampPts.push([cx,cy]);
      const rn=srv?'СЕРВЕРНА':wrk?'МАЙСТЕРНЯ':boil?'КОТЕЛЬНЯ':pump?'НАСОСНА':'ЦЕХ';
      const ri2=srv?'C':wrk?'V':boil?'K':pump?'N':'Z';
      IB.MROOMS.push({x:cx,y:cy,srv,n:rn,ty:srv?'srv':wrk?'wrk':boil?'boil':pump?'pump':'hall',letter:ri2});
    } else {
      for(let yy=cy-1;yy<=cy+1;yy++)for(let xx=cx-1;xx<=cx+1;xx++)carve(xx,yy,T.tunnel);
      prop('shelf',cx,cy,{s:1,loot:'metro'});
      if(hsh(cx,cy,80)<0.5)prop('barrels',cx+1,cy+1,{s:1,loot:'barrels'});
      if(hsh(cx,cy,81)<0.35)prop('corpse',cx-1,cy,{s:0});
      if(hsh(cx,cy,82)<0.3)prop('fbox',cx+1,cy-1,{s:1});
      if(hsh(cx,cy,83)<0.25)prop('barric_win',cx-1,cy-1,{s:1});
    }
  }
  /* ---- ЗАПОВНЕННЯ ТУНЕЛІВ ---- */
  for(const[px,py]of lampPts){
    const r=hsh(px,py,741);
    if(!inb(px,py)||blk[idx(px,py)])continue;
    if(r<0.05)prop('barric_win',px,py,{s:1});
    else if(r<0.09)prop('barric_door',px,py,{s:1});
    else if(r<0.13)prop('fpipe_h',px,py,{s:0});
    else if(r<0.16)prop('fpipe_bend',px,py,{s:0});
    else if(r<0.19)prop('wreck2',px,py,{s:1});
    else if(r<0.22)prop('sandbag',px,py,{s:1});
    else if(r<0.25)prop('fdoor',px,py,{s:1});
    else if(r<0.28)prop('bpipe',px,py,{s:0});
    else if(r<0.30)prop('fbox',px,py,{s:1});
  }
  for(let i=0;i<lampPts.length;i+=6){
    const[px,py]=lampPts[i];
    if(!inb(px,py)||blk[idx(px,py)])continue;
    if(hsh(px,py,743)<0.5)prop(hsh(px,py,744)<0.5?'fpipe_h':'fpipe_glass',px,py-1,{s:0});
  }
  for(const[px,py]of lampPts){
    if(!inb(px,py)||blk[idx(px,py)])continue;
    if(hsh(px,py,90)<0.62)prop('lamp_m',px,py,{s:0});
  }
  for(let i=0;i<40;i++){
    const p=lampPts[(hsh(i,9,88)*lampPts.length)|0];
    if(!p)continue;
    if(inb(p[0],p[1])&&!blk[idx(p[0],p[1])])prop(hsh(i,7,89)<0.3?'fbox':'crate',p[0],p[1],{s:1,loot:'crate'});
  }
  for(const p of props){if(p.s&&inb(p.x|0,p.y|0)){if(blk[idx(p.x|0,p.y|0)]===0)blk[idx(p.x|0,p.y|0)]=1;}}
  function zoneAt(x,y){
    for(let si=0;si<stations.length;si++){
      const s=stations[si];
      if(IB.dist(x,y,s.x,s.y)<6)return si+1;
    }
    return 0;
  }
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++)zone[idx(xx,yy)]=zoneAt(xx,yy);
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){if(xx<2||yy<2||xx>=W-2||yy>=H-2)blk[idx(xx,yy)]=4;}
  function clearArea(cx,cy,r){
    for(let yy=M.max(1,M.floor(cy-r));yy<=M.min(H-2,M.ceil(cy+r));yy++)
    for(let xx=M.max(1,M.floor(cx-r));xx<=M.min(W-2,M.ceil(cx+r));xx++){
      const i=idx(xx,yy);
      if(blk[i]===4)continue;
      if(blk[i])blk[i]=0;
    }
  }
  for(const st of stations)clearArea(st.x+0.5,st.y+0.5,3.4);
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.rock]:'#101218',[T.tunnel]:'#33363e',[T.track]:'#26282e',[T.plat]:'#3e4a58'};
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){g.fillStyle=MC[ter[idx(xx,yy)]]||'#101218';g.fillRect(xx,yy,1,1);}
  for(const st of stations){g.fillStyle='#cc4438';g.fillRect(st.x-1,st.y-1,3,3);}
  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds:[],lms:[],props,cars:[],stations,passages:[],safes:[],npcs:[],towers:[],mm,
    base:null,bridges:[],ridx:idx,inb,clearArea,
    metro:true,
    freeSpot:(x,y,maxR=6)=>{
      x|=0;y|=0;
      if(!inb(x,y))return {x:M.max(3,M.min(W-4,x)),y:M.max(3,M.min(H-4,y))};
      if(!blk[idx(x,y)])return {x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        let best=null,bd=1e9;
        for(let yy2=y-r;yy2<=y+r;yy2++)for(let xx2=x-r;xx2<=x+r;xx2++){
          if(!inb(xx2,yy2)||blk[idx(xx2,yy2)])continue;
          const d=(xx2-x)*(xx2-x)+(yy2-y)*(yy2-y);
          if(d<bd){bd=d;best={x:xx2+0.5,y:yy2+0.5};}
        }
        if(best)return best;
      }
      return null;
    },
    zoneAt:(x,y)=>inb(x|0,y|0)?zone[idx(x|0,y|0)]:0,
    zoneName:z=>IB.ZONES_M[z]?IB.ZONES_M[z].n:'МЕТРО',
    danger:z=>IB.ZONES_M[z]?IB.ZONES_M[z].d:2,
    elevAt:(x,y)=>0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
  };
  IB.MWORLD=world;
  return world;
};
/* ================= БАТЧ 13: ІНТЕР'ЄРИ БУДИНКІВ =================
   Кожна будівля має 2-4 поверхи (IB.BLD_FLOORS). Інтер'єр генерується при вході,
   сідується від id будівлі + поверху (детерміновано). Зомбі всередині: зачистив
   поверх/будівлю → будівля «ЗВІЛЬНЕНА» (позначка на карті, можна сховатись/відпочити).
   Через 30-40 хв реального часу зомбі захоплюють будівлю назад (динаміка). */
IB.INTERIORS={};          /* кеш: bldIdx_floor -> world */
IB.bldState=function(bi){  /* стан будівлі: {cleared: 0/1, t: коли зачищено, floor: останній} */
  const G=IB.G;
  G.blds=G.blds||{};
  return G.blds[bi]||(G.blds[bi]={cleared:0,t:0});
};

IB.buildInterior=function(bi,floor){
  const key=bi+'_'+floor;
  if(IB.INTERIORS[key])return IB.INTERIORS[key];
  const b=IB.CWORLD.blds[bi];
  const T=IB.TER;
  /* ---- БАТЧ 15: ІНТЕР'ЄРИ V2 — БІЛЬШІ ПЛАНИ, ОКРЕМІ КІМНАТИ (спальні з двома ліжками,
     кухні, ванні, вітальні, довгі коридори у довгих будинках, аркадні кімнати, цехи з трубами) ---- */
  const W=(b.wT*4+7)|0, H=(b.dT*4+7)|0;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const hsh=IB.hsh, ri=IB.ri, seed=bi*13+floor*7;
  /* тип інтер'єру за категорією будівлі */
  const res=b.zone===0||b.zone===1||b.zone===8||b.zone===14||b.zone===15||b.zone===23||b.zone===26||b.zone===40||(b.zone>=28&&b.zone<=37)||b.cat==='dacha1'||b.cat==='dacha2'||b.cat==='dacha3'||b.cat==='khrus'||b.cat==='khrus2'||b.cat==='panel9'||b.cat==='panel9b'||b.cat==='panel_c1'||b.cat==='panel_c2'||b.cat==='panel_c3'||b.cat==='tower_g'||b.cat==='towerb1'||b.cat==='towerb2'||b.cat==='bhouse1'||b.cat==='bhouse2'||b.cat==='cottage_b'||b.cat==='panel_b1'||b.cat==='panel_b2'||b.cat==='panel_v1'||b.cat==='obol_tower'||b.cat==='left_panel'||b.cat==='troj_panel'||b.cat==='holos_tower'||b.cat==='solom_stal'||b.cat==='kpi_block'||b.cat==='pech_villa'||b.cat==='old_manor'||b.cat==='podil_merch';
  const vill=b.cat==='vill1'||b.cat==='vill2'||b.cat==='retroA'||b.cat==='retroB'||b.cat==='retroD'||b.cat==='retroE'||b.cat==='wood1'||b.cat==='wood2';
  const ind=b.cat==='factory'||b.cat==='factory2';
  const off=b.zone===3||b.zone===4||b.cat==='admin3'||b.cat==='admin4'||b.cat==='hist3';
  const shop=b.cat==='shop1'||b.cat==='shop2'||b.cat==='fnmarket';
  const wallT=res||vill?'intwall':(off?'intwall2':'intwall3');
  const floorT=(res||vill)?T.floorw:(off?T.floorc:(ind?T.floorc:T.floort));
  for(let i=0;i<W*H;i++){ter[i]=floorT;blk[i]=1;}
  const x0=1,y0=1,x1=W-2,y1=H-2;
  for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){blk[idx(xx,yy)]=0;}
  const props=[];let propId=0;
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  /* каркас стін по периметру */
  for(let xx=x0;xx<=x1;xx++){prop(wallT,xx,y0,{s:1});prop(wallT,xx,y1,{s:1});}
  for(let yy=y0+1;yy<y1;yy++){prop(wallT,x0,yy,{s:1});prop(wallT,x1,yy,{s:1});}
  /* ВИХІД: двері в центрі південної стіни + ПРИХОЖА (батч 15: розширений вхід) */
  const dx=((x0+x1)/2)|0;
  for(let xx=dx-1;xx<=dx+1;xx++){
    for(let pi=props.length-1;pi>=0;pi--){
      const q=props[pi];
      if(q.t===wallT&&q.x===xx+0.5&&q.y===y1+0.5)props.splice(pi,1);
    }
  }
  prop('intdoor',dx,y1,{s:0,meta:'exit'});
  /* сходи: ВНИЗ у південно-західному куті (поверх>0), ВГОРУ у південно-східному */
  if(floor>0){
    for(let yy=y0+1;yy<=y1-1;yy++)for(let xx=x0+1;xx<=x0+2;xx++)blk[idx(xx,yy)]=0;
    prop('stairs',x0+1,y1-1,{s:0,meta:'fdown'});
  }
  if(floor<(b.floors||2)-1){
    for(let yy=y0+1;yy<=y1-1;yy++)for(let xx=x1-2;xx<=x1-1;xx++)blk[idx(xx,yy)]=0;
    prop('stairs',x1-1,y1-1,{s:0,meta:'fup'});
  }
  /* ---- ПЛАНУВАННЯ: quad (4-6 кімнат) / long (коридор + довгі кімнати) / hall (зал) ---- */
  const rooms=[];
  const bigW=W>=19, bigH=H>=17;
  const kindL=hsh(bi,floor,901);
  const forceHall=ind||shop&&hsh(bi,floor,905)<0.5;
  let plan=forceHall?'hall':(bigW&&kindL<0.42)?'long':(bigW&&bigH&&kindL<0.72)?'quad':'quad';
  if(!bigW&&!bigH)plan=kindL<0.5?'quad':'long';
  if(vill)plan=hsh(bi,floor,906)<0.55?'long':'quad';        /* сільські хати — витягнуті */
  const passGaps=[];                                         /* БАТЧ 18: прорізи внутрішніх стін — завжди вільні */
  function wallH(xx,yy0,yy1,gaps){                           /* вертикальна стіна з прорізами */
    for(let yy=yy0;yy<=yy1;yy++){
      if(gaps.some(g=>yy>=g[0]&&yy<=g[1])){passGaps.push([xx,yy]);continue;}
      prop(wallT,xx,yy,{s:1});
    }
  }
  function wallV(yy,xx0,xx1,gaps){                           /* горизонтальна стіна з прорізами */
    for(let xx=xx0;xx<=xx1;xx++){
      if(gaps.some(g=>xx>=g[0]&&xx<=g[1])){passGaps.push([xx,yy]);continue;}
      prop(wallT,xx,yy,{s:1});
    }
  }
  if(plan==='quad'){
    const mx=(W/2)|0, my=(H/2)|0;
    wallV(my,x0+1,x1-1,[[mx-1,mx+1]]);                       /* горизонтальна стіна */
    wallH(mx,y0+1,my-1,[[my-2,my-1]]);                       /* верхня вертикаль */
    wallH(mx,my+1,y1-1,[[my+1,my+2]]);                       /* нижня вертикаль */
    rooms.push({x0:x0+1,y0:y0+1,x1:mx-1,y1:my-1,t:'nw'});
    rooms.push({x0:mx+1,y0:y0+1,x1:x1-1,y1:my-1,t:'ne'});
    rooms.push({x0:x0+1,y0:my+1,x1:mx-1,y1:y1-1,t:'sw'});
    rooms.push({x0:mx+1,y0:my+1,x1:x1-1,y1:y1-1,t:'se'});
  } else if(plan==='long'){
    /* коридор по центру + ДОВГІ кімнати з обох боків (батч 15: «деякі дома довгі») */
    const cy=(H/2)|0;
    const wyA=cy-2, wyB=cy+2;
    const nseg=Math.max(2,Math.min(3,(W/8)|0));
    const cuts=[x0+1,...Array.from({length:nseg-1},(_,s2)=>x0+1+Math.round((x1-x0-2)*(s2+1)/nseg)),x1-1];
    const gapsA=[[dx-1,dx+1],...cuts.slice(1,-1).map(c=>[c-1,c])];
    wallV(wyA,x0+1,x1-1,gapsA);                              /* північна стіна коридору */
    wallV(wyB,x0+1,x1-1,gapsA);                              /* південна стіна коридору */
    for(let s2=1;s2<nseg;s2++){
      const xm=cuts[s2];
      wallH(xm,y0+1,wyA-1,[]);                               /* розділювачі довгих кімнат */
      wallH(xm,wyB+1,y1-1,[]);
    }
    for(let s2=0;s2<nseg;s2++){
      rooms.push({x0:cuts[s2]+1,y0:y0+1,x1:cuts[s2+1]-1,y1:wyA-1,t:'n'+s2});
      rooms.push({x0:cuts[s2]+1,y0:wyB+1,x1:cuts[s2+1]-1,y1:y1-1,t:'s'+s2});
    }
    rooms.push({x0:x0+1,y0:wyA+1,x1:x1-1,y1:wyB-1,t:'cor'}); /* сам коридор */
  } else {
    rooms.push({x0:x0+1,y0:y0+1,x1:x1-1,y1:y1-1,t:'hall'});
  }
  /* ---- НАПОВНЕННЯ КІМНАТ (furniture-kit + factory-kit + mini-arcade) ---- */
  const LOOT={'furn_shelf2':'flat','furn_shelf':'flat','furn_box':'flat','furn_boxo':'flat','furn_fridge':'flat',
    'furn_drawer':'flat','furn_desk':'flat','furn_pc':'flat','rack':'flat','fbox':'flat','furn_wardrobe':'flat',
    'furn_tv':'flat','furn_tv2':'flat','barrels':'barrels'};
  const POOLS={
    res:[['bedroom'],['kids'],['living'],['kitchen'],['bath'],['storage'],['living'],['bedroom'],['kitchen'],['storage']],
    vill:[['bedroom'],['kitchen'],['living'],['pantry'],['storage'],['living'],['bedroom'],['pantry']],
    off:[['office'],['office'],['meeting'],['server'],['reception'],['storage'],['office'],['meeting']],
    ind:[['workshop'],['boiler'],['storage'],['office'],['workshop'],['boiler'],['storage']],
    shop:[['shopfloor'],['storage'],['arcade'],['shopfloor'],['storage'],['arcade']],
  };
  const PKEY=shop?'shop':ind?'ind':vill?'vill':off?'off':res?'res':'shop';
  const ROOMDEF={
    bedroom:[['furn_bed'],['furn_wardrobe'],['furn_rug','nolock'],['furn_lamp2'],['furn_bed2'],['furn_boxo','nolock'],['furn_plant'],['furn_chair2'],['furn_lamp'],['furn_shelf2'],['furn_bear'],['furn_drawer']],
    kids:[['furn_bed'],['furn_bear'],['furn_boxo','nolock'],['furn_rug','nolock'],['furn_lamp2'],['furn_chair'],['furn_table'],['furn_shelf']],
    living:[['furn_sofa'],['furn_tv'],['furn_table'],['furn_chair2'],['furn_shelf2'],['furn_rug','nolock'],['furn_sofa2'],['furn_plant2'],['furn_lamp'],['furn_tv2'],['furn_plant'],['furn_bench']],
    kitchen:[['furn_fridge'],['furn_stove'],['furn_sink'],['furn_table'],['furn_chair2'],['furn_drawer'],['furn_boxo','nolock'],['furn_shelf2'],['furn_washer'],['furn_bench']],
    bath:[['furn_toilet'],['furn_tub'],['furn_sink'],['furn_washer'],['furn_plant']],
    storage:[['furn_shelf2'],['furn_box'],['furn_boxo','nolock'],['furn_shelf2'],['barrels'],['furn_drawer'],['furn_box'],['furn_shelf'],['barrels'],['furn_shelf2'],['furn_boxo','nolock'],['furn_box']],
    pantry:[['furn_shelf2'],['furn_box'],['furn_boxo','nolock'],['furn_shelf'],['furn_drawer'],['furn_box'],['furn_shelf2']],
    office:[['furn_desk'],['furn_chair'],['furn_pc'],['furn_shelf2'],['furn_drawer'],['furn_plant'],['furn_desk'],['furn_chair2'],['furn_pc'],['furn_shelf']],
    meeting:[['furn_table'],['furn_chair2'],['furn_chair2'],['furn_plant'],['furn_shelf'],['furn_chair'],['furn_drawer']],
    server:[['rack'],['rack'],['furn_pc'],['furn_shelf'],['fscreen'],['fpipe_valve'],['rack'],['furn_shelf2'],['fbox']],
    reception:[['furn_desk'],['furn_chair2'],['furn_plant'],['furn_bench'],['furn_shelf2'],['furn_lamp']],
    workshop:[['bench_w'],['fmachine'],['fbox'],['furn_shelf2'],['barrels'],['fconveyor','nolock'],['fmachine2'],['fpipe_valve'],['furn_shelf2'],['fbox'],['barrels']],
    boiler:[['fboiler'],['fpipe_valve'],['fpipe_bend'],['barrels'],['furn_shelf2'],['fpipe_glass','nolock'],['fboiler'],['fpiston'],['barrels'],['furn_shelf']],
    shopfloor:[['furn_shelf2'],['furn_shelf2'],['arcade_cash'],['furn_fridge'],['furn_table'],['arcade_vend'],['furn_boxo','nolock'],['furn_shelf2'],['furn_chair2'],['furn_shelf'],['furn_box'],['arcade_claw']],
    arcade:[['arcade1'],['arcade_pin'],['arcade_dance'],['arcade_vend'],['arcade_air','nolock'],['furn_sofa'],['arcade_wheel'],['fscreen'],['arcade_gam'],['furn_table'],['arcade1'],['furn_lamp']],
    cor:[['furn_bench'],['furn_rug','nolock'],['barrels'],['furn_boxo','nolock'],['furn_lamp'],['furn_plant'],['furn_bench'],['furn_box','nolock'],['barrels']],
    hall:[['furn_table'],['furn_chair2'],['furn_chair2'],['furn_sofa'],['furn_shelf2'],['furn_rug','nolock'],['furn_plant'],['furn_boxo','nolock'],['furn_lamp'],['furn_bench'],['furn_tv'],['furn_shelf']],
  };
  function fillRoom(r,rt){
    const list=ROOMDEF[rt]||ROOMDEF.hall;
    const inside=[],edge=[];
    for(let yy=r.y0;yy<=r.y1;yy++)for(let xx=r.x0;xx<=r.x1;xx++){
      const wallAdj=xx===r.x0||xx===r.x1||yy===r.y0||yy===r.y1||blk[idx(xx-1,yy)]||blk[idx(xx+1,yy)]||blk[idx(xx,yy-1)]||blk[idx(xx,yy+1)];
      (wallAdj?edge:inside).push([xx,yy]);
    }
    const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=(hsh(i*3+1,r.x0*7+r.y0+rt.length,931+i)*(i+1))|0;const t2=a[i];a[i]=a[j];a[j]=t2;}};
    shuf(edge);shuf(inside);
    const tset=edge.concat(inside);   /* спочатку стінові тайли — меблі стоять уздовж стін */
    let ii=0;
    for(const[xx,yy]of tset){
      if(ii>=list.length)break;
      if(blk[idx(xx,yy)])continue;
      let meta=false;
      for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
      if(meta)continue;
      const it=list[ii];ii++;
      const noLock=it[1]==='nolock';
      const o={s:!noLock,loot:LOOT[it[0]]||null};
      if(it[0]==='bench_w')o.meta='craft';
      prop(it[0],xx,yy,o);
    }
    /* гарантоване заповнення: якщо кімната порожня — ящики і бочки */
    if(ii<3){
      for(let yy=r.y0;yy<=r.y1&&ii<4;yy++)for(let xx=r.x0;xx<=r.x1&&ii<4;xx++){
        if(blk[idx(xx,yy)])continue;
        let meta=false;
        for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
        if(meta)continue;
        prop(hsh(xx,yy,951)<0.5?'furn_boxo':'barrels',xx,yy,{s:true,loot:hsh(xx,yy,952)<0.5?'flat':'barrels'});
        ii++;
      }
    }
    /* лампа під стелею в кожній кімнаті */
    const cxx=((r.x0+r.x1)/2)|0, cyy=((r.y0+r.y1)/2)|0;
    if(!blk[idx(cxx,cyy)])prop('lamp_m',cxx,cyy,{s:0});
  }
  for(const r of rooms){
    let rt;
    if(r.t==='cor')rt='cor';
    else if(r.t==='hall'){
      /* зал: для магазину — прилавки, для цеху — верстати, для житла — вітальня+куточок аркад */
      rt=shop?'shopfloor':ind?'workshop':(hsh(bi,floor,941)<0.3?'arcade':'living');
      fillRoom(r,rt);
      if(ind){  /* цех: РЯДИ ВЕРСТАТІВ і стелажів + труби по стінах (батч 15) */
        for(let yy=r.y0+1;yy<=r.y1-1;yy+=3){
          for(let xx=r.x0+1;xx<=r.x1-1;xx+=4){
            if(blk[idx(xx,yy)])continue;
            let meta=false;
            for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
            if(meta)continue;
            const rr=hsh(xx,yy,961);
            prop(rr<0.35?'fmachine':rr<0.55?'fmachine2':rr<0.7?'fboiler':rr<0.85?'fbox':'furn_shelf2',xx,yy,{s:1,loot:rr<0.7?null:'flat'});
          }
          const py=yy+1;
          if(py<=r.y1-1&&!blk[idx(r.x0+2,py)])prop('fpipe_h',r.x0+2,py,{s:0});
        }
        for(let xx=r.x0;xx<=r.x1;xx+=3){
          if(!blk[idx(xx,r.y0)]&&hsh(xx,r.y0,943)<0.5)prop('fpipe_h',xx,r.y0,{s:0});
          if(!blk[idx(xx,r.y1)]&&hsh(xx,r.y1,944)<0.5)prop(hsh(xx,r.y1,945)<0.5?'fpipe_h':'bpipe',xx,r.y1,{s:0});
        }
        if(!blk[idx(r.x0+1,r.y1-1)])prop('bench_w',r.x0+1,r.y1-1,{s:1,meta:'craft'});
        if(!blk[idx(r.x1-2,r.y1-1)])prop('frobot',r.x1-2,r.y1-1,{s:1});
        if(!blk[idx(r.x1-3,r.y0+1)])prop('fscreen',r.x1-3,r.y0+1,{s:1});
      } else if(shop){
        /* магазин: РЯДИ ПРИЛАВКІВ уздовж залу */
        for(let yy=r.y0+1;yy<=r.y1-1;yy+=3){
          for(let xx=r.x0+1;xx<=r.x1-1;xx+=4){
            if(blk[idx(xx,yy)])continue;
            let meta=false;
            for(const p of props)if(p.meta&&(p.x|0)===xx&&(p.y|0)===yy)meta=true;
            if(meta)continue;
            const rr=hsh(xx,yy,963);
            prop(rr<0.45?'furn_shelf2':rr<0.65?'furn_fridge':rr<0.8?'furn_table':'arcade_cash',xx,yy,{s:rr>=0.8,loot:rr>=0.8?'flat':null});
          }
        }
        for(let xx=r.x0;xx<=r.x1;xx+=3){
          if(!blk[idx(xx,r.y0)]&&hsh(xx,r.y0,943)<0.5)prop('fpipe_h',xx,r.y0,{s:0});
          if(!blk[idx(xx,r.y1)]&&hsh(xx,r.y1,944)<0.5)prop(hsh(xx,r.y1,945)<0.5?'fpipe_h':'bpipe',xx,r.y1,{s:0});
        }
      }
      continue;
    }
    else{
      const pool=POOLS[PKEY];
      rt=pool[(hsh(bi*7+floor*3,r.x0,r.y0)*pool.length)|0][0];
    }
    fillRoom(r,rt);
  }
  /* ---- зомбі поверху (спавн при вході; зачистка = смерть усіх) ---- */
  const ndanger=Math.min(4,1+floor+((IB.ZONES[b.zone]||{}).d>=4?1:0));
  const zdefs=[];
  const types=['walker','crawler','runner'];
  for(let zi=0;zi<ndanger;zi++){
    const zx=x0+1+((hsh(bi,zi+floor*3,151)*(W-4))|0);
    const zy=y0+1+((hsh(zi,bi+floor,152)*(H-4))|0);
    const tt=types[(hsh(zi,bi,153)*3)|0];
    zdefs.push({x:IB.clamp(zx,x0+1,x1-1),y:IB.clamp(zy,y0+1,y1-1),t:tt,dead:false});
  }
  /* лампа освітлення в центрі (gfx light holes) */
  prop('lamp_m',((x0+x1)/2)|0,((y0+y1)/2)|0,{s:0});
  /* блокування від пропсів (стіни/меблі з s) */
  for(const p of props){if(p.s&&inb(p.x|0,p.y|0)){if(blk[idx(p.x|0,p.y|0)]===0)blk[idx(p.x|0,p.y|0)]=1;}}
  /* двері/сходи не блокують */
  for(const p of props){if((p.meta==='exit'||p.meta==='fup'||p.meta==='fdown')&&inb(p.x|0,p.y|0))blk[idx(p.x|0,p.y|0)]=0;}
  /* ---- БАТЧ 18: ГАРАНТОВАНИЙ ШЛЯХ ДО ВИХОДУ — жовта стрілка завжди досяжна ----
     Раніше меблі ставались на прорізах стін і перед дверима — гравець опинявся
     «за стінкою» і не міг вийти до стрілки. Тепер:
     1) прорізи внутрішніх стін, майданчик перед дверима і тайли біля сходів — БЕЗ меблів;
     2) контроль BFS від дверей: якщо сходи/кімнату відрізано — прорубуємо прохід. */
  {
    const clearT=(px,py)=>{
      if(!inb(px,py))return;
      for(let pi=props.length-1;pi>=0;pi--){
        const q=props[pi];
        if((q.x|0)===px&&(q.y|0)===py&&q.meta!=='exit'&&q.meta!=='fup'&&q.meta!=='fdown')props.splice(pi,1);
      }
      blk[idx(px,py)]=0;
    };
    /* БАТЧ 19: прихожа 3×3 — вхід завжди відкритий з усіх боків (раніше 3×2:
       у малих будинках стіна-розділювач і меблі впирались прямо в спавн,
       гравець «заходив у стіну» і не міг вільно ходити) */
    for(let xx=dx-1;xx<=dx+1;xx++){clearT(xx,y1-2);clearT(xx,y1-1);clearT(xx,y1);}   /* майданчик перед виходом */
    for(const g of passGaps)clearT(g[0],g[1]);                       /* прорізи внутрішніх стін */
    clearT(x0+1,y1-2);clearT(x0+2,y1-1);clearT(x0+2,y1-2);           /* біля сходів вниз */
    clearT(x1-1,y1-2);clearT(x1-2,y1-1);clearT(x1-2,y1-2);           /* біля сходів вгору */
    const targets=[[x0+1,y1-1],[x1-1,y1-1]];
    for(const r of rooms)targets.push([((r.x0+r.x1)/2)|0,((r.y0+r.y1)/2)|0]);
    const reach=()=>{
      const seen=new Uint8Array(W*H);const qq=[[dx,y1]];seen[idx(dx,y1)]=1;
      while(qq.length){
        const[cx2,cy2]=qq.pop();
        for(const[ox,oy]of[[1,0],[-1,0],[0,1],[0,-1]]){
          const nx=cx2+ox,ny=cy2+oy;
          if(nx<0||ny<0||nx>=W||ny>=H||seen[idx(nx,ny)]||blk[idx(nx,ny)])continue;
          seen[idx(nx,ny)]=1;qq.push([nx,ny]);
        }
      }
      return seen;
    };
    const carveLine=(tx,ty)=>{
      let x=dx,y=y1-1;
      const clearC=()=>{const i=idx(x,y);if(blk[i]){for(let pi=props.length-1;pi>=0;pi--){const q2=props[pi];if((q2.x|0)===x&&(q2.y|0)===y)props.splice(pi,1);}blk[i]=0;}};
      while(x!==tx){x+=x<tx?1:-1;clearC();}
      while(y!==ty){y+=y<ty?1:-1;clearC();}
    };
    let seen=reach();
    for(const[tx,ty]of targets){
      if(seen[idx(tx,ty)])continue;
      carveLine(tx,ty);
      seen=reach();
    }
  }
  /* ---- мінімапа інтер'єру ---- */
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.floorw]:'#5e4630',[T.floort]:'#6e7680',[T.floorc]:'#44464e',[T.floorr]:'#6e3830'};
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){g.fillStyle=blk[idx(xx,yy)]?'#20232c':(MC[ter[idx(xx,yy)]]||'#4a4c54');g.fillRect(xx,yy,1,1);}
  /* БАТЧ 17: ЖОВТИЙ ВИХІД і блакитні сходи на мінімапі — щоб не губитись */
  const dpM=props.find(q=>q.meta==='exit');
  if(dpM){g.fillStyle='#f0d050';g.fillRect((dpM.x|0)-1,(dpM.y|0)-1,3,3);}
  const stM=props.find(q=>q.meta==='fup')||props.find(q=>q.meta==='fdown');
  if(stM){g.fillStyle='#60c8f0';g.fillRect((stM.x|0)-1,(stM.y|0)-1,3,3);}
  const zoneName='БУДИНОК • '+(IB.ZONES[b.zone]?IB.ZONES[b.zone].n:'КИЇВ')+' • ПОВЕРХ '+(floor+1)+'/'+(b.floors||2);
  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds:[],lms:[],props,cars:[],stations:[],passages:[],safes:[],npcs:[],towers:[],mm,
    base:null,bridges:[],ridx:idx,inb,
    clearArea:null,
    freeSpot:(x,y,maxR=5)=>{
      x|=0;y|=0;
      if(!inb(x,y))return{x:W/2,y:H/2};
      if(!blk[idx(x,y)])return{x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        for(let yy2=y-r;yy2<=y+r;yy2++)for(let xx2=x-r;xx2<=x+r;xx2++){
          if(!inb(xx2,yy2)||blk[idx(xx2,yy2)])continue;
          return{x:xx2+0.5,y:yy2+0.5};
        }
      }
      return{x:W/2,y:H/2};
    },
    zoneAt:()=>b.zone,
    zoneName:()=>zoneName,
    danger:()=>(IB.ZONES[b.zone]||{}).d||2,
    elevAt:()=>0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
    interior:true,bld:bi,floor,floors:(b.floors||2),zdefs,
  };
  IB.INTERIORS[key]=world;
  return world;
};
/* ================= БАТЧ 17: ІНТЕР'ЄР БАЗИ ВВ13 • КПІ =================
   Гравець ЗАХОДИТЬ ВСЕРЕДИНУ бази (як у будинок): головний зал з радіо
   103.1 і планом міста, майстерня з верстаком, спальня з ліжками,
   склад, кухонька. Без заражених — безпечна зона. */
IB.buildBase=function(){
  if(IB.BASEWORLD)return IB.BASEWORLD;
  const T=IB.TER;
  const W=30,H=22;
  const ter=new Uint8Array(W*H),vrn=new Uint8Array(W*H),rdm=new Uint8Array(W*H),
        elev=new Uint8Array(W*H), zone=new Uint8Array(W*H), blk=new Uint8Array(W*H),
        brg=new Uint8Array(W*H);
  const idx=(x,y)=>y*W+x, inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const props=[];let propId=0;
  function prop(t,x,y,o={}){
    const p={id:propId++,t,x:x+0.5,y:y+0.5,s:!!o.s,loot:o.loot||null,looted:false,meta:o.meta||null};
    props.push(p);return p;
  }
  for(let i=0;i<W*H;i++){ter[i]=T.floorc;blk[i]=1;}
  const x0=1,y0=1,x1=W-2,y1=H-2;
  for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++)blk[idx(xx,yy)]=0;
  /* стіни по периметру */
  for(let xx=x0;xx<=x1;xx++){prop('intwall2',xx,y0,{s:1});prop('intwall2',xx,y1,{s:1});}
  for(let yy=y0+1;yy<y1;yy++){prop('intwall2',x0,yy,{s:1});prop('intwall2',x1,yy,{s:1});}
  /* ВИХІД: двері в центрі південної стіни */
  const dx=((x0+x1)/2)|0;
  for(let xx=dx-1;xx<=dx+1;xx++){
    for(let pi=props.length-1;pi>=0;pi--){
      const q=props[pi];
      if(q.t==='intwall2'&&q.x===xx+0.5&&q.y===y1+0.5)props.splice(pi,1);
    }
  }
  prop('intdoor',dx,y1,{s:0,meta:'exit'});
  /* ---- ВНУТРІШНІ СТІНИ: 4 КІМНАТИ ---- */
  const mx=(W/2)|0, my=(H/2)|0;
  function wallV(yy,xx0,xx1,gaps){for(let xx=xx0;xx<=xx1;xx++){if(gaps.some(g=>xx>=g[0]&&xx<=g[1]))continue;prop('intwall2',xx,yy,{s:1});}}
  function wallH(xx,yy0,yy1,gaps){for(let yy=yy0;yy<=yy1;yy++){if(gaps.some(g=>yy>=g[0]&&yy<=g[1]))continue;prop('intwall2',xx,yy,{s:1});}}
  wallV(my,2,x1-1,[[mx-2,mx+2],[2,4]]);            /* поперечна стіна */
  wallH(mx,2,my-1,[[my-2,my-1]]);                  /* північна перегородка */
  wallH(mx,my+2,y1-1,[]);                          /* південна перегородка (склад/майстерня) */
  /* ---- ГОЛОВНИЙ ЗАЛ (пд-схід): радіо 103.1, план міста, прапор, диван ---- */
  prop('radio_post',mx+4,my+1,{s:1,meta:'radio103'});
  prop('furn_table',mx+7,my+1,{s:1,meta:'maptbl'});
  prop('furn_chair2',mx+7,my+3,{s:0});
  prop('furn_sofa',mx+2,my+3,{s:1});
  prop('furn_tv',mx+5,my+3,{s:1});
  prop('flag',mx+9,my-1,{s:0});
  prop('lamp_m',mx+5,my+2,{s:0});
  /* ---- МАЙСТЕРНЯ (пд-захід): верстак, полиці, бочки, ящики ---- */
  prop('bench_w',x0+3,y1-2,{s:1,meta:'craft'});
  prop('furn_shelf2',x0+6,y1-2,{s:1,loot:'flat'});
  prop('barrels',x0+2,y1-4,{s:1,loot:'barrels'});
  prop('fbox',x0+5,y1-4,{s:1,loot:'flat'});
  prop('fmachine',x0+3,my+2,{s:1});
  prop('lamp_m',x0+4,my+3,{s:0});
  /* ---- СПАЛЬНЯ (пн-захід): два ліжка, шафа, килим ---- */
  prop('furn_bed',x0+3,y0+2,{s:1});
  prop('furn_bed2',x0+6,y0+2,{s:1});
  prop('furn_wardrobe',x0+9,y0+2,{s:1});
  prop('furn_rug',x0+5,y0+4,{s:0});
  prop('furn_lamp2',x0+7,y0+3,{s:0});
  prop('lamp_m',x0+5,y0+3,{s:0});
  /* ---- СКЛАД (пн-схід): стелажі, тайник-склад, ящики ---- */
  prop('furn_shelf',x1-3,y0+2,{s:1,loot:'flat'});
  prop('furn_shelf',x1-3,y0+4,{s:1,loot:'flat'});
  prop('furn_box',x1-4,y0+2,{s:1,meta:'stash'});
  prop('furn_boxo',x1-4,y0+4,{s:0,loot:'flat'});
  prop('furn_boxo',x1-6,y0+3,{s:0,loot:'flat'});
  prop('furn_pc',x1-3,my-2,{s:1,meta:'save'});
  prop('lamp_m',x1-4,y0+3,{s:0});
  /* ---- КУХОНЬКА (кут пн-схід під стіною) ---- */
  prop('furn_fridge',x1-7,y0+2,{s:1,loot:'flat'});
  prop('furn_stove',x1-8,y0+2,{s:1,loot:'flat'});
  /* колізії від пропсів */
  for(const p of props){if(p.s&&inb(p.x|0,p.y|0)){if(blk[idx(p.x|0,p.y|0)]===0)blk[idx(p.x|0,p.y|0)]=1;}}
  for(const p of props){if((p.meta==='exit'||p.meta==='radio103'||p.meta==='maptbl'||p.meta==='stash'||p.meta==='save'||p.meta==='craft')&&inb(p.x|0,p.y|0))blk[idx(p.x|0,p.y|0)]=0;}
  /* ---- мінімапа з ЖОВТОЮ СТРІЛКОЮ ВИХОДУ ---- */
  const mm=IB.mk(W,H);const g=mm.g;
  const MC={[T.floorw]:'#5e4630',[T.floort]:'#6e7680',[T.floorc]:'#44464e',[T.floorr]:'#6e3830'};
  for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){g.fillStyle=blk[idx(xx,yy)]?'#20232c':(MC[ter[idx(xx,yy)]]||'#4a4c54');g.fillRect(xx,yy,1,1);}
  const dp2=props.find(q=>q.meta==='exit');
  if(dp2){g.fillStyle='#f0d050';g.fillRect((dp2.x|0)-1,(dp2.y|0)-1,3,3);}
  const world={W,H,ter,vrn,rdm,elev,zone,blk,brg,blds:[],lms:[],props,cars:[],stations:[],passages:[],safes:[],npcs:[],towers:[],mm,
    base:null,bridges:[],ridx:idx,inb,
    clearArea:null,
    freeSpot:(x,y,maxR=5)=>{
      x|=0;y|=0;
      if(!inb(x,y))return{x:W/2,y:H/2};
      if(!blk[idx(x,y)])return{x:x+0.5,y:y+0.5};
      for(let r=1;r<=maxR;r++){
        for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){
          if(!inb(xx,yy)||blk[idx(xx,yy)])continue;
          return{x:xx+0.5,y:yy+0.5};
        }
      }
      return{x:W/2,y:H/2};
    },
    zoneAt:()=>11,
    zoneName:()=>'БАЗА ВВ13 • КПІ • ВСЕРЕДИНІ',
    danger:()=>0,
    elevAt:()=>0,
    solid:(x,y)=>{x|=0;y|=0;if(!inb(x,y))return true;return blk[idx(x,y)]!==0;},
    interior:true,bld:-1,base:true,floor:0,floors:1,zdefs:[],
  };
  IB._x2Core(world,'base');   /* БАТЧ 22: база ×2 (меблі й кімнати вдвічі більші) */
  IB.BASEWORLD=world;
  return world;
};
