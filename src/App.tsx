import { useMemo, useState } from "react";
import { Flame, Search, ChevronDown, Swords, Skull, Users, Clock, Trophy, ShieldOff, Wind, Zap, Heart, Sparkles, Menu, X, Monitor, Gamepad2, Keyboard, Gauge, Cloud, Award } from "lucide-react";
import heroAghori from "./assets/4f8864f039404a46-image_979f3c58e7d1.webp";
import bhuLokaArt from "./assets/ccfbc25706e697a1-image_5882f17affe4.webp";
import pretaLokaArt from "./assets/d3f473f9a1925f1d-image_88aec1162298.webp";
import smashanaLokaArt from "./assets/fb9fbbe39526f175-image_b70bd11f6b3f.webp";
import patalaLokaArt from "./assets/039e83504a85bc01-image_7c20b8152e6d.webp";
import asuraLokaArt from "./assets/ac8e40947173cfd8-image_9b8ef80f3048.webp";
import andhakaArt from "./assets/5b130eff0dc72aa5-image_c3cccbdbff33.webp";

type Stage = [number, string, string];
type Arc = { id:string; num:string; name:string; range:string; color:string; theme:string; faction:string; unlock:string; stages:Stage[] };

const ARCS: Arc[] = [
{id:"bhu",num:"ARC 1",name:"Bhu Loka",range:"Stages 1–14",color:"#f97316",theme:"Burning Kashi, Ganga ghats, possessed temples and villages of the dead. The mortal world after the Smashana gate falls.",faction:"Rakshasa occupation force · Pisacha packs · Vetala · possessed tantriks",unlock:"Trishul (broken) · Damru Shockwave · Guru Skull recovered at Stage 9",stages:[
[1,"Kashi Smashana","Vetala on Pyre"],[2,"Ganga Ghat","Rakshasa Boat Captain"],[3,"Kashi Streets","Pisacha Pack Leader"],[4,"Old Shiva Temple","Possessed Tantrik — Boss"],[5,"Village of the Dead","Village Chief Possessed"],[6,"Banyan Forest","Banyan Vetala King"],[7,"Ujjain Road","Rakshasa Senapati"],[8,"Mahakal Temple Outer Court","Kapalika Captain"],[9,"Mahakal Sanctum","Rakshasa General, Guru Skull Thief — Boss"],[10,"Burning Fields","Agni Pisacha"],[11,"Kamakhya Hill Path","Yogini Trap Keeper"],[12,"Kamakhya Temple","Dakini Possessed Priestess — Boss"],[13,"River of Blood Bridge","Twin Rakshasa Brothers"],[14,"Preta Gate Smashana Pit","Blind Rakshasa Raja — Arc Boss"]]},
{id:"preta",num:"ARC 2",name:"Preta Loka",range:"Stages 15–26",color:"#a3a380",theme:"The hungry dead, the Vaitarani river, burning archives and Yama's court under Asura occupation.",faction:"Hungry Pretas · Danava wardens · corrupted scribes · fallen Yamaduta",unlock:"Yamaduta (playable) at Stage 22 · Kapala throw",stages:[
[15,"Fall Into Preta Loka","Hungry Preta Giant"],[16,"Vaitarani River","Danava Boat Warden"],[17,"Road of Karma","Karma Mirror Preta"],[18,"Chitragupta Burning Archive","Corrupted Scribe Raja — Boss"],[19,"Preta City Lower Town","Preta City Guard Captain"],[20,"Preta City Market of Memories","Sister Preta"],[21,"Yamaduta Prison","Asura Jailer"],[22,"Hall of Chains","Fallen Yamaduta Leader — Boss · Unlock: Yamaduta"],[23,"Court of Yama Outer Gate","Preta Army Commander"],[24,"Court of Yama Inner Hall","Asura Judge"],[25,"Throne of the Dead","Preta Raja — Boss"],[26,"Yama's Return","Hero's Preta Shadow — Arc Boss"]]},
{id:"smashana",num:"ARC 3",name:"Smashana Loka",range:"Stages 27–39",color:"#e11d48",theme:"A sky of ash, forests of hanging skulls, Dakini courts and Kapalika war camps.",faction:"Kapalika cult · Yogini trap-keepers · Vetala of ash · Dakini champions",unlock:"Bhairava Form at Stage 34 · Dakini (playable) at Stage 38",stages:[
[27,"Sky of Smashana","Dakini Scout Captain"],[28,"Forest of Hanging Skulls","Kapalika Trap Master"],[29,"Yogini Village Burning","Kapalika Fire Guru"],[30,"River of Ash","Vetala King of Ash — Boss"],[31,"Dakini Queen's Court","3 Dakini Champions"],[32,"Prison of Tantra","Kapalika Woman — First Fight"],[33,"Smashana Mountain","Yogini Storm Keeper"],[34,"Temple of Bhairava","False Bhairava Kapalika — Boss · Unlock: Bhairava Form"],[35,"Dakini War Front","Kapalika War General"],[36,"Sky Bridge to Patala","Asura Bridge Commander"],[37,"Yogini Queen's Sacrifice","Ritual Kapalika Twins"],[38,"Dakini Queen Boss Fight","Dakini Queen — Boss · Unlock: Dakini"],[39,"Gate of Bones","Kapalika Woman — Second Fight · Arc Boss"]]},
{id:"patala",num:"ARC 4",name:"Patala Loka",range:"Stages 40–54",color:"#22c55e",theme:"Poison lakes, Naga kingdoms, Danava mines and Maya Asura's forge and hall of illusions.",faction:"Takshaka Naga clan · Danava overseers · Maya Asura constructs",unlock:"Second trishul prong at Stage 46 · Naga Warrior (playable) at Stage 50",stages:[
[40,"Patala Entrance Poison Lake","Naga Lake Guard"],[41,"Naga Village Vasuki Clan","Takshaka Raider Captain"],[42,"Serpent Forest","Giant Serpent Mother"],[43,"Takshaka Fortress Outer","Takshaka General — Boss"],[44,"Danava Mines","Asura Mine Overseer"],[45,"Forge of Patala Lower","Forge Rakshasa Smith"],[46,"Forge of Patala Upper","Maya Asura Guardian Golem — Boss · Second Prong"],[47,"Maya Asura Palace","Illusion Guru"],[48,"Hall of Illusions","Maya Asura — Boss"],[49,"Naga Capital Takshaka Throne","Takshaka Prince"],[50,"Poison Throne Room","Takshaka Raja — Boss · Unlock: Naga Warrior"],[51,"Danava Slave Revolt","Danava Slave King"],[52,"Bridge to Meru","Asura Bridge Senapati"],[53,"Patala Gate City","Rakshasa City Raja"],[54,"Gate to Asura Loka","Hiranyaksha Echo — Arc Boss"]]},
{id:"asura",num:"ARC 5",name:"Asura Loka",range:"Stages 55–68",color:"#d4a017",theme:"Hiranyapura, the golden city — Raktabija blood-temples, civil war streets and twin-king thrones.",faction:"Asura Sangha legions · Raktabija clones · Shumbha & Nishumbha houses",unlock:"Third trishul prong at Stage 61 · Full trishul restored",stages:[
[55,"Golden Sky Bridge","Asura Sky Captain"],[56,"Hiranyapura Outer Wall","Wall Commander Rakshasa"],[57,"Golden Streets Lower City","Raktabija Clone Captain"],[58,"Market of Asuras","Soul Merchant Asura"],[59,"Rakshasa Raja Palace","Rakshasa Raja — Boss"],[60,"Chanda-Munda Fort","Chanda and Munda"],[61,"Blood Temple of Raktabija","Raktabija's Son — Boss · Third Prong"],[62,"Asura Civil War Streets","Shumbha General and Nishumbha General"],[63,"Mahishasura Arena","Mahishasura Heir — Boss"],[64,"Golden Palace Outer Court","Palace Guard Twins"],[65,"Throne Hall of Twin Kings","Shumbha Son + Nishumbha Son — Boss"],[66,"Falling Hiranyapura","Kapalika Woman — Third Fight"],[67,"Crater of Golden City","Surrendered Asura Champion"],[68,"Throne Below Throne","Andhaka's Herald, Blind Asura — Arc Boss"]]},
{id:"andhaka",num:"ARC 6",name:"Andhaka Loka",range:"Stages 69–78",color:"#8b5cf6",theme:"Darkness below the golden city. Echoes of dead Asura kings guard the Gate of Kailasa.",faction:"Blind Pisacha · echoes of Mahishasura, Hiranyakashipu, Raktabija, Shumbha · Andhaka priests",unlock:"Kapalika Woman (playable) at Stage 74 · Final mirror boss at Stage 78",stages:[
[69,"Descent Into Darkness","Blind Pisacha King"],[70,"Hall of Dead Kings","Mahishasura Echo"],[71,"Pride of Hiranyakashipu","Hiranyakashipu Echo — Boss"],[72,"Blood of Raktabija","Raktabija Echo"],[73,"Lust of Shumbha","Shumbha Echo — Boss"],[74,"Kapalika Woman's Choice","Kapalika Woman — Final Fight Boss · Unlock: Kapalika"],[75,"Army of All Lokas","Andhaka Senapati"],[76,"Gate of Kailasa","Blind Asura Priests"],[77,"Andhaka First Form","Andhaka Giant Form — Boss"],[78,"Andhaka Mirror Form","FINAL BOSS: Andhaka Bhairava — 3 Phases"]]}
];

