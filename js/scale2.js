/* IBONARIUM KYIV — scale2.js (БАТЧ 22 «КИЇВ ×2»):
   світ подвоєно в тайлах (1860x2040), тому ВСІ спрайти сутностей масштабуються ×2,
   щоб пропорції «спрайт:тайл» лишились як раніше (будівлі/дерева/авто/люди вдвічі
   більші на екрані — місто виглядає і грається як справді більше).
   Земля (тайли 32x16) НЕ масштабується — на карті просто вдвічі більше тайлів.
   Виклик: після випікання спрайтів і ПІСЛЯ kenney.apply()/LMPNG.load() —
   функція ідемпотентна (кожен канвас масштабується лише один раз, прапорець _x2). */
IB.scaleSprites2=(function(){
  /* БАТЧ 29: категорії, чиї PNG-спрайти ВЖЕ намальовані в масштабі подвоєного
     світу (батч 22/27 — CAT22-футпринти, діамант основи = (wT+dT)*16 у самому
     PNG). Раніше cv2x подвоював їх ЩЕ РАЗ — вежі (tower16/holos_tower/obol_tower/
     glass…) виходили 700-870px заввишки на екрані 504px і УДВІЧІ ширші за свої
     тайли-футпринти, перекривали вулиці й проходи. Тепер вони лишаються 1:1 —
     «самі високі будівлі» стають удвічі нижчі й точно сідають на свій ромб. */
  const NOX2=['obol_tower','podil_merch','old_manor','khres_grand','pech_villa','left_panel','ind_hangar',
    'kpi_block','solom_stal','holos_tower','troj_panel','market','school','kdg','tower16','glass','zhek','mall',
    /* БАТЧ 31: нові PNG-категорії намальовані одразу у масштабі фінального світу */
    'panel14','khrus3','hist4','depo_m','hangar','gym','rinok',
    /* БАТЧ 32: нові квартали — теж 1:1 футпринту */
    'panel15','gum_b','office_c','magazin','warehouse_b','busdepot_b','tec_hall','cool_b','villa_r','cottage2_b',
    /* БАТЧ 35 «АТЛАС РАЙОНІВ»: панельки намальовані одразу у фінальному масштабі */
    'atlas_gol','atlas_dar','atlas_des','atlas_dnp','atlas_obo','atlas_pech','atlas_pod','atlas_svt','atlas_sol','atlas_shv'];
  /* БАТЧ 30 ФІКС: категорія з ключа — відрізаємо ЛИШЕ хвостовий варіант
     «_0/_1», а не перше «_»! Старий slice(0,indexOf('_')) давав
     з 'holos_tower_0' → 'holos', з 'obol_tower_0' → 'obol' — через це
     NOX2 НІКОЛИ не спрацьовував для двословних категорій, вежі
     holos_tower/obol_tower лишалися ПОДВОЄНИМИ (868px на екрані 504px) —
     саме їх і назвав гравець у запиті «зроби меньшими». */
  function catOf(key){return String(key).replace(/_[0-9]+$/,'');}
  function noX2(key){
    return NOX2.indexOf(catOf(key))>=0;
  }
  function cv2x(src){
    if(!src)return null;
    if(src._x2)return src;
    const w=src.width,h=src.height;
    if(!w||!h)return src;
    const c=IB.mk(w*2,h*2);
    c.g.imageSmoothingEnabled=false;
    c.g.drawImage(src,0,0,w*2,h*2);
    c._x2=1;
    return c;
  }
  function scaleSet(set){   /* авто: {ne,se,nw,sw,ne_d,...} */
    for(const k in set)set[k]=cv2x(set[k]);
  }
  function run(){
    const S=IB.SPR;
    if(!S)return;
    /* будівлі (канваси процедурні + PNG Kenney). PNG категорій NOX2 уже в масштабі
       ×2-світу — не подвоюємо; процедурний фолбек (канвас без .src) подвоюється як раніше */
    if(S.cats)for(const k in S.cats){
      const isImg=S.cats[k]&&S.cats[k].src;
      if(!(noX2(k)&&isImg))S.cats[k]=cv2x(S.cats[k]);
    }
    /* БАТЧ 30: САМІ ВИСОКІ ВЕЖІ — запит гравця: «bld_holos_tower_0 — виправ,
       зроби меньшими». Стискаємо ЛИШЕ ШАХТУ будівлі НАД ґрунтовим ромбом —
       ромб основи лишається 1:1 з футпринтом (колізії/двері/підходи не
       міняються), вежа стає помітно нижчою. Ключ = категорія, значення =
       у скільки разів стиснути шахту (пораховано так, щоб вежі вийшли
       ≤260px екранної висоти — було до 528px на екрані 504px). */
    /* БАТЧ 33: tower16 ВИДАЛЕНО зі списку — PNG перемальовано одразу у
       фінальному розмірі (248px шахта), подвійне стискання більше не потрібне. */
    const SHRINK={holos_tower:.77,obol_tower:.84,tower_g:.49,panel_c1:.58,panel_c2:.56,panel_c3:.52,towerb1:.77,towerb2:.71,admin4:.66,moderna:.69};
    function shrinkShaft(c,f){
      if(!c||!c.width||!c.height||c._shr)return c;
      const dH=(c.width-4)/2;          /* висота ґрунтового ромба = (wT+dT)*8 */
      const shaft=c.height-dH;
      if(shaft<40)return c;
      const nh=Math.max(24,Math.round(shaft*f));
      const c2=IB.mk(c.width,nh+dH);
      c2.g.imageSmoothingEnabled=false;
      c2.g.drawImage(c,0,0,c.width,shaft,0,0,c.width,nh);       /* шахта — стиснута */
      c2.g.drawImage(c,0,shaft,c.width,dH,0,nh,c.width,dH);     /* ромб — 1:1 */
      c2._shr=f;c2._x2=1;
      return c2;
    }
    for(const k in S.cats){
      const cat=catOf(k);   /* БАТЧ 30: 'holos_tower_0' → 'holos_tower', не 'holos' */
      if(SHRINK[cat])S.cats[k]=shrinkShaft(S.cats[k],SHRINK[cat]);
    }
    /* висоти для тіней/анкерів — пропорційно шахті */
    for(const k2 in SHRINK)if(IB.BLD_H[k2])IB.BLD_H[k2]=Math.round(IB.BLD_H[k2]*SHRINK[k2]);
    /* пропси: канвас ×2 + якорі ×2 */
    if(S.props)for(const k in S.props){
      const p=S.props[k];
      if(!p||!p.c)continue;
      const c=cv2x(p.c);
      if(!p._ax2){p.ax=(p.ax||c.width/2)*2;p.ay=(p.ay||c.height)*2;p._ax2=1;}
      p.c=c;
    }
    /* заражені */
    if(S.zomb)for(const k in S.zomb){
      const z=S.zomb[k];
      if(z.f)z.f=z.f.map(cv2x);
      if(z.s)z.s=z.s.map(cv2x);
    }
    /* гравець + NPC + вцілілі */
    if(S.player)for(const k in S.player)S.player[k]=S.player[k].map(cv2x);
    if(S.npcs)for(const k in S.npcs)S.npcs[k]=S.npcs[k].map(cv2x);
    /* авто ×2 + якорь землі */
    if(S.cars)for(const k in S.cars)scaleSet(S.cars[k]);
    if(S.CAR_ANCH&&!S._anch2){S.CAR_ANCH*=2;S._anch2=1;}
    /* предмети-пікапи */
    if(S.items)for(const k in S.items){const it=S.items[k];if(it&&it.c)it.c=cv2x(it.c);}
    /* вивіски, графіті, муралі */
    if(S.signs)S.signs=S.signs.map(cv2x);
    if(S.grafs)S.grafs=S.grafs.map(cv2x);
  /* висоти будівель для тіней/анкерів — БАТЧ 29: НЕ подвоюються тут.
     IB.BLD_H у gfx.js тепер задана ОДРАЗУ в фінальних екранних пікселях
     (старі категорії ×2, категорії батчу 22/27 — 1:1), бо масштаб спрайтів
     тепер змішаний (див. NOX2 вище). */
    /* локації-домінанти (landmarks.js + landmarks_png.js): канвас ×2, якорі ×2 */
    if(IB.LM)for(const k in IB.LM){
      const lm=IB.LM[k];
      if(!lm||!lm.c)continue;
      const c=cv2x(lm.c);
      if(!lm._ay2){lm.ay=(lm.ay||0)*2;lm.hpx=(lm.hpx||0)*2;lm._ay2=1;}
      lm.c=c;
    }
  }
  return run;
})();
