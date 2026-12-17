/* IBONARIUM KYIV — quests2.js (батч 38 «СЮЖЕТ • АРТЕФАКТИ • КОМПАНЬЙОНИ • ГРИБИ»).
   Запити гравця: «сюжет ще треба розвити — придумай ще пару ліній», «артефактів більше»,
   «зброю давай і фонарик 3 вида — знайти можна, сильніше світить — меч, топор»,
   «ще 3 види зомбі з поведінкою іншою», «коли спасаєш когось і ведеш на ВВ13 — можна
   виходити в парі, він також з палкою; якщо рятуєш 4+ — виходити бандою можна тільки
   3 чол, 4-й і інші чекають на базі; ти можеш прийти і вибрати з ким йти»,
   «коли ведеш — щоб забігав за тобою в будівлі», «в лісі можна знайти гриб — їсиш —
   галюцинації: кольори міняються, мерехтіння, аномалії, швидкість/повільність,
   тріп 1 день грибний».

   Тут живе:
   • IB.ANOM/IB.Q2  — 7 аномальних кластерів, артефакти (8 шт), квест «АРТЕФАКТИ КИЄВА»
   • IB.TRIP        — грибний тріп на 1 день (фази швидкість/повільність, фейкові аномалії)
   • IB.PARTY       — табір врятованих на ВВ13 + вибір компаньйонів (палиця, ліміт 1/2)
   • IB.WEAPON      — драбина зброї: МАЧЕТЕ 44 → ТОПОР 56 → МЕЧ «ЛЕГЕНДА» 62 →
                      ТОПОР «ЛЕГЕНДИ» 64 → КУВАЛДА 74
   • IB.ART         — пасивки артефактів (швидкість, шкода, огляд, батарейки, світло)
   • квест «ГРИБНИК» (МАКАР) і квест «ЗАГІН „ЛЕГЕНДА"» (ОЛЕГ: матка орди Дарниці) */