const FIGHTERS=[
{name:"The Aghori",role:"Balanced · Starter",icon:Flame,color:"#f97316",desc:"Lean, ash-smeared, rudraksha mala, broken trishul, no shield. The hero of Kashi. Even light/heavy strings, trishul throw and damru shockwave. Best first clear and co-op anchor.",stats:[["Power",70],["Speed",65],["Crowd",60],["Air",50]]},
{name:"Yamaduta",role:"Chain Crowd Control · Unlock Arc 2, Stage 22",icon:Users,color:"#a3a380",desc:"Yama's fallen enforcer, freed in the Hall of Chains. Chain sweeps pull whole packs into one kill zone; weak single-target damage, unmatched room control.",stats:[["Power",55],["Speed",60],["Crowd",95],["Air",45]]},
{name:"Dakini",role:"Air / Fast · Unlock Arc 3, Stage 38",icon:Wind,color:"#e11d48",desc:"Sky-dancer of Smashana Loka. Double jump, air juggles, dive attacks. Fragile on the ground, untouchable above it.",stats:[["Power",60],["Speed",95],["Crowd",55],["Air",100]]},
{name:"Naga Warrior",role:"Spear / Poison · Unlock Arc 4, Stage 50",icon:Zap,color:"#22c55e",desc:"Vasuki-clan spearman. Long reach, poison stacking, coiled counter stance. Melts bosses over time, struggles when surrounded.",stats:[["Power",75],["Speed",55],["Crowd",50],["Air",40]]},
{name:"Kapalika Woman",role:"Tantra / Heavy · Unlock Final Arc, Stage 74",icon:Skull,color:"#8b5cf6",desc:"Rival across four fights, ally at the end. Slow kapala slams, tantra sigils, huge Bhairava-form uptime. The NG+ powerhouse.",stats:[["Power",100],["Speed",40],["Crowd",80],["Air",35]]},
];

const NAV=[["overview","Overview"],["story","Story"],["loop","Core Loop"],["combat","Combat"],["fighters","Fighters"],["stages","All 78 Stages"],["enemies","Enemy Factions"],["progression","Progression"],["coop","Co-op & Replay"],["art","Art & Audio"],["pc","PC & Steam"],["production","Production"]];

