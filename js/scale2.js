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
    'kpi_block','solom_stal','holos_tower','troj_panel','market','school','kdg','tower16','glass','zhek','mall'];
  function noX2(key){
    const c=key.indexOf('_');
    const cat=c>0?key.slice(0,c):key;
    return NOX2.indexOf(cat)>=0;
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