(function(){
  const G=()=>IB.G;

  /* ================= ЗБРОЯ (SPACE) ================= */
  const WEAPONS=[
    {id:'kuvalda',n:'КУВАЛДА',        dmg:74,cd:0.62,arc:1.95,ic:'kuvalda'},
    {id:'topor2', n:'ТОПОР «ЛЕГЕНДИ»',dmg:64,cd:0.48,arc:1.80,ic:'topor2'},
    {id:'sword2', n:'МЕЧ «ЛЕГЕНДА»',  dmg:62,cd:0.42,arc:1.50,ic:'sword2'},
    {id:'axe',    n:'ТОПОР',          dmg:56,cd:0.50,arc:1.75,ic:'axe'},
    {id:'machete',n:'МАЧЕТЕ',         dmg:44,cd:0.42,arc:1.50,ic:'machete'},
  ];
  IB.WEAPON=function(){
    const inv=IB.PL?IB.PL.inv:{};
    for(const w of WEAPONS)if(w.id==='machete'||inv[w.id])return w;
    return WEAPONS[WEAPONS.length-1];
  };
  IB.WEAPONS=WEAPONS;

  /* ================= ПАСИВКИ АРТЕФАКТІВ ================= */
  const has=id=>IB.PL&&IB.PL.inv&&IB.PL.inv[id]>0;
  IB.ART={
    battMul(){return has('art1')?0.5:1;},            /* МЕДЯНИК — батарейки тримають вдвічі довше */
    regen(){return has('art2')?0.6:0;},              /* СЛИЗА — +0.6 HP/с */
    dmg(){return has('art3')?8:0;},                  /* ІСКРА — +8 шкоди в мілі */
    sightMul(){return has('art4')?0.75:1;},          /* ПРОМАХ — заражені бачать гірше */
    kbP(){return has('art5')?0.85:0.55;},            /* ВАНТАЖ — відкидання далі */
    light(){return has('art6')?1.3:1;},              /* КВАРЦ — фонарик +30% радіуса */
    spdLow(){return has('art7')&&IB.PL&&IB.PL.hp<50?1.15:1;},  /* ТІННИК — прискорює пораненого */
    spdAll(){return has('art8')?1.1:1;},             /* СЕРЦЕ КИЄВА — завжди швидший */
  };

  /* ================= АНОМАЛІЇ + АРТЕФАКТИ ================= */
  const ART_DEFS=[
    {id:'art1',n:'МЕДЯНИК',      c:'#e0a848',d:'Ліхтар їсть батарейки вдвічі повільніше'},
    {id:'art2',n:'СЛИЗА',        c:'#7ce8a8',d:'Рани гояться самі: +0.6 HP/с'},
    {id:'art3',n:'ІСКРА',        c:'#f0d050',d:'Кожен удар мілі +8 шкоди'},
    {id:'art4',n:'ПРОМАХ',       c:'#a8b8f0',d:'Заражені бачать тебе на чверть гірше'},
    {id:'art5',n:'ВАНТАЖ',       c:'#e07c48',d:'Відкидання ворогів сильніше'},
    {id:'art6',n:'КВАРЦ',        c:'#d8f0ff',d:'Фонарик світить на +30% далі'},
    {id:'art7',n:'ТІННИК',       c:'#8a7cf0',d:'Коли HP нижче 50 — ходиш швидше'},
    {id:'art8',n:'СЕРЦЕ КИЄВА',  c:'#ffd878',d:'Нагорода Василя за всі сім: завжди швидший',reward:1},
  ];
  /* БАТЧ 39-ФІКС: у аномаліях спавняться ЛИШЕ 7 артефактів (art1..art7) —
     artFor вибирає індекс hsh*7|0 ∈ [0..6], восьмий (СЕРЦЕ КИЄВА) — ТОЛЬКО
     нагорода Василя. artCount рахує сім збиральних — раніше він рахував
     і art8, якого ніколи не знайти, і квест «АРТЕФАКТИ КИЄВА» БУВ
     НЕМОЖЛИВО ЗАВЕРШИТИ (7<8). */
  const ANOM_ART_IDS=ART_DEFS.filter(a=>!a.reward).map(a=>a.id);
  const ANOM_DEFS=[
    /* БАТЧ 39-ФІКС: «ТЕЦ» перенесено з (2870,2560) — порожній ліс за 10 км від
       Трипільської ТЕЦ (залишок старої карти) — до машзалу ТЕЦ (tri_tec, 2212,2429). */
    {x:2217,y:2441,r:5.0,n:'«ТЕЦ»',        z:'ТРИПІЛЛЯ • ТЕЦ'},   /* батч 40: була всередині будівлі (2452) — тепер у дворі машзалу */
    {x:2114,y:1436,r:4.5,n:'«РЕМБАЗА»',     z:'ДАРНИЦЯ • ПРОМЗОНА'},
    {x:1848,y:538, r:4.5,n:'«МУРОМЕЦЬ»',   z:'ДНІПРОВСЬКІ ОСТРОВИ'},
    {x:150, y:796, r:5.0,n:'«ІРПІНСЬКА»',  z:'ЛІС БУЧА • ІРПІНЬ'},
    {x:1495,y:2320,r:5.0,n:'«ФЕОФАНІЯ»',   z:'ПИРІГІВ • ФЕОФАНІЯ'},
    {x:2062,y:1650,r:4.0,n:'«АКАЦІЇ»',     z:'ГІДРОПАРК'},
    {x:2480,y:640, r:5.0,n:'«ТРОЄЩИНА»',   z:'ЛІСИ ПЕРЕДМІСТЯ • ТРОЄЩИНА'},
  ];
  const IDBASE=800000,SHBASE=810000,MSBASE=820000;

  function state(){const g=G();if(!g)return{};return g.flags.q2||(g.flags.q2={});}
  function found(){const st=state();if(!st.artFound)st.artFound={};return st.artFound;}
  function artCount(){const f=found();let r=0;for(const id of ANOM_ART_IDS)if(f[id])r++;return r;}

  IB.Q2={
    anoms:[],groves:[],_pk:null,_warnT:0,_detT:0,
    ART_DEFS,ANOM_DEFS,
    artCount,
    /* --- ОДНОРАЗОВИЙ СІВ: тайники «метал» (кувалда/топор), поляни грибів --- */
    spawn(){
      const W=IB.CWORLD;if(!W||!W.props)return;
      const st=state();
      /* УВАГА: світ перебудовується щоразу при newGame/load — тому Q2-пропси
         сіємо ЗАВЖДИ з детермінованими id (800000+): сейв відновить looted за id */
      {
        /* 3 металеві тайники: кувалда/топор у цехах і майстернях */
        const MET=[[2085,1420,'ДАРНИЦЯ • РЕМБАЗА'],[1410,1393,'КПІ • ЦЕХ'],[1313,1794,'ЖУЛЯНИ • АНГАР']];
        let mi=0;
        for(const[mx,my]of MET){
          const f=W.freeSpot(mx,my,6);
          W.props.push({id:IDBASE+(mi++),t:'crate',x:f.x,y:f.y,s:0,loot:'metal',looted:false,meta:'q2metal'});
        }
        /* 5 грибних полян по 3 гри-слоти — БАТЧ 39: поляна №4 переїхала з (2470,665)
           (порожній ліс північніше Троєщини) у ЛІСОВИЙ МАСИВ (2480,1050) — як
           і написано в підказках Макара та журналі */
        const GRV=[[905,765],[170,800],[1966,2150],[2480,1050],[1520,2000]];
        let si=0;
        for(let gi=0;gi<GRV.length;gi++){
          const gf=W.freeSpot(GRV[gi][0],GRV[gi][1],8);
          const offs=[[0,0],[1.3,0.7],[-0.9,1.2]];
          for(let k=0;k<3;k++){
            const f2=W.freeSpot(gf.x+offs[k][0],gf.y+offs[k][1],3);
            W.props.push({id:SHBASE+si++,t:'shroomp',x:f2.x,y:f2.y,s:0,looted:false,meta:'q2shroom',grove:gi});
          }
          this.groves.push({x:gf.x,y:gf.y,gi});
        }
        st.mTotal=si;
      }
      /* БАТЧ 39: перебудувати сітку пропсів одразу (час завантаження) */
      if(IB.buildPropGrid)IB.buildPropGrid(W);
    },
    newDay(){
      const W=IB.CWORLD;if(!W)return;
      const st=state();
      /* гриби відростають щодня */
      for(const pr of W.props)if(pr.meta==='q2shroom'&&pr.looted)pr.looted=false;
      /* артефакти перезароджуються в аномаліях */
      st.artsDay=(st.artsDay||0)+1;
      this._pk=null;
    },
    /* --- СПАВН АРТЕФАКТУ в кластері (детермініровано за день+кластер) --- */
    artFor(ai){
      const st=state();
      const seed=(st.artsDay||1)*31+ai*7;
      const pick=ART_DEFS[IB.hsh(seed,ai,913)*(ART_DEFS.length-1)|0];
      return pick;
    },
    artPos(ai){
      const A=this.anoms[ai]||ANOM_DEFS[ai];
      const st=state();const seed=(st.artsDay||1)*17+ai*3;
      const ox=(IB.hsh(seed,1,55)-0.5)*A.r,oy=(IB.hsh(seed,2,56)-0.5)*A.r*0.6;
      return {x:A.x+ox,y:A.y+oy};
    },
    /* --- ТІК: пошкодження аномалій, спавн підборів, матка орди --- */
    tick(dt){
      const p=IB.PL,g=G(),W=IB.WORLD;if(!p||!g||!W)return;
      if(!this.anoms.length){this.anoms=ANOM_DEFS.map(a=>Object.assign({},a));}
      const st=state();
      if(IB.layer==='city'&&!IB.HIDE&&!W.interior&&!W.metro){
        for(let ai=0;ai<this.anoms.length;ai++){
          const A=this.anoms[ai];
          const d=IB.dist(p.x,p.y,A.x,A.y);
          const det=has('detector');
          if(d<A.r){
            /* затягування всередину + шкода (детектор «ЕХО» наполовину гасить) */
            const dps=(det?3:6)*(p.car?0.45:1);
            p.hp-=dps*dt;p.hurtT=IB.M.max(p.hurtT,0.22);
            if(!p.car){
              const l=IB.M.max(0.01,d);
              IB.moveEnt(p,(A.x-p.x)/l*1.5*dt,(A.y-p.y)/l*1.5*dt,0.26,true);
            }
            this._warnT-=dt;
            if(this._warnT<=0){this._warnT=2.5;IB.toast('АНОМАЛІЯ '+A.n+' — '+A.z+' • ШКОДА '+(det?'3':'6')+' HP/с — ГЕТЬ ЗВІДТИ!','red');IB.AUDIO.sfx('hurt');}
            if(p.hp<=0&&p.alive){p.hp=0;p.alive=false;}
          } else if(det&&d<22){
            this._detT-=dt;
            if(this._detT<=0){this._detT=6;IB.toast('ДЕТЕКТОР «ЕХО»: АНОМАЛІЯ '+A.n+' — '+IB.M.round((d-A.r)*8)+' М ВІД МЕЖІ','gold');}
          }
          /* артефакт лежить у кластері — підбір поруч (тільки через E) */
          if(!st['ag'+ai]){
            const ap=this.artPos(ai);
            if(IB.dist(p.x,p.y,ap.x,ap.y)<16){
              const alive=this._pk&&IB.ENTS.pickups.indexOf(this._pk)>=0&&this._pk.ai===ai;
              if(!alive){
                const art=this.artFor(ai);
                const fsp=W.freeSpot?W.freeSpot(ap.x,ap.y,4):null;
                const px2=fsp?fsp.x:ap.x,py2=fsp?fsp.y:ap.y;
                this._pk={item:art.id,n:1,x:px2,y:py2,bob:0,e:1,ai,g:art.c};
                IB.ENTS.pickups.push(this._pk);
              }
            }
          }
        }
      }
      /* --- КВЕСТ «ЗАГІН „ЛЕГЕНДА"»: матка орди Дарниці --- */
      if(g.flags.bandOn&&!g.flags.bandFin&&!st.matkaSpawned){
        const zk=W.zoneAt?p.x|0:0,zz=W.zoneAt?W.zoneAt(p.x|0,p.y|0):-1;
        if(zz===17&&IB.dist(p.x,p.y,2114,1436)<26&&!W.interior&&!W.metro){
          st.matkaSpawned=1;
          const f=IB.snapFree(2114,1436);
          const mk=IB.makeZombie('alpha',f.x,f.y);
          mk.hp=420;mk.maxHp=420;mk.dmg=24;mk.spd=1.8;mk.matka=true;
          for(let i=0;i<3;i++)IB.makeZombie('shade',f.x+IB.rnd(-4,4),f.y+IB.rnd(-4,4));
          IB.banner('МАТКА ОРДИ ДАРНИЦІ ПРОБУДИЛАСЬ','red');
          IB.toast('ВБЕЙ МАТКУ ЗАГІНОМ 3 ЧОЛОВІК — ТОДОЖ ОЛЕГ НА БАЗІ','red');
          IB.AUDIO.sfx('scream');
        }
      }
      if(st.matkaSpawned&&!g.flags.bandFin){
        /* БАТЧ 39-ФІКС: матка більше не губиться назавжди. Раніше після
           перезаходу/сейву this._mk скидався, зомбі чистились при завантаженні —
           і вилазка «ЗАГІН» зависала назавжди (matkaSpawned=1 без матки у світі). */
        const live=IB.ENTS.zombies.find(z=>z.matka)||null;
        if(this._mk&&!live){
          g.flags.bandFin=1;
          IB.banner('ОРДУ ДАРНИЦІ ЗЛАМАНО • ЗАГІН «ЛЕГЕНДА»');
          IB.addItem('topor2',1);IB.addItem('grenade',2);IB.addItem('ammo',25);
          IB.toast('НАГОРОДА: ТОПОР «ЛЕГЕНДИ» (SPACE), ГРАНАТИ ×2, ПАТРОНИ ×25','gold');
          IB.AUDIO.sfx('mission');IB.SYS.save();
        } else if(live){
          this._mk=live;
        } else {
          const f=IB.snapFree(2114,1436);
          const mk=IB.makeZombie('alpha',f.x,f.y);
          mk.hp=420;mk.maxHp=420;mk.dmg=24;mk.spd=1.8;mk.matka=true;
          this._mk=mk;
          if(IB.dist(IB.PL.x,IB.PL.y,2114,1436)<40)IB.toast('МАТКА ОРДИ ЩЕ В ПРОМЗОНІ ДАРНИЦІ — ВОНА ЧЕКАЄ','red');
        }
      }
      /* --- ТРІП --- */
      if(IB.TRIP)IB.TRIP.tick(dt);
    },
    /* --- ВЗАЄМОДІЇ E --- */
    interact(){
      const p=IB.PL,W=IB.WORLD,out=[];if(!p||!W)return out;
      if(IB.layer!=='city'||W.interior||W.metro)return out;
      for(const pk of IB.ENTS.pickups){
        if(!pk.e)continue;
        const d=IB.dist(p.x,p.y,pk.x,pk.y);
        if(d<1.5){
          const art=ART_DEFS.find(a=>a.id===pk.item)||{n:'АРТЕФАКТ'};
          out.push({d,label:'E — ВЗЯТИ АРТЕФАКТ: '+art.n+' (АНОМАЛІЯ!)',act:()=>this.collectArt(pk),kind:'art'});
        }
      }
      /* БАТЧ 39 «ОПТИМІЗАЦІЯ»: сітка пропсів замість повного перебору 530к */
      for(const pr of IB.propsInRect(W,p.x-2,p.y-2,p.x+2,p.y+2)){
        if(pr.t!=='shroomp'||pr.looted)continue;
        const d=IB.dist(p.x,p.y,pr.x,pr.y);
        if(d<1.3)out.push({d,label:'E — ЗІРВАТИ ГРИБ «ХВОЙНИК»',act:()=>this.pickShroom(pr),kind:'shroom'});
      }
      return out;
    },
    collectArt(pk){
      const st=state(),art=ART_DEFS.find(a=>a.id===pk.item);if(!art)return;
      const i=IB.ENTS.pickups.indexOf(pk);if(i>=0)IB.ENTS.pickups.splice(i,1);
      st['ag'+pk.ai]=1;found()[art.id]=1;this._pk=null;
      IB.addItem(art.id,1);
      IB.toast('АРТЕФАКТ «'+art.n+'»: '+art.d,'gold');
      IB.AUDIO.sfx('pickup');
      const n=artCount();
      if(!st.artIntro){st.artIntro=1;IB.banner('ЛІНІЯ «АНОМАЛІЇ» ВІДКРИТА • ВЕДИ АРТЕФАКТИ ВАСИЛЮ НА ВВ13');}
      else IB.toast('АРТЕФАКТИ: '+n+'/7 — ВАСИЛЬ (ГЕОЛОГ) ПРИЙМЕ НА БАЗІ ВВ13','gold');
      if(n>=7&&!st.artTurn)IB.banner('ЗІБРАНО ВСІ 7 АРТЕФАКТІВ • ВЕДИ ЇХ ВАСИЛЮ НА БАЗУ ВВ13');
      IB.SYS.save();
    },
    pickShroom(pr){
      pr.looted=true;
      IB.addItem('shroom',1);
      const st=state();st.shGot=(st.shGot||0)+1;
      IB.AUDIO.sfx('pickup');
      IB.toast('+ ГРИБ «ХВОЙНИК» (ЇСТИ — 1 ДЕНЬ ТРІПУ)','gold');
      if(!st.shIntro){st.shIntro=1;IB.banner('ЛІНІЯ «ГРИБНИЙ ЛІС» ВІДКРИТА • МАКАР-ГРИБНИК ШУКАЄ ТЕБЕ В ПУЩІ-ВОДИЦІ');IB.toast('МАКАР СТОЇТЬ БІЛЯ ХАТИ ЛІСНИКА (ПУЩА-ВОДИЦЯ, Пн-Захід від Оболоні)','gold');}
      IB.SYS.save();
    },
    journal(){   /* для журналу ІНФО */
      const st=state();
      return ANOM_DEFS.map((A,i)=>({n:A.n,z:A.z,got:!!st['ag'+i]}));
    },
  };

  /* ================= ГРИБНИЙ ТРІП (1 ДЕНЬ) ================= */
  IB.TRIP={
    fx:[],phT:0,phRush:true,mult:1,
    on(){const g=G();return !!(g&&g.flags.trip&&g.day<g.flags.trip.end);},
    start(){
      const g=G(),p=IB.PL;if(!g||!p)return;
      if(this.on()){IB.toast('ТРІП ЩЕ ТРИВАЄ — ХВАТИТЬ, А ТО ЗОВСІМ ВТРАТИШ КУРС','red');return;}
      g.flags.trip={end:g.day+1};
      this.fx=[];this.phT=9;this.phRush=true;this.mult=1.38;
      p.hp=IB.M.max(1,p.hp-4);
      IB.banner('ГРИБНИЙ ТРІП • 1 ДЕНЬ');
      IB.toast('«ХВОЙНИК» ВМИКАЄ ДРУГИЙ КИЇВ: КОЛЬОРИ, МЕРЕХТІННЯ, ЛОЖНІ АНОМАЛІЇ','gold');
      IB.toast('ФАЗИ: ПРИЛИВ СИЛИ — А ПОТІМ ПОГАНИШ, ЯК У ТРЯСУННІ','dim');
      IB.AUDIO.sfx('radio');
    },
    speed(){return this.on()?this.mult:1;},
    tick(dt){
      const g=G();if(!g)return;
      if(g.flags.trip&&!this.on()){
        delete g.flags.trip;
        this.fx=[];this.mult=1;
        IB.banner('ТРІП СКІНЧИВСЯ • СВІТ ЗНОВУ СПРАВЖНІЙ');
        IB.toast('ГОЛОВА ВАЖКА. МОВЛЯВ, ГРИБА НЕ ІСНУЄ. ГРИБ ІСНУЄ.','dim');
        IB.SYS.save();
        return;
      }
      if(!this.on())return;
      /* фази: прилив (швидко ×1.38) ↔ важкі ноги (×0.62) */
      this.phT-=dt;
      if(this.phT<=0){
        this.phRush=!this.phRush;
        this.phT=this.phRush?9:7;
        this.mult=this.phRush?1.38:0.62;
        IB.toast(this.phRush?'ТРІП: ПРИЛИВ — НОГИ ЛЕДВІ ВІД ЗЕМЛІ':'ТРІП: ВАЖКІ НОГИ — ПІДЛОГА ТЯНЕ ВНИЗ','dim');
      }
      /* ложні аномалії — мерехтять і зникають */
      const p=IB.PL;
      if(IB.rnd(0,1)<dt*0.5){
        const a=IB.rnd(0,6.28),d=IB.rnd(3,9);
        this.fx.push({x:p.x+IB.M.cos(a)*d,y:p.y+IB.M.sin(a)*d,ttl:IB.rnd(8,14),r:IB.rnd(1.5,2.6)});
      }
      for(let i=this.fx.length-1;i>=0;i--){this.fx[i].ttl-=dt;if(this.fx[i].ttl<=0)this.fx.splice(i,1);}
    },
  };

  /* ================= КОМПАНЬЙОНИ (ТАБІР ВВ13) ================= */
  IB.PARTY={
    cap(){return ((G().stats.saved||0)>=4)?2:1;},
    add(name,pal){
      const g=G();g.party=g.party||[];
      g.party.push({name,pal});
      IB.toast(name+' ЗАЛИШАЄТЬСЯ НА БАЗІ ВВ13 — МОЖНА ВЗЯТИ В ПАТРУЛЬ (ОЛЕГ БІЛЯ ВОРОТ)','gold');
      if(g.party.length===4&&((g.stats.saved||0)>=4)){
        IB.banner('ЗАГІН «ЛЕГЕНДА»: ТЕПЕР У МІСТО — ТРЬОХ (ТИ + 2)');
        IB.toast('ОЛЕГ НА ВВ13 РОЗПОВІСТЬ ВИЛАЗКУ ДО ОРДИ ДАРНИЦІ','gold');
      }
    },
    active(){return IB.ENTS.comp||[];},
    spawnComp(name,pal,hp){
      const p=IB.PL;if(!p)return null;
      const f=IB.snapFree(p.x+IB.rnd(-1,1),p.y+IB.rnd(-1,1));
      const c={x:f.x,y:f.y,hp:hp||85,maxHp:85,spd:3.05,name,pal:pal||'sv1',state:'follow',comp:true,
        anim:0,stickT:0,stickCd:0,hurtT:0,moving:false,_blk:0,_side:1};
      IB.ENTS.comp.push(c);
      return c;
    },
    take(name){
      const g=G();if(!g.party)return;
      const m=g.party.find(q=>q.name===name);if(!m)return;
      if(this.active().length>=this.cap()){
        IB.toast('ЗАРАЗ МОЖНА ЛИШЕ '+this.cap()+' КОМПАНЬЙОНА (ВРЯТОВАНО: '+g.stats.saved+') — ХТО ЗАЙВИЙ ЧЕКАЄ НА БАЗІ','red');
        return;
      }
      const c=this.spawnComp(m.name,m.pal);
      if(c){IB.banner(m.name+' ЙДЕ З ТОБОЮ • ПАЛИЦЯ В РУЦІ');IB.toast(m.name+' ДОПОМОГАЄ В БОЮ І ЗАБІГАЄ ЗА ТОБОЮ В БУДІВЛІ','gold');IB.AUDIO.sfx('sel');}
    },
    dismiss(name){
      const E=IB.ENTS.comp||[];
      for(let i=E.length-1;i>=0;i--){
        if(!name||E[i].name===name){
          IB.toast(E[i].name+' ПОВЕРНУВСЯ НА БАЗУ ВВ13');
          E.splice(i,1);
        }
      }
      IB.AUDIO.sfx('door');
    },
    ui(){
      const g=G();g.party=g.party||[];
      if(!g.party.length){
        IB.dialog('ТАБІР ВВ13 • ВЦІЛІЛІ','У таборі поки нікого з твоїх. Врятованих героїв (крик «HELP») веди сюди — після бази вони лишаться і з ними можна виходити в місто.',[{t:'ЗРОЗУВ',f:()=>{}}]);
        return;
      }
      const act=this.active();
      const cap=this.cap(),n=act.length;
      const opts=[];
      for(const m of g.party){
        const isAct=act.some(q=>q.name===m.name);
        if(isAct)opts.push({t:'ВІДПРАВИТИ НА БАЗУ: '+m.name,f:()=>{this.dismiss(m.name);IB.SYS.save();}});
        else if(n<cap)opts.push({t:'ВЗЯТИ З СОБОЮ: '+m.name+' (З ПАЛИЦЕЮ)',f:()=>{this.take(m.name);IB.SYS.save();}});
        else opts.push({t:m.name+' — ЧЕКАЄ НА БАЗІ (ЗАГІН ПОВНИЙ: '+cap+')',f:()=>{}});
      }
      if(act.length)opts.push({t:'ВСІ — ДОДОМУ (НА БАЗУ)',f:()=>{this.dismiss();IB.SYS.save();}});
      opts.push({t:'ЗАКРИТИ',f:()=>{}});
      const note=g.stats.saved>=4?'ВРЯТОВАНО 4+ — ВИХОДЬ БАНДОЮ 3 ЧОЛОВІК (ТИ + 2)':'ПАРНИЙ ВИХІД: 1 КОМПАНЬЙОН (4+ ВРЯТОВАНИХ = БАНДА 3 ЧОЛ)';
      IB.dialog('ТАБІР ВВ13 • '+g.party.length+' ВЦІЛІЛИХ • '+note,'Хто йде з тобою — той бʼє заражених палкою і забігає за тобою в будівлі. Решта чекає на базі.',opts);
    },
  };

  /* ================= КВЕСТ «АРТЕФАКТИ КИЄВА» (ВАСИЛЬ) ================= */
  IB.Q2.turnInArt=function(){
    const st=state();
    if(st.artTurn)return;
    if(artCount()<7){IB.toast('ВАСИЛЬ ЧЕКАЄ ВСІ 7 АРТЕФАКТІВ З АНОМАЛІЙ ('+artCount()+'/7)','red');return;}
    /* БАТЧ 39-ФІКС: усі сім мають БУТИ В РЮКЗАКУ при здачі (раніше artTurn
       ставився навіть якщо частину поклали на склад бази — квест «закривався»
       без передачі артефактів). */
    const missing=ANOM_ART_IDS.filter(id=>!IB.hasItem(id,1));
    if(missing.length){
      const nm=missing.map(id=>(ART_DEFS.find(a=>a.id===id)||{}).n||id).join(', ');
      IB.toast('НЕМА ВСІХ СЬМИ: '+nm+' — ЗАБЕРИ ЇХ ЗІ СКЛАДУ/РЮКАЗА','red');return;
    }
    for(const id of ANOM_ART_IDS)IB.takeItem(id,1);
    st.artTurn=1;
    found().art8=1;               /* компендіум розкриває восьмий */
    IB.addItem('art8',1);          /* СЕРЦЕ КИЄВА */
    IB.addItem('detector',IB.hasItem('detector')?0:1);
    IB.addItem('battery',2);IB.addItem('ammo',15);
    IB.banner('КВЕСТ «АРТЕФАКТИ КИЄВА» ВИКОНАНО');
    IB.toast('НАГОРОДА: СЕРЦЕ КИЄВА (ЗАВЖДИ ШВИДШИЙ), ДЕТЕКТОР «ЕХО», БАТАРЕЙКИ, ПАТРОНИ','gold');
    IB.AUDIO.sfx('mission');IB.SYS.save();
  };
  IB.Q2.turnInShroom=function(){
    const st=state();
    if(st.shTurn)return;
    if(!IB.hasItem('shroom',3)){IB.toast('ТРЕБА 3 ГРИБИ «ХВОЙНИК»','red');return;}
    IB.takeItem('shroom',3);
    st.shTurn=1;
    IB.addItem('medkit',2);IB.addItem('battery',2);IB.addItem('ammo',10);
    IB.banner('КВЕСТ «ГРИБНИК» ВИКОНАНО');
    IB.toast('НАГОРОДА: 2×АПТЕЧКА, 2×БАТАРЕЙКА, ПАТРОНИ ×10 • РЕЦЕПТ ВІДВАРУ У МАКАРА','gold');
    IB.AUDIO.sfx('mission');IB.SYS.save();
  };
})();