const ARC_ART:Record<string,{src:string;alt:string;title:string;caption:string}>={
  bhu:{src:bhuLokaArt,alt:"Concept art of Bhu Loka — the burning Kashi Smashana on the Ganga ghats",title:"Concept Art — Bhu Loka",caption:"Kashi Smashana · Stages 1–14"},
  preta:{src:pretaLokaArt,alt:"Concept art of Preta Loka — Yamaloka, the realm of the hungry dead",title:"Concept Art — Preta Loka",caption:"Yamaloka · Stages 15–26"},
  smashana:{src:smashanaLokaArt,alt:"Concept art of Smashana Loka — Dakini flying over floating cremation grounds",title:"Concept Art — Smashana Loka",caption:"Dakini sky-court · Stages 27–39"},
  patala:{src:patalaLokaArt,alt:"Concept art of Patala Loka — the Naga kingdom beneath the earth",title:"Concept Art — Patala Loka",caption:"Naga kingdom · Stages 40–54"},
  asura:{src:asuraLokaArt,alt:"Concept art of Asura Loka — Hiranyapura, the golden city of the Asuras",title:"Concept Art — Asura Loka",caption:"Hiranyapura · Stages 55–68"},
  andhaka:{src:andhakaArt,alt:"Concept art of Andhaka, the blind Asura final boss, in Andhaka Loka",title:"Concept Art — Andhaka Loka",caption:"Andhaka, the blind Asura · Stages 69–78"},
};

function ConceptArt({src,alt,title,caption,ratio="aspect-[16/9] sm:aspect-[21/10]",imgClassName="object-center"}:{src:string;alt:string;title:string;caption:string;ratio?:string;imgClassName?:string}){
  return <figure className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
    <div className={`relative w-full ${ratio}`}>
      <img src={src} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}/>
      <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[11px] font-bold tracking-[.2em] text-[var(--gold2)] backdrop-blur">CONCEPT ART</span>
    </div>
    <figcaption className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <span className="font-display font-bold text-[var(--gold2)]">{title}</span>
      <span className="text-xs text-[var(--ash)]">{caption}</span>
    </figcaption>
  </figure>;
}

function Trishul({size=44}:{size?:number}){
  return <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 4v42M32 4c-3 6-3 12 0 18 3-6 3-12 0-18ZM14 10c0 12 6 20 18 22M50 10c0 12-6 20-18 22M14 10l-3-6M50 10l3-6M26 46h12M32 46v14" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="32" cy="40" r="3" fill="var(--fire)"/></svg>;
}
function H({children,sub}:{children:React.ReactNode;sub?:string}){
  return <div className="mb-5"><div className="flex items-center gap-3"><span className="h-px flex-1 bg-[var(--line)]"/><Flame size={16} className="text-[var(--fire)]"/><span className="h-px flex-1 bg-[var(--line)]"/></div>
  <h2 className="font-display text-center text-3xl sm:text-4xl font-bold tracking-wide mt-3 text-[var(--text)]">{children}</h2>
  {sub&&<p className="text-center text-[var(--ash)] mt-2 max-w-2xl mx-auto text-sm leading-relaxed">{sub}</p>}</div>;
}
function Card({title,children}:{title:string;children:React.ReactNode}){
  return <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5"><h3 className="font-display font-bold text-lg text-[var(--gold2)] mb-2">{title}</h3><div className="text-sm leading-relaxed text-[var(--ash2)] space-y-2">{children}</div></div>;
}

