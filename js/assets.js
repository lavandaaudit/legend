/* IBONARIUM KYIV — assets.js: Kenney CC0 asset loader (city kits + cars + train + furniture) */
IB.ASSETS = (function(){
  const POOLS = {
    khrus: 6, khrus2: 4, panel9: 4, panel9b: 3,
    hist2: 6, hist2b: 4, hist2c: 4, hist3: 4,
    admin3: 3, admin4: 3, shop1: 3, shop2: 4,
    factory: 4, factory2: 4, garage: 4,
    khrus_dmg: 4, panel9_dmg: 3, hist_ruin: 3,
    dacha1: 2, dacha2: 2, dacha3: 1,
    /* батч 15 (PNG-рендери; батч-14 категорії процедурні — без PNG) */
    retroA: 1, retroB: 1, retroC: 1, retroD: 1, retroE: 1,
    towerb1: 2, towerb2: 2, bhouse1: 1, bhouse2: 2,
    /* БАТЧ 20: нові PNG-будівлі (модерн-башти, бізнес-центр, сталінка,
       мансардний будинок, поліклініка) — рендери assets/bld_*.png */
    moderna: 2, buscenter: 2, stalin: 2, attic: 2, clinic: 2,
    /* БАТЧ 22 «КИЇВ ×2»: нові будівлі НА КОЖЕН РАЙОН */
    obol_tower: 2, podil_merch: 2, old_manor: 2, khres_grand: 2, pech_villa: 2,
    left_panel: 2, ind_hangar: 2, kpi_block: 2, solom_stal: 2, holos_tower: 2, troj_panel: 2,
    /* БАТЧ 27: НОВІ АСЕТИ — маркет/школа/садочок/16-поверхівка/скло/ЖЕК/ТРЦ */
    market: 2, school: 2, kdg: 2, tower16: 2, glass: 2, zhek: 2, mall: 2,
    /* БАТЧ 31 «KYIV OPEN WORLD»: нові будівлі (14-поверхівка, хрущовка-3,
       прибутковий будинок, депо метро, ангар, спорткомплекс, ринок) */
    panel14: 2, khrus3: 2, hist4: 2, depo_m: 1, hangar: 1, gym: 2, rinok: 2,
    /* БАТЧ 32 «НОВІ КВАРТАЛИ + ВОДА»: перемальовані асети з референсів гравця */
    panel15: 2, gum_b: 1, office_c: 1, magazin: 1, warehouse_b: 1, busdepot_b: 1,
    tec_hall: 1, cool_b: 1, villa_r: 1, cottage2_b: 1,
    /* БАТЧ 35 «АТЛАС РАЙОНІВ»: панельки за референсом (10 стилів районів × 2 варіанти) */
    atlas_gol: 2, atlas_dar: 2, atlas_des: 2, atlas_dnp: 2, atlas_obo: 2,
    atlas_pech: 2, atlas_pod: 2, atlas_svt: 2, atlas_sol: 2, atlas_shv: 2,
  };
  const PROPS = ['tree_o','tree_o2','pine','dumpster','traff','lamp','lamp_b','barr','cone',
                 'crate','crate2','crate3','chimney','tank','fence','bush','antenna',
                 /* батч 15: човни (watercraft-kit) */
                 'boat_row','boat_row2','boat_fish','boat_speed','boat_tug','ship_cargo','buoy','container_r',
                 /* фабрика (factory-kit) */
                 'fmachine','fmachine2','fboiler','fpiston','fcog','frobot','fscreen','fconveyor',
                 'fpipe_h','fpipe_valve','fpipe_bend','fpipe_glass','fbox','fdoor',
                 /* аркади (mini-arcade) */
                 'arcade1','arcade_pin','arcade_claw','arcade_dance','arcade_vend','arcade_gam','arcade_air','arcade_bb','arcade_wheel','arcade_cash',
                 /* building-kit + retro-urban-kit + гори */
                 'barric_win','barric_win2','barric_door','bpipe','bcolumn',
                 'pallet_r','planks_r','awning_r','barr_s','light_d','bench_r','mtn_rock','mtn_rock2','mtn_rock3',
                 /* БАТЧ 22: нові дерева (каштан/липа/дуб/верба), бордюри, парк */
                 'tree_chestnut','tree_lime','tree_park','tree_willow',
                 'kerb_h','kerb_v','fence_park','park_gate','fountain','flowerbed','park_lamp','playground',
                 /* БАТЧ 32: пірс і круїзний теплохід (перемальовані асети води) */
                 'pier_w','boat_cruise'];
  const ROADS = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,'wide'];
  /* БАТЧ 13: авто (car-kit), вагони (train-kit), меблі (furniture-kit) */
  const CARS = ['vaz','vaz_a','vaz_b','lanos','lanos_a','lanos_b','skoda','skoda_a','skoda_b',
                'taxi','suv','truck','police','ambulance','van','delivery','wreck1','wreck2'];
  const DIRS = ['se','sw','nw','ne'];
  const WAGONS = ['wagon_a','wagon_b','wagon_c','loco_a'];
  const FURN = ['bed','bed2','bunk','table','chair','chair2','sofa','sofa2','shelf','shelf2',
                'fridge','stove','sink','washer','tv','tv2','toilet','tub','desk','pc',
                'wardrobe','drawer','plant','plant2','rug','doormat','lamp','lamp2','box','boxo','bear','bench'];
  const IMG = {};
  function listAll(){
    const out = [];
    for(const cat in POOLS) for(let i = 0; i < POOLS[cat]; i++)
      out.push(['bld_' + cat + '_' + i, 'assets/bld_' + cat + '_' + i + '.png']);
    for(const p of PROPS) out.push(['prop_' + p, 'assets/' + p + '.png']);
    for(const r of ROADS) out.push(['road_' + r, 'assets/road_' + r + '.png']);
    for(const m of CARS) for(const d of DIRS){
      out.push(['car_' + m + '_' + d, 'assets/car_' + m + '_' + d + '.png']);
      out.push(['car_' + m + '_' + d + '_d', 'assets/car_' + m + '_' + d + '_d.png']);
    }
    for(const w of WAGONS) out.push([w, 'assets/' + w + '.png']);
    for(const f of FURN) out.push(['furn_' + f, 'assets/furn_' + f + '.png']);
    return out;
  }
  function load(){
    const list = listAll();
    let done = 0;
    return new Promise(res=>{
      if(!list.length){ res(IMG); return; }
      const fin = ()=>{ done++; if(done >= list.length) res(IMG); };
      for(const [key, url] of list){
        const im = new Image();
        im.onload = fin;
        im.onerror = fin;   /* missing file -> procedural fallback */
        im.src = url;
        IMG[key] = im;
      }
    });
  }
  return {load, IMG, POOLS};
})();