export default function App(){
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("all");
  const [open,setOpen]=useState<Record<string,boolean>>({bhu:true,preta:true,smashana:true,patala:true,asura:true,andhaka:true});
  const [selected,setSelected]=useState<{arc:Arc;stage:Stage}|null>(null);
  const [fighter,setFighter]=useState(0);
  const [menu,setMenu]=useState(false);

  const q=query.trim().toLowerCase();
  const visibleArcs=useMemo(()=>ARCS.filter(a=>filter==="all"||a.id===filter).map(a=>({...a,stages:a.stages.filter(s=>!q||`${s[0]} ${s[1]} ${s[2]} ${a.name}`.toLowerCase().includes(q))})).filter(a=>a.stages.length>0),[q,filter]);
  const matchCount=visibleArcs.reduce((n,a)=>n+a.stages.length,0);
  const isBoss=(b:string)=>/boss|final/i.test(b);
  const F=FIGHTERS[fighter];

  return (
  <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]" style={{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)"}}>
    {/* Mobile top bar */}
    <header data-safe-area-sticky-top className="no-print lg:hidden sticky z-40 bg-[#0c0a09]/95 backdrop-blur border-b border-[var(--line)] px-4 py-3 flex items-center justify-between" style={{top:"var(--safe-area-inset-top)"}}>
      <span className="font-display font-black tracking-widest text-[var(--gold2)]">BHAIRAVA</span>
      <button aria-label="Toggle navigation" onClick={()=>setMenu(!menu)} className="p-2 rounded-lg border border-[var(--line)]">{menu?<X size={20}/>:<Menu size={20}/>}</button>
    </header>
    {menu&&<nav className="no-print lg:hidden bg-[var(--bg2)] border-b border-[var(--line)] px-4 py-3 grid grid-cols-2 gap-2">{NAV.map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)} className="text-sm py-2 px-3 rounded-lg bg-[var(--surface)] border border-[var(--line)]">{label}</a>)}</nav>}

    <div className="lg:flex max-w-[1400px] mx-auto">
      {/* Sidebar */}
      <aside className="no-print hidden lg:block w-64 shrink-0">
        <div className="sticky h-screen overflow-y-auto px-6 py-8 border-r border-[var(--line)]" style={{top:"var(--safe-area-inset-top)"}}>
          <div className="flex flex-col items-center text-center mb-8"><Trishul size={56}/><p className="font-display font-black tracking-[.25em] mt-3">BHAIRAVA</p><p className="text-xs text-[var(--ash)] mt-1">Blood of the Smashana<br/>Game Design Document v1.1<br/><span className="text-[var(--gold2)] font-semibold">PC only · Steam</span></p></div>
          <nav className="space-y-1">{NAV.map(([id,label])=><a key={id} href={`#${id}`} className="block px-3 py-2 rounded-lg text-sm text-[var(--ash2)] hover:bg-[var(--surface)] hover:text-[var(--gold2)]">{label}</a>)}</nav>
          <div className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-xs leading-relaxed text-[var(--ash)]">
            <p className="text-[var(--gold2)] font-semibold mb-1">Single-file build</p>
            This GDD ships as one self-contained page with concept art embedded — drop it on GitHub Pages as <span className="text-[var(--text)]">index.html</span> and share the link. The game itself is a PC / Steam release.
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 px-4 sm:px-8 py-8 sm:py-12 space-y-20">
        {/* HERO */}
        <section id="overview" className="pt-2">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
            <div className="text-center lg:text-left">
              <div className="flex justify-center lg:justify-start"><Trishul size={64}/></div>
              <p className="text-xs tracking-[.35em] text-[var(--fire)] font-semibold mt-4">GAME DESIGN DOCUMENT · PC ONLY</p>
              <h1 className="font-display font-black leading-none mt-3" style={{fontSize:"clamp(2.6rem,8vw,5.2rem)"}}>BHAIRAVA</h1>
              <p className="font-display text-xl sm:text-2xl tracking-[.2em] text-[var(--gold)] mt-2">BLOOD OF THE SMASHANA</p>
              <p className="max-w-2xl mx-auto lg:mx-0 mt-5 text-[var(--ash2)] leading-relaxed">A Hindu mythology beat 'em up for PC. One ash-smeared Aghori descends through six lokas — from burning Kashi to the darkness below the golden city — recovering the prongs of Bhairava's trishul before Andhaka uses them to tear open the Gate of Kailasa.</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-6">
                {["PC · STEAM","KEYBOARD + MOUSE","CONTROLLER","60–120 FPS","ULTRAWIDE 21:9 / 32:9"].map(p=>(
                  <span key={p} className="rounded-full border border-[var(--gold)]/60 bg-[var(--surface)] px-3.5 py-1.5 text-[11px] font-bold tracking-[.15em] text-[var(--gold2)]">{p}</span>))}
              </div>
            </div>
            <ConceptArt src={heroAghori} alt="Concept art of the Hero Aghori Warrior holding his trishul in the burning Smashana" title="The Aghori — Hero" caption="Ash, rudraksha, broken trishul, no shield" ratio="aspect-[4/5] max-h-[640px]" imgClassName="object-[50%_15%]"/>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mt-8 text-left">
            {[[Swords,"78","Stages"],[Skull,"22","Bosses"],[Flame,"40+","Mini-bosses"],[Users,"5","Playable fighters"],[Clock,"35–42h","Main story"],[Trophy,"48h","Completion"]].map(([Icon,v,l]:any)=>(
              <div key={l} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4"><Icon size={18} className="text-[var(--fire)]"/><p className="font-display text-2xl font-black mt-2">{v}</p><p className="text-xs text-[var(--ash)]">{l}</p></div>))}
          </div>
          <div className="grid sm:grid-cols-3 gap-3 mt-3 text-left">
            <Card title="Genre">Beat 'em up · linear loka descent · stage-based brawling with boss gates. 30–48 hours depending on completion.</Card>
            <Card title="Platform — PC Only">Steam release for Windows PC. High-end stylized 3D, keyboard + mouse and full controller support, 60–120 FPS targets and ultrawide (21:9 / 32:9) support. Not a mobile game; no touch controls.</Card>
            <Card title="Structure">6 arcs · 6 lokas · co-op ready (2P drop-in, Steam Remote Play Together) · New Game+ with the full roster from Stage 1.</Card>
          </div>
        </section>

        {/* STORY */}
        <section id="story"><H sub="The Smashana gate has fallen. What was kept dead is now an army.">Story</H>
          <div className="grid md:grid-cols-2 gap-3">
            <Card title="The Fall">The gate of the Kashi Smashana — the cremation ground where the dead are released — collapses in a single night. A Rakshasa army pours through and occupies Bhu Loka. Temples are possessed, villages emptied, the Ganga runs with funeral boats that never land.</Card>
            <Card title="The Theft">The hero is a lean Aghori warrior: ash-smeared, rudraksha at his throat, trishul in hand, no shield — he has never needed one. His only companion is his Guru's skull, which speaks, mocks and remembers. In the Mahakal Sanctum the Rakshasa General steals the skull. Silence, for the first time in years.</Card>
            <Card title="The Enemy">Behind the occupation stands the Asura Sangha, ruled by Andhaka, the blind Asura. His priests have split Bhairava's trishul into its three prongs and scattered them through the lokas. Reunited and driven into the Gate of Kailasa, the trishul becomes a key — and Kailasa's guardian becomes a door.</Card>
            <Card title="The Descent">So the Aghori goes down: Preta Loka, Smashana Loka, Patala, the golden Asura city, and the darkness beneath it. Each loka returns a prong, a fighter, or an army. Yamaduta, Dakini, Naga and finally the Kapalika Woman who hunted him join the descent.</Card>
            <Card title="The Mirror">At the Gate of Kailasa, Andhaka does not fight as a giant. He fights as Bhairava — the hero's own form, perfected and emptied of mercy. The final boss is a mirror: every move the player mastered, used against them across three phases.</Card>
            <Card title="Ending — Return to Kashi">A walk stage, no enemies. Dawn on the ghats. The Guru skull is set back on its pyre stone, the trishul planted at the rebuilt gate. The hero does not ascend, rule or rest. He becomes the gatekeeper of Kashi — the thing the dead see last, and the thing that waits for whatever comes next.</Card>
          </div>
        </section>

        {/* CORE LOOP */}
        <section id="loop"><H>Core Loop</H>
          <div className="flex flex-wrap items-stretch gap-2 justify-center">
            {["Enter stage","Clear arenas","Mini-boss / Boss gate","Earn ash & rudraksha","Upgrade tantra tree","Unlock fighter / prong","Descend deeper"].map((s,i)=>(
              <div key={s} className="flex items-center gap-2"><span className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm font-medium"><span className="text-[var(--fire)] font-display font-bold mr-2">{i+1}</span>{s}</span>{i<6&&<span className="text-[var(--gold)]">→</span>}</div>))}
          </div>
          <div className="grid sm:grid-cols-3 gap-3 mt-4">
            <Card title="Minute to minute">Arena brawling: light/heavy strings, launches, juggles, trishul throw-and-recall, damru shockwave to break surrounds. Style rank (Ash → Ember → Pyre → Bhairava) rewards variety, not repetition.</Card>
            <Card title="Stage to stage">Linear descent with optional side pyres (challenge arenas), hidden rudraksha beads, and Guru Skull memory fragments that retell the fall of the gate.</Card>
            <Card title="Arc to arc">Each loka ends with an arc boss, a new fighter or prong, and a visible change: an army grows behind you — Preta, Dakini, Naga, Danava, surrendered Asura.</Card>
          </div>
        </section>

        {/* COMBAT */}
        <section id="combat"><H sub="No shield. No block button. Position, aggression and the damru are your defence.">Combat System</H>
          <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
            <table className="w-full text-sm min-w-[560px]">
              <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 font-display text-[var(--gold2)]">Move</th><th className="p-3 font-display text-[var(--gold2)]">Input</th><th className="p-3 font-display text-[var(--gold2)]">Function</th></tr></thead>
              <tbody className="[&_td]:p-3 [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
                {[["Light string","Left mouse / X ×4","Fast trishul strikes; 4th hit launches. Cancels into throw or damru."],
                  ["Heavy string","Right mouse / Y ×3","Slow prong slams; guard-breaks Rakshasa shields, crumples mini-bosses."],
                  ["Trishul throw","F / RT (hold to aim)","Throw-and-recall, mouse-aimed. Pins one enemy, hits twice (out and back). Each recovered prong adds a projectile fork."],
                  ["Damru shockwave","Q / LB","Radial knockback + brief slow. The only defensive tool — long cooldown, resets on kill streaks."],
                  ["Kapala","R / RB · unlock Arc 2","Skull bomb / soul drain. Spends collected souls for AoE or health."],
                  ["Bhairava Form","V / LT + RT · unlock Stage 34","Meter transformation: fire trails, uninterruptible strings, trishul becomes a storm. Ends in a screen-clearing tandava slam."],
                  ["Dodge / Ash-step","Shift + WASD / B + stick","Ash dissolve reposition with i-frames. No blocking — move or burn."]].map(r=>(
                  <tr key={r[0]}><td className="font-semibold text-[var(--text)]">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[var(--ash)] mt-3 flex gap-2"><ShieldOff size={16} className="text-[var(--fire)] shrink-0 mt-0.5"/> Design rule: every enemy attack is dodgeable or interruptible. Difficulty comes from composition — shield Rakshasa + Pisacha pack + ranged Yogini — never from undodgeable damage.</p>
        </section>

        {/* FIGHTERS */}
        <section id="fighters"><H sub="Five fighters, unlocked across the descent. Click a fighter to inspect.">Playable Fighters</H>
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {FIGHTERS.map((f,i)=><button key={f.name} onClick={()=>setFighter(i)} className={`px-4 py-2 rounded-full border text-sm font-medium transition ${i===fighter?"bg-[var(--fire)] border-[var(--fire)] text-white":"border-[var(--line)] bg-[var(--surface)] text-[var(--ash2)]"}`}>{f.name}</button>)}
          </div>
          {fighter===0&&<div className="mb-4"><ConceptArt src={heroAghori} alt="Concept art of the Hero Aghori Warrior, the starting playable fighter" title="Concept Art — The Aghori" caption="Starter fighter · ash-smeared, rudraksha mala, damru at his waist" ratio="aspect-[16/10] sm:aspect-[21/9]" imgClassName="object-[50%_18%]"/></div>}
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 grid md:grid-cols-2 gap-6">
            <div>
              <F.icon size={40} style={{color:F.color}}/>
              <h3 className="font-display text-3xl font-black mt-3">{F.name}</h3>
              <p className="text-sm font-semibold mt-1" style={{color:F.color}}>{F.role}</p>
              <p className="text-[var(--ash2)] leading-relaxed mt-3 text-sm">{F.desc}</p>
            </div>
            <div className="space-y-3 self-center">
              {F.stats.map(([label,v])=>(
                <div key={label as string}><div className="flex justify-between text-xs mb-1"><span className="text-[var(--ash)]">{label}</span><span className="font-semibold">{v}</span></div>
                <div className="h-2 rounded-full bg-black/50 overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{width:`${v}%`,background:F.color}}/></div></div>))}
            </div>
          </div>
        </section>

        {/* STAGES */}
        <section id="stages"><H sub="Every stage, every loka, with concept art for each loka. Search by stage, boss or number — or filter by loka. Click a stage for its gatekeeper.">All 78 Stages</H>
          <div className="no-print flex flex-col sm:flex-row gap-3 mb-4">
            <label className="flex items-center gap-2 flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
              <Search size={18} className="text-[var(--ash)] shrink-0"/>
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search stages or bosses… e.g. Raktabija, 61, Dakini" className="bg-transparent outline-none w-full text-sm placeholder:text-[var(--ash)]"/>
              {query&&<button onClick={()=>setQuery("")} aria-label="Clear search" className="text-[var(--ash)]"><X size={16}/></button>}
            </label>
            <div className="flex gap-2">
              <button onClick={()=>setOpen(Object.fromEntries(ARCS.map(a=>[a.id,true])))} className="px-4 py-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-sm">Expand all</button>
              <button onClick={()=>setOpen({})} className="px-4 py-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-sm">Collapse</button>
            </div>
          </div>
          <div className="no-print flex flex-wrap gap-2 mb-3">
            {[{id:"all",name:"All Lokas"},...ARCS].map(a=>(
              <button key={a.id} onClick={()=>setFilter(a.id)} className={`px-3.5 py-1.5 rounded-full border text-sm transition ${filter===a.id?"bg-[var(--gold)] border-[var(--gold)] text-black font-semibold":"border-[var(--line)] bg-[var(--surface)] text-[var(--ash2)]"}`}>{a.name}</button>))}
          </div>
          <p className="text-xs text-[var(--ash)] mb-4">Showing {matchCount} of 78 stages{query?` matching “${query}”`:""}. <span className="text-[var(--gold2)]">◆ Boss</span> · <span>◇ Mini-boss / gatekeeper</span></p>

          {visibleArcs.length===0&&<p className="text-center text-[var(--ash)] py-10">No stage matches that search.</p>}
          <div className="space-y-4">
            {visibleArcs.map(arc=>(
              <div key={arc.id} className="rounded-2xl border border-[var(--line)] bg-[var(--bg2)] overflow-hidden">
                <button onClick={()=>setOpen(o=>({...o,[arc.id]:!o[arc.id]}))} className="w-full text-left p-5 flex items-start gap-4">
                  <span className="w-2 self-stretch rounded-full shrink-0" style={{background:arc.color}}/>
                  <span className="flex-1 min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-3"><span className="text-xs tracking-[.25em] font-bold" style={{color:arc.color}}>{arc.num}</span>
                    <span className="font-display text-2xl font-black">{arc.name}</span>
                    <span className="text-xs text-[var(--ash)]">{arc.range} · {arc.stages.length} shown</span></span>
                    <span className="block text-sm text-[var(--ash2)] mt-1.5 leading-relaxed">{arc.theme}</span>
                    <span className="block text-xs text-[var(--ash)] mt-1.5"><b className="text-[var(--ash2)]">Faction:</b> {arc.faction} &nbsp;·&nbsp; <b className="text-[var(--gold2)]">Unlock:</b> {arc.unlock}</span>
                  </span>
                  <ChevronDown size={20} className={`shrink-0 mt-1 transition-transform ${open[arc.id]||q?"rotate-180":""}`}/>
                </button>
                {(open[arc.id]||q)&&(
                  <div className="px-3 pb-3 sm:px-5 sm:pb-5">
                    {ARC_ART[arc.id]&&<div className="mb-3"><ConceptArt {...ARC_ART[arc.id]}/></div>}
                    <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
                      <table className="w-full text-sm min-w-[520px]">
                        <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 w-14">#</th><th className="p-3">Stage</th><th className="p-3">Gatekeeper</th><th className="p-3 w-28">Type</th></tr></thead>
                        <tbody>
                          {arc.stages.map(s=>(
                            <tr key={s[0]} onClick={()=>setSelected({arc,stage:s})} className={`border-t border-[var(--line)] cursor-pointer hover:bg-[var(--surface)] ${selected?.stage[0]===s[0]?"bg-[var(--surface2)]":""}`}>
                              <td className="p-3 font-display font-bold" style={{color:arc.color}}>{s[0]}</td>
                              <td className="p-3 font-medium">{s[1]}</td>
                              <td className="p-3 text-[var(--ash2)]">{s[2]}</td>
                              <td className="p-3">{isBoss(s[2])?<span className="text-[var(--gold2)] text-xs font-bold">◆ BOSS</span>:<span className="text-[var(--ash)] text-xs">◇ Mini-boss</span>}</td>
                            </tr>))}
                        </tbody>
                      </table>
                    </div>
                  </div>)}
              </div>))}
          </div>

          {selected&&(
            <div className="mt-4 rounded-2xl border p-5 bg-[var(--surface)]" style={{borderColor:selected.arc.color}}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs tracking-[.25em] font-bold" style={{color:selected.arc.color}}>{selected.arc.num} · {selected.arc.name.toUpperCase()} · STAGE {selected.stage[0]} / 78</p>
                  <h3 className="font-display text-2xl font-black mt-1">{selected.stage[1]}</h3>
                  <p className="text-sm text-[var(--ash2)] mt-2">Gatekeeper: <b className="text-[var(--text)]">{selected.stage[2]}</b> · {isBoss(selected.stage[2])?"Boss gate — arena locks, health bar, phase change at 50%.":"Mini-boss gate — elite enemy with adds; clear to open the descent path."}</p>
                  <p className="text-sm text-[var(--ash)] mt-1">{selected.arc.theme}</p>
                </div>
                <button onClick={()=>setSelected(null)} aria-label="Close stage detail" className="p-2 rounded-lg border border-[var(--line)] shrink-0"><X size={16}/></button>
              </div>
            </div>)}
          <div className="mt-8">
            <H sub="Stage 78 · Andhaka Loka · three phases. He does not fight as a giant — he fights as you.">Final Boss — Andhaka Bhairava</H>
            <ConceptArt src={andhakaArt} alt="Concept art of Andhaka, the blind Asura final boss" title="Concept Art — Andhaka, Final Boss" caption="The blind Asura at the Gate of Kailasa · Stage 78" ratio="aspect-[16/10] sm:aspect-[21/9]"/>
            <div className="grid sm:grid-cols-3 gap-3 mt-3">
              <Card title="Phase 1 — The Giant">Andhaka's true form: arena-wide slams, darkness waves lit only by your fire, blind priests chanting buffs from the gate steps. Break the priests or fight a god at full strength.</Card>
              <Card title="Phase 2 — The Mirror">He takes Bhairava Form — your form. Your light string, your trishul throw, your damru, your ash-step, all faster. The fight reads your most-used moves from the whole run and weights his AI toward countering them.</Card>
              <Card title="Phase 3 — The Gate">At 25% he drives the reunited trishul toward the Gate of Kailasa and the arena begins to tear. No new mechanics — every system at once, both fighters burning, until one of you stops.</Card>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-[var(--gold)] bg-[var(--surface)] p-5 text-center">
            <p className="font-display font-bold text-[var(--gold2)]">ENDING — RETURN TO KASHI</p>
            <p className="text-sm text-[var(--ash2)] mt-1">After Stage 78: a walk stage through dawn-lit Kashi. No enemies. The gate is rebuilt, the skull restored, the gatekeeper takes his seat.</p>
          </div>
        </section>

        {/* ENEMIES */}
        <section id="enemies"><H>Enemy Factions by Loka</H>
          <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
            <table className="w-full text-sm min-w-[620px]">
              <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 font-display text-[var(--gold2)]">Loka</th><th className="p-3 font-display text-[var(--gold2)]">Faction</th><th className="p-3 font-display text-[var(--gold2)]">Signature behaviour</th></tr></thead>
              <tbody className="[&_td]:p-3 [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
                {[["Bhu Loka","Rakshasa occupation · Pisacha · Vetala","Shield walls, pack rushes, pyre ambushes. Teaches throw + damru."],
                  ["Preta Loka","Hungry Pretas · Danava wardens","Soul-drain grabs, karma mirrors that copy your last combo."],
                  ["Smashana Loka","Kapalika cult · Yogini · Dakini","Trap arenas, sky dives, ritual circles that buff enemies."],
                  ["Patala Loka","Takshaka Naga · Maya Asura constructs","Poison pools, illusions, golem armour that needs heavy breaks."],
                  ["Asura Loka","Asura Sangha · Raktabija clones","Clones split on death — burn the blood before it stands up."],
                  ["Andhaka Loka","Blind priests · echoes of dead kings","Darkness arenas lit by your fire; echo bosses remix old fights."]].map(r=>(
                  <tr key={r[0]}><td className="font-semibold text-[var(--text)]">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>))}
              </tbody>
            </table>
          </div>
        </section>

        {/* PROGRESSION */}
        <section id="progression"><H>Progression</H>
          <div className="grid sm:grid-cols-3 gap-3">
            <Card title="Ash & Rudraksha">Ash (common) buys moves and health. Rudraksha beads (hidden, 108 total) unlock tantra-tree capstones — one full mala for completionists.</Card>
            <Card title="Tantra Tree">Three branches per fighter: Trishul (damage/throw), Damru (control/cooldown), Kapala (soul economy). Respec free at any pyre shrine.</Card>
            <Card title="Prongs as Power">Each recovered prong is a permanent moveset upgrade: forked throw (46), storm recall (61), full trishul + Bhairava Form mastery (78).</Card>
          </div>
        </section>

        {/* COOP / REPLAY */}
        <section id="coop"><H>Co-op & Replay</H>
          <div className="grid sm:grid-cols-2 gap-3">
            <Card title="Co-op Ready (2P)"><Users size={16} className="inline text-[var(--fire)] mr-1"/> Drop-in second fighter from the unlocked roster; enemy count and boss health scale, never enemy damage. Shared ash, separate tantra trees. Guru Skull revives a fallen partner once per arena — at the cost of mocking them.</Card>
            <Card title="New Game+"><Sparkles size={16} className="inline text-[var(--gold2)] mr-1"/> Full roster and Bhairava Form from Stage 1, remixed enemy compositions, echo bosses in earlier lokas, Ashen difficulty (one damru charge, no soul healing). True ending scene for 108 rudraksha.</Card>
          </div>
        </section>

        {/* ART & AUDIO */}
        <section id="art"><H>Art & Audio</H>
          <div className="grid sm:grid-cols-2 gap-3">
            <Card title="Art Style">High-end stylized 3D built for PC displays, painterly lokas as in the concept art above: ash-grey Kashi against fire-orange pyres; Preta Loka in bone and dried-blood tones; Smashana Loka rose and black; Patala emerald poison-light; Hiranyapura gold that tarnishes as it falls; Andhaka Loka near-black, lit only by the player's fire. Dynamic fire lighting, volumetric ash and smoke, cloth and hair simulation on the hero's saffron wraps. Silhouette-first character design — every fighter readable across a crowded ultrawide arena.</Card>
            <Card title="Audio">Damru and dhol percussion driving combat tempo; tanpura drone under exploration; conch blasts for boss gates. Each loka has one signature instrument that drops out when its arc boss dies. The Guru Skull is fully voiced — dry, ancient, unimpressed.</Card>
          </div>
        </section>

        {/* PC & STEAM */}
        <section id="pc"><H sub="PC only. No mobile version, no touch controls — the descent is designed for a desk, a big display and a locked frame rate.">PC Technical Target & Steam</H>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-3">
            <Card title="Display"><Monitor size={16} className="inline text-[var(--fire)] mr-1"/> 1080p / 1440p / 4K, 16:9, 21:9 and 32:9 ultrawide with true Hor+ FOV (no stretched UI, no black bars). FOV slider, HUD safe-area scaling for ultrawide, HDR output.</Card>
            <Card title="Performance"><Gauge size={16} className="inline text-[var(--fire)] mr-1"/> 60 FPS floor on minimum spec, 120 FPS target on recommended. Uncapped frame rate option, DLSS / FSR / XeSS upscaling, frame-generation support, shader pre-compilation on first launch — no mid-boss stutter.</Card>
            <Card title="Graphics"><Flame size={16} className="inline text-[var(--fire)] mr-1"/> High-end stylized rendering: dynamic fire and pyre lighting, volumetric ash/smoke, cloth simulation, destructible arena props, optional ray-traced reflections on the Ganga and Hiranyapura's gold. Presets: Low / Medium / High / Ultra, every setting individually exposed.</Card>
            <Card title="Input"><Keyboard size={16} className="inline text-[var(--fire)] mr-1"/> Keyboard + mouse first-class (mouse-aimed trishul throw), full Xbox / PlayStation controller support with correct glyphs, complete rebinding for both, raw mouse input, sensitivity and invert-Y options.</Card>
          </div>

          <h3 className="font-display text-xl font-bold text-[var(--gold2)] mt-6 mb-3">Target PC Specs <span className="text-xs font-sans font-normal text-[var(--ash)]">(design targets — validate in profiling before publishing on Steam)</span></h3>
          <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
            <table className="w-full text-sm min-w-[620px]">
              <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 font-display text-[var(--gold2)]"></th><th className="p-3 font-display text-[var(--gold2)]">Minimum — 1080p / 60 FPS / Medium</th><th className="p-3 font-display text-[var(--gold2)]">Recommended — 1440p / 120 FPS / High · 4K / 60</th></tr></thead>
              <tbody className="[&_td]:p-3 [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
                {[["OS","Windows 10 64-bit","Windows 11 64-bit"],
                  ["CPU","Intel i5-10400 / Ryzen 5 3600","Intel i7-12700K / Ryzen 7 5800X"],
                  ["GPU","GTX 1660 Super / RX 5600 XT (6 GB)","RTX 4070 / RX 7800 XT (12 GB+)"],
                  ["RAM","16 GB","32 GB"],
                  ["Storage","40 GB SSD","40 GB NVMe SSD"]].map(r=>(
                  <tr key={r[0]}><td className="font-semibold text-[var(--text)]">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>))}
              </tbody>
            </table>
          </div>

          <h3 className="font-display text-xl font-bold text-[var(--gold2)] mt-8 mb-3">Steam Page Features</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <Card title="Store Page">Capsule art from the Aghori hero concept; trailer cut from the six loka reveals; screenshots per loka (the concept art in this GDD sets the target look). Feature list leads with: 78 stages · 5 fighters · 2P co-op · ultrawide · 120 FPS. Wishlist-first, demo for Steam Next Fest (Arc 1, Stages 1–14, ending on the Blind Rakshasa Raja).</Card>
            <Card title="Steamworks"><Cloud size={16} className="inline text-[var(--gold2)] mr-1"/> Cloud saves, <Award size={16} className="inline text-[var(--gold2)] mx-1"/> 60+ achievements (one per arc boss, 108 rudraksha, Ashen NG+ clear), Steam Remote Play Together for 2P co-op, leaderboards for NG+ clear time and style rank, trading cards from the loka concept art, full controller glyph support in the Steam Input API.</Card>
          </div>

          <h3 className="font-display text-xl font-bold text-[var(--gold2)] mt-8 mb-3"><Gamepad2 size={20} className="inline text-[var(--fire)] mr-2"/>Controller & Keyboard Layout</h3>
          <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
            <table className="w-full text-sm min-w-[620px]">
              <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 font-display text-[var(--gold2)]">Action</th><th className="p-3 font-display text-[var(--gold2)]">Keyboard + Mouse</th><th className="p-3 font-display text-[var(--gold2)]">Controller (Xbox layout)</th></tr></thead>
              <tbody className="[&_td]:p-3 [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
                {[["Move / Camera","WASD / Mouse","Left stick / Right stick"],
                  ["Light string","Left mouse","X"],
                  ["Heavy string","Right mouse","Y"],
                  ["Jump (Dakini: double jump)","Space","A"],
                  ["Dodge / Ash-step","Shift","B"],
                  ["Trishul throw (hold to aim)","F","RT"],
                  ["Damru shockwave","Q","LB"],
                  ["Kapala","R","RB"],
                  ["Bhairava Form","V","LT + RT"],
                  ["Lock-on","Tab / Middle mouse","R3 (right stick click)"],
                  ["Interact / co-op ping","E","D-pad ↑"],
                  ["Pause / Map of the descent","Esc / M","Menu / View"]].map(r=>(
                  <tr key={r[0]}><td className="font-semibold text-[var(--text)]">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[var(--ash)] mt-3">Every binding is remappable on both schemes. Vibration on damru and boss gates (toggleable), stick deadzone and mouse sensitivity sliders, and separate aim-assist strength for controller trishul throws.</p>
        </section>

        {/* PRODUCTION */}
        <section id="production"><H>Production Scope</H>
          <div className="overflow-x-auto rounded-xl border border-[var(--line)] mb-3">
            <table className="w-full text-sm min-w-[560px]">
              <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 font-display text-[var(--gold2)]">Content</th><th className="p-3 font-display text-[var(--gold2)]">Count</th><th className="p-3 font-display text-[var(--gold2)]">Notes</th></tr></thead>
              <tbody className="[&_td]:p-3 [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
                {[["Stages","78 + ending","6 arcs, linear descent; arena kits reused per loka with painterly relighting"],
                  ["Bosses / mini-bosses","22 / 40+","Every stage ends in a gatekeeper; arc bosses get bespoke arenas"],
                  ["Playable fighters","5","Shared skeleton where possible; unique weapons, strings, tantra trees"],
                  ["Playtime","35–42h main · 48h completion","~25–35 min per stage including boss retries"],
                  ["Platform","PC only · Steam","Keyboard + mouse and controller, 60–120 FPS, ultrawide 21:9 / 32:9"],
                  ["Modes","Solo · 2P co-op · NG+","Local co-op + Steam Remote Play Together; scaling from day one, not bolted on"]].map(r=>(
                  <tr key={r[0]}><td className="font-semibold text-[var(--text)]">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>))}
              </tbody>
            </table>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Card title="Monetization">Premium Steam release — one price, the full descent. Optional cosmetic DLC only (ash patterns, rudraksha skins, Guru Skull voice packs). No energy timers, no paywalled fighters, no microtransaction currency — the descent is the product.</Card>
            <Card title="Risks & Cuts">First cut candidates: side pyres, then ray-traced reflections (keep Remote Play Together co-op). Never cut: the Kapalika Woman's four-fight arc, the mirror boss, or the walk home to Kashi.</Card>
          </div>
          <footer className="text-center pt-10 pb-4">
            <div className="flex justify-center"><Trishul size={40}/></div>
            <p className="font-display tracking-[.25em] text-sm mt-3 text-[var(--gold)]">BHAIRAVA — BLOOD OF THE SMASHANA</p>
            <p className="text-xs text-[var(--ash)] mt-1 flex items-center justify-center gap-1.5"><Heart size={12} className="text-[var(--fire)]"/> GDD v1.1 · PC / Steam · 78 stages · 6 lokas · 1 gatekeeper</p>
          </footer>
        </section>
      </main>
    </div>
  </div>);
}
