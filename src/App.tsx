import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Flame, Search, ChevronDown, Swords, Skull, Users, Clock, Trophy, ShieldOff, Wind, Zap, Heart, Sparkles, Menu, X, Monitor, Gamepad2, Keyboard, Gauge, Cloud, Award, ArrowDown, ArrowRight, Crown, Eye, Link2, LockOpen, Minus, Plus, RotateCcw, Target, Timer, Hammer, Crosshair, ListChecks, Trash2 } from "lucide-react";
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

const NAV=[["overview","Overview"],["story","Story"],["loop","Core Loop"],["game-tree","Game Progression Tree"],["combat","Combat"],["moves","Hero Move List"],["fighters","Fighters"],["stages","All 78 Stages"],["enemies","Enemy List per Loka"],["progression","Progression"],["character-tree","Character Progression Tree"],["coop","Co-op & Replay"],["art","Art & Audio"],["pc","PC & Steam"],["prototype","Prototype Plan — Stage 1"],["production","Production"]];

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

/* ---------- Progression trees ---------- */
function ZoomBar({zoom,setZoom,label}:{zoom:number;setZoom:(z:number)=>void;label:string}){
  const btn="p-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:text-[var(--gold2)]";
  return <div className="no-print flex items-center gap-2">
    <span className="text-xs text-[var(--ash)] hidden sm:inline">{label}</span>
    <button aria-label="Zoom tree out" className={btn} onClick={()=>setZoom(Math.max(0.5,+(zoom-0.1).toFixed(2)))}><Minus size={15}/></button>
    <span className="text-sm font-semibold w-12 text-center">{Math.round(zoom*100)}%</span>
    <button aria-label="Zoom tree in" className={btn} onClick={()=>setZoom(Math.min(1.4,+(zoom+0.1).toFixed(2)))}><Plus size={15}/></button>
    <button aria-label="Reset tree zoom" className={btn} onClick={()=>setZoom(1)}><RotateCcw size={15}/></button>
  </div>;
}
function Pips({level,color}:{level:number;color:string}){
  return <span className="inline-flex gap-1 align-middle">{Array.from({length:6}).map((_,i)=>(
    <span key={i} className="w-2.5 h-2.5 rounded-full border" style={{borderColor:color,background:i<level?color:"transparent"}}/>))}</span>;
}

const GAME_FLOW=[
{num:"ARC 1",name:"Bhu Loka",range:"Stages 1–14",count:14,color:"#f97316",boss:"Blind Rakshasa Raja",bossStage:"Stage 14 · Arc Boss",unlocks:["Guru Skull recovered (Stage 9)","Trishul Prong 1 — Fire","Damru Shockwave"],allies:"Alone — Guru Skull only",diff:"I · Mortal",level:1},
{num:"ARC 2",name:"Preta Loka",range:"Stages 15–26",count:12,color:"#a3a380",boss:"Hero's Preta Shadow",bossStage:"Stage 26 · Arc Boss",unlocks:["Yamaduta — playable fighter (Stage 22)","Kapala throw / soul drain"],allies:"Yamaduta + Preta army join",diff:"II · Hungry",level:2},
{num:"ARC 3",name:"Smashana Loka",range:"Stages 27–39",count:13,color:"#e11d48",boss:"Kapalika Woman — 2nd Fight",bossStage:"Stage 39 · Arc Boss",unlocks:["Bhairava Form (Stage 34)","Dakini — playable fighter (Stage 38)"],allies:"Dakini + Yogini court join",diff:"III · Ashen",level:3},
{num:"ARC 4",name:"Patala Loka",range:"Stages 40–54",count:15,color:"#22c55e",boss:"Hiranyaksha Echo",bossStage:"Stage 54 · Arc Boss",unlocks:["Trishul Prong 2 — Lightning / Poison (Stage 46)","Naga Warrior — playable fighter (Stage 50)"],allies:"Naga (Vasuki clan) + Danava revolt join",diff:"IV · Venomous",level:4},
{num:"ARC 5",name:"Asura Loka · Hiranyapura",range:"Stages 55–68",count:14,color:"#d4a017",boss:"Andhaka's Herald, Blind Asura",bossStage:"Stage 68 · Arc Boss",unlocks:["Trishul Prong 3 — trishul complete (Stage 61)","Storm recall / forked throw mastered"],allies:"Danava host + surrendered Asura join",diff:"V · Golden War",level:5},
{num:"ARC 6",name:"Andhaka Loka",range:"Stages 69–78",count:10,color:"#8b5cf6",boss:"FINAL BOSS: Andhaka Bhairava",bossStage:"Stage 78 · 3 Phases",unlocks:["Kapalika Woman — playable fighter (Stage 74)","Darkness Sense (Damru branch capstone)"],allies:"Kapalika + Army of All Lokas",diff:"VI · Darkness",level:6},
];

function GameTree(){
  const [zoom,setZoom]=useState(0.85);
  const [sel,setSel]=useState(0);
  const A=GAME_FLOW[sel];
  const spineArrow=<div className="relative z-10 flex justify-center py-1"><span className="rounded-full border border-[var(--line)] bg-[var(--bg)] p-1 text-[var(--gold)]"><ArrowDown size={16}/></span></div>;
  return <div>
    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[var(--ash2)]">
        {GAME_FLOW.map(g=><span key={g.name} className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{background:g.color}}/>{g.name}</span>)}
      </div>
      <ZoomBar zoom={zoom} setZoom={setZoom} label="Tree zoom"/>
    </div>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--ash)] mb-4">
      <span className="inline-flex items-center gap-1.5"><LockOpen size={14} className="text-[var(--gold2)]"/> Left branch = unlocks</span>
      <span className="inline-flex items-center gap-1.5"><Users size={14} className="text-[var(--fire)]"/> Right branch = allies joining + difficulty</span>
      <span className="inline-flex items-center gap-1.5"><Skull size={14} className="text-[var(--gold2)]"/> Boss gate</span>
      <span>Click a loka node for its summary. Scroll inside the frame to pan.</span>
    </div>

    {/* Stage loop branch */}
    <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg2)] px-4 py-3 mb-4">
      <p className="text-[11px] tracking-[.25em] font-bold text-[var(--ash)] mb-2">EVERY STAGE, EVERY LOKA — THE GATE LOOP</p>
      <div className="flex flex-wrap items-center gap-2">
        {["Stage arenas","Mini-Boss gate","Boss gate","Gate opens","Next loka"].map((s,i)=>(
          <span key={s} className="flex items-center gap-2">
            <span className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${i===3?"border-[var(--gold)] text-[var(--gold2)] bg-[var(--surface)]":"border-[var(--line)] bg-[var(--surface)]"}`}>{s}</span>
            {i<4&&<ArrowRight size={15} className="text-[var(--gold)]"/>}
          </span>))}
        <span className="text-xs text-[var(--ash)]">↺ repeats 78 times, compositions hardening each loka</span>
      </div>
    </div>

    <div className="overflow-auto rounded-2xl border border-[var(--line)] bg-[radial-gradient(ellipse_at_top,#241c17_0%,#141110_55%,#0c0a09_100%)] max-h-[860px]">
      <div className="relative min-w-[1060px] px-8 py-8" style={{zoom} as any}>
        <div className="absolute left-1/2 top-10 bottom-40 w-1 -translate-x-1/2 rounded bg-gradient-to-b from-[var(--fire)] via-[var(--gold)] to-[#8b5cf6] opacity-60"/>
        {/* Start */}
        <div className="relative z-10 mx-auto w-[440px] rounded-2xl border-2 border-[var(--fire)] bg-[var(--surface)] p-4 text-center shadow-[0_0_36px_rgba(249,115,22,.25)]">
          <p className="text-[11px] tracking-[.3em] font-bold text-[var(--fire)]">START · STAGE 1</p>
          <p className="font-display text-2xl font-black mt-1">Kashi Smashana</p>
          <p className="text-xs text-[var(--ash2)] mt-1">The gate has fallen. Broken trishul, Guru Skull at your side, no shield.</p>
        </div>
        {GAME_FLOW.map((g,i)=>(
          <div key={g.name}>
            {spineArrow}
            <div className="relative z-10 grid grid-cols-[1fr_420px_1fr] items-center">
              {/* Unlock branch */}
              <div className="flex items-center justify-end">
                <div className="w-[280px] rounded-xl border bg-[var(--bg2)] p-3.5" style={{borderColor:g.color+"88"}}>
                  <p className="text-[11px] tracking-[.2em] font-bold flex items-center gap-1.5" style={{color:g.color}}><LockOpen size={13}/> UNLOCKS</p>
                  <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-[var(--ash2)]">
                    {g.unlocks.map(u=><li key={u} className="[overflow-wrap:anywhere]">◆ {u}</li>)}
                  </ul>
                </div>
                <span className="h-0.5 w-10 shrink-0" style={{background:g.color}}/><span className="w-2.5 h-2.5 rounded-full shrink-0 -ml-1" style={{background:g.color}}/>
              </div>
              {/* Loka node */}
              <button onClick={()=>setSel(i)} className={`rounded-2xl border-2 bg-[var(--surface)] p-4 text-left transition ${sel===i?"shadow-[0_0_30px_rgba(212,160,23,.35)]":"opacity-95 hover:opacity-100"}`} style={{borderColor:g.color}}>
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] tracking-[.25em] font-bold" style={{color:g.color}}>{g.num}</span>
                  <span className="text-xs font-bold rounded-full px-2.5 py-0.5 text-black" style={{background:g.color}}>{g.count} stages</span>
                </span>
                <span className="font-display block text-[26px] leading-tight font-black mt-1 [overflow-wrap:anywhere]">{g.name}</span>
                <span className="block text-xs text-[var(--ash)]">{g.range}</span>
                <span className="mt-2.5 flex items-start gap-2 text-sm"><Skull size={16} className="shrink-0 mt-0.5" style={{color:g.color}}/>
                  <span><b className="[overflow-wrap:anywhere]">{g.boss}</b><span className="block text-xs text-[var(--ash)]">{g.bossStage}</span></span></span>
                <span className="mt-3 flex flex-wrap items-center gap-1 text-[11px] text-[var(--ash)]">
                  {["Stage","Mini-Boss","Boss","Gate Opens",i<5?"Next Loka":"Ending"].map((s,j)=>(
                    <span key={s} className="flex items-center gap-1"><span className="rounded border border-[var(--line)] bg-black/30 px-1.5 py-0.5">{s}</span>{j<4&&<ArrowRight size={11} style={{color:g.color}}/>}</span>))}
                </span>
              </button>
              {/* Ally / difficulty branch */}
              <div className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full shrink-0 -mr-1 relative z-10" style={{background:g.color}}/><span className="h-0.5 w-10 shrink-0" style={{background:g.color}}/>
                <div className="w-[280px] rounded-xl border border-[var(--line)] bg-[var(--bg2)] p-3.5">
                  <p className="text-[11px] tracking-[.2em] font-bold text-[var(--fire)] flex items-center gap-1.5"><Users size={13}/> ARMY GROWS</p>
                  <p className="mt-1.5 text-[13px] leading-snug text-[var(--ash2)] [overflow-wrap:anywhere]">{g.allies}</p>
                  <p className="mt-2.5 text-[11px] tracking-[.2em] font-bold text-[var(--ash)] flex items-center gap-1.5"><Gauge size={13}/> DIFFICULTY {g.diff}</p>
                  <p className="mt-1.5"><Pips level={g.level} color={g.color}/></p>
                </div>
              </div>
            </div>
          </div>))}
        {spineArrow}
        {/* Ending */}
        <div className="relative z-10 mx-auto w-[440px] rounded-2xl border-2 border-[var(--gold)] bg-[var(--surface)] p-4 text-center shadow-[0_0_36px_rgba(212,160,23,.25)]">
          <p className="text-[11px] tracking-[.3em] font-bold text-[var(--gold2)]">ENDING · WALK STAGE</p>
          <p className="font-display text-2xl font-black mt-1">Return to Kashi</p>
          <p className="text-xs text-[var(--ash2)] mt-1">Dawn on the ghats. Skull restored, trishul planted, gatekeeper seated.</p>
        </div>
        {/* Endgame branch */}
        <div className="relative z-10 mx-auto mt-0 w-[760px]">
          <div className="flex justify-center py-1"><span className="rounded-full border border-[var(--line)] bg-[var(--bg)] p-1 text-[var(--gold)]"><ArrowDown size={16}/></span></div>
          <div className="relative h-5"><span className="absolute left-1/2 top-0 h-2.5 w-0.5 bg-[var(--gold)]"/>
            <span className="absolute top-2.5 left-[16.6%] right-[16.6%] h-0.5 bg-[var(--gold)]"/>
            {[16.6,50,83.3].map(p=><span key={p} className="absolute top-2.5 h-2.5 w-0.5 bg-[var(--gold)]" style={{left:`${p}%`}}/>)}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[[Sparkles,"New Game+","Full roster + Bhairava Form from Stage 1, remixed arenas, Ashen difficulty."],
              [Users,"Replay — 5 Fighters","Re-clear any loka as Yamaduta, Dakini, Naga or Kapalika; style-rank leaderboards."],
              [Swords,"Co-op","2P drop-in through the whole descent; Steam Remote Play Together."]].map(([Icon,t,d]:any)=>(
              <div key={t} className="rounded-xl border border-[var(--gold)]/60 bg-[var(--bg2)] p-4 text-center">
                <Icon size={20} className="mx-auto text-[var(--gold2)]"/>
                <p className="font-display font-bold mt-2">{t}</p>
                <p className="text-xs text-[var(--ash2)] mt-1 leading-relaxed">{d}</p>
              </div>))}
          </div>
        </div>
      </div>
    </div>

    <div className="mt-4 rounded-2xl border bg-[var(--surface)] p-5" style={{borderColor:A.color}}>
      <p className="text-[11px] tracking-[.25em] font-bold" style={{color:A.color}}>{A.num} · {A.range.toUpperCase()} · {A.count} STAGES</p>
      <h3 className="font-display text-2xl font-black mt-1">{A.name}</h3>
      <div className="grid sm:grid-cols-3 gap-3 mt-3 text-sm text-[var(--ash2)]">
        <p><b className="text-[var(--text)]">Boss gate:</b> {A.boss} <span className="text-[var(--ash)]">({A.bossStage})</span></p>
        <p><b className="text-[var(--text)]">Unlocks:</b> {A.unlocks.join(" · ")}</p>
        <p><b className="text-[var(--text)]">Allies & difficulty:</b> {A.allies} · {A.diff} <Pips level={A.level} color={A.color}/></p>
      </div>
    </div>
  </div>;
}

const TIERS=[
{t:"TIER 1",arc:"Bhu Loka",color:"#f97316"},{t:"TIER 2",arc:"Preta Loka",color:"#a3a380"},
{t:"TIER 3",arc:"Smashana Loka",color:"#e11d48"},{t:"TIER 4",arc:"Patala Loka",color:"#22c55e"},
{t:"TIER 5",arc:"Asura Loka",color:"#d4a017"},{t:"TIER 6",arc:"Andhaka Loka",color:"#8b5cf6"}];
const HERO_BRANCHES=[
{id:"trishul",name:"Trishul Branch",icon:Swords,color:"#f97316",tag:"Weapon · prongs are story beats",nodes:[
["Broken Shaft","One prong snapped at the fallen gate. Light strings, throw-and-recall.","Start — Stage 1, Kashi Smashana"],
["Prong 1 — Fire","Recovered with the Guru Skull (Stage 9); Preta reforging ignites it — throw leaves a burning trail.","Arc 1 story beat · ignites in Arc 2"],
["Smashana-Forged Fork","Throw forks to a second target while Bhairava Form burns.","Tier 3 tantra purchase — ash"],
["Prong 2 — Lightning / Poison","Second prong from Maya Asura's forge. Chain-lightning recall, poison on heavy slams.","Stage 46, Forge of Patala Upper"],
["Prong 3 — Complete","Third prong from the Blood Temple. Full trishul: storm recall, three-way fork.","Stage 61, Blood Temple of Raktabija"],
["Kailasa Gate / Andhaka Killer","The completed trishul turned on its maker — the only weapon that can wound the mirror.","Stage 78, final phase"]]},
{id:"ash",name:"Ash / Body Branch",icon:Flame,color:"#e11d48",tag:"Survival · the form within",nodes:[
["Ash Skin","Smashana ash hardens on skin: chip damage becomes ember meter.","Tier 1 tantra purchase — ash"],
["Rudraksha Armor","Beads woven into the mala-armor; grab escapes, soul-drain resistance.","Tier 2 · hidden rudraksha beads"],
["Kapala Heal","Spend banked souls through the kapala to mend mid-arena.","Kapala unlocks Arc 2 · heal node Tier 3"],
["Bhairava Blood","Blood runs with pyre-fire: kills extend Bhairava meter, fire trails on strings.","Tier 4 tantra purchase — ash"],
["Bhairava Form — Mastered","Base form unlocks Stage 34 (Arc 3); Tier 5 removes meter drain while killing.","Stage 34 unlock · mastered Tier 5"],
["Permanent Bhairava / Gatekeeper","Form no longer ends — the NG+ capstone and the ending made playable.","Tier 6 · NG+ Ashen clear"]]},
{id:"damru",name:"Damru / Mantra Branch",icon:Eye,color:"#8b5cf6",tag:"Control · sound and sight",nodes:[
["Damru Shockwave","Radial knockback + brief slow. The only defensive tool — no shield, no block.","Start — Stage 1"],
["Mantra Circle","Shockwave leaves a burning sigil that slows and marks everything inside.","Tier 2 tantra purchase — ash"],
["Vetala Summon","Beat the damru twice: a bound Vetala fights beside you for one arena.","Tier 3 · Smashana Loka"],
["Dakini Fire","Dakini teaches the sky-beat: shockwave launches, air-juggle starter.","Dakini joins Stage 38 · node Tier 4"],
["Asura War Mantra","The beat echoes across Hiranyapura — shockwave chains between Raktabija clones.","Tier 5 tantra purchase — ash"],
["Darkness Sense","Hear Andhaka in the black: enemy outlines pulse to the damru in dark arenas.","Tier 6 · built for Stage 78"]]},
{id:"combat",name:"Combat Branch",icon:Zap,color:"#d4a017",tag:"Technique · strings and counters",nodes:[
["Light Combo","Four-hit trishul string; fourth hit launches. The bread of every arena.","Start — Stage 1"],
["Heavy Launcher","Guard-breaking prong slam that crumples mini-bosses and opens juggles.","Tier 2 tantra purchase — ash"],
["Air Combo","Full aerial string learned under Dakini skies; dive finisher.","Tier 3 · Smashana Loka"],
["Trishul Throw / Recall","Mouse-aimed pin-and-recall; hits out and back, forks per recovered prong.","Base throw Stage 1 · mastered Tier 4"],
["Counter / Parry","Ash-step through an attack at the last frame: time slows, next hit crits.","Tier 5 tantra purchase — ash"],
["Ultimate — Smashana Rage","Tandava slam: every pyre in the arena answers at once. Screen-clearing finisher.","Tier 6 · full style rank required"]]},
];
const FIGHTER_TREES=[
{name:"Yamaduta",icon:Link2,color:"#a3a380",unlock:"Unlock Arc 2 · Stage 22",branches:[
["Chain",["Chain Sweep","Pull the Pack","Hall of Chains"]],
["Soul",["Soul Hook","Karma Mark","Yama's Verdict"]],
["Warden",["Prison Guard","Chain Armor","Warden of the Dead"]]]},
{name:"Dakini",icon:Wind,color:"#e11d48",unlock:"Unlock Arc 3 · Stage 38",branches:[
["Air",["Double Jump","Air Juggle","Sky Dive"]],
["Fire",["Ember Wings","Pyre Spiral","Smashana Phoenix"]],
["Dance",["Blade Dance","Yogini Steps","Queen's Court"]]]},
{name:"Naga Warrior",icon:Zap,color:"#22c55e",unlock:"Unlock Arc 4 · Stage 50",branches:[
["Spear",["Long Spear","Coiled Counter","Vasuki Strike"]],
["Poison",["Venom Tip","Poison Stack","Takshaka Bane"]],
["Serpent",["Scale Guard","Shed Skin","Serpent Form"]]]},
{name:"Kapalika Woman",icon:Skull,color:"#8b5cf6",unlock:"Unlock Arc 6 · Stage 74",branches:[
["Tantra",["Sigil Trap","Ritual Circle","Gate Sigil"]],
["Heavy",["Kapala Slam","Skull Crusher","Mountain Fall"]],
["Bhairava",["Ash Hunger","Bhairava Blood","Smashana Queen"]]]},
];

function CharacterTree(){
  const [zoom,setZoom]=useState(0.85);
  const [filterB,setFilterB]=useState("all");
  const [sel,setSel]=useState({b:1,n:4});
  const B=HERO_BRANCHES[sel.b]; const N=B.nodes[sel.n];
  return <div>
    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
      <div className="no-print flex flex-wrap gap-2">
        {[{id:"all",name:"All branches",color:"#f5f0e8"},...HERO_BRANCHES].map(b=>(
          <button key={b.id} onClick={()=>setFilterB(b.id)} className={`px-3.5 py-1.5 rounded-full border text-sm transition ${filterB===b.id?"text-black font-semibold":"border-[var(--line)] bg-[var(--surface)] text-[var(--ash2)]"}`}
            style={filterB===b.id?{background:b.color,borderColor:b.color}:{}}>{b.name}</button>))}
      </div>
      <ZoomBar zoom={zoom} setZoom={setZoom} label="Tree zoom"/>
    </div>
    <p className="text-xs text-[var(--ash)] mb-4">Rows are power tiers aligned to the arcs (Tier 1 = Bhu … Tier 6 = Andhaka). Story unlocks — trishul prongs, Bhairava Form — land on their stage beats and power up again at their tier. Click any node for its unlock condition.</p>

    <div className="overflow-auto rounded-2xl border border-[var(--line)] bg-[radial-gradient(ellipse_at_top,#241c17_0%,#141110_55%,#0c0a09_100%)] max-h-[900px]">
      <div className="min-w-[1100px] px-6 py-7" style={{zoom} as any}>
        <div className="mx-auto w-[420px] rounded-2xl border-2 border-[var(--fire)] bg-[var(--surface)] p-4 text-center shadow-[0_0_36px_rgba(249,115,22,.25)]">
          <Flame size={22} className="mx-auto text-[var(--fire)]"/>
          <p className="font-display text-2xl font-black mt-1">The Aghori</p>
          <p className="text-xs text-[var(--ash2)]">Hero · starter fighter · ash, rudraksha, broken trishul, no shield</p>
        </div>
        <div className="relative h-7 mx-[4%]">
          <span className="absolute left-1/2 top-0 h-3.5 w-0.5 bg-[var(--gold)]"/>
          <span className="absolute top-3.5 left-[17%] right-[9%] h-0.5 bg-[var(--gold)]"/>
          {[17,39.7,62.3,85].map(p=><span key={p} className="absolute top-3.5 h-3.5 w-0.5 bg-[var(--gold)]" style={{left:`${p}%`}}/>)}
        </div>
        <div className="grid grid-cols-[104px_repeat(4,1fr)] gap-x-4">
          <div/>
          {HERO_BRANCHES.map(b=>(
            <div key={b.id} className={`rounded-xl border-2 bg-[var(--bg2)] p-3 text-center transition ${filterB!=="all"&&filterB!==b.id?"opacity-30":""}`} style={{borderColor:b.color}}>
              <b.icon size={20} className="mx-auto" style={{color:b.color}}/>
              <p className="font-display font-bold mt-1 leading-tight">{b.name}</p>
              <p className="text-[11px] text-[var(--ash)] mt-0.5">{b.tag}</p>
            </div>))}
          {TIERS.map((tier,ti)=>(
            <Fragment key={tier.t}>
              <div className="flex flex-col items-center justify-center text-center px-1">
                <span className="w-3.5 h-3.5 rounded-full border-2" style={{borderColor:tier.color,background:tier.color+"55"}}/>
                <span className="text-[11px] tracking-[.15em] font-bold mt-1.5" style={{color:tier.color}}>{tier.t}</span>
                <span className="text-[11px] text-[var(--ash)] leading-tight">{tier.arc}</span>
              </div>
              {HERO_BRANCHES.map((b,bi)=>{const node=b.nodes[ti];const active=sel.b===bi&&sel.n===ti;return(
                <div key={b.id+tier.t} className={`transition ${filterB!=="all"&&filterB!==b.id?"opacity-25":""}`}>
                  <div className="flex justify-center py-0.5"><ArrowDown size={14} style={{color:b.color}}/></div>
                  <button onClick={()=>setSel({b:bi,n:ti})} className={`w-full rounded-xl border bg-[var(--surface)] p-3 text-left transition hover:border-[var(--gold2)] ${active?"shadow-[0_0_24px_rgba(212,160,23,.35)]":""}`}
                    style={{borderColor:active?"var(--gold2)":b.color+"77",borderLeftWidth:5,borderLeftColor:b.color}}>
                    <span className="block text-[10px] tracking-[.18em] font-bold" style={{color:tier.color}}>{tier.t} · {tier.arc.toUpperCase()}</span>
                    <span className="block font-semibold text-[15px] leading-snug mt-0.5 [overflow-wrap:anywhere]">{node[0]}</span>
                    <span className="block text-xs text-[var(--ash)] leading-snug mt-1">{node[1]}</span>
                  </button>
                </div>);})}
            </Fragment>))}
        </div>
        <div className="mt-6 mx-auto w-[560px] rounded-xl border border-[var(--gold)]/70 bg-[var(--bg2)] p-3.5 text-center">
          <Crown size={18} className="mx-auto text-[var(--gold2)]"/>
          <p className="text-sm mt-1"><b>All four capstones converge:</b> Andhaka Killer + Permanent Bhairava + Darkness Sense + Smashana Rage — the Gatekeeper build for NG+.</p>
        </div>
      </div>
    </div>

    <div className="mt-4 rounded-2xl border bg-[var(--surface)] p-5" style={{borderColor:B.color}}>
      <p className="text-[11px] tracking-[.25em] font-bold" style={{color:B.color}}>{B.name.toUpperCase()} · {TIERS[sel.n].t} · {TIERS[sel.n].arc.toUpperCase()}</p>
      <h3 className="font-display text-2xl font-black mt-1">{N[0]}</h3>
      <p className="text-sm text-[var(--ash2)] mt-2">{N[1]}</p>
      <p className="text-sm mt-2 flex items-center gap-2"><LockOpen size={15} className="text-[var(--gold2)] shrink-0"/><span><b>Unlock:</b> {N[2]}</span></p>
    </div>

    <h3 className="font-display text-2xl font-bold mt-10 mb-1">The Other Four Fighters</h3>
    <p className="text-sm text-[var(--ash)] mb-4">Each unlocks mid-descent with three branches of their own, tiered the same way (Tier 1 at unlock → capstone).</p>
    <div className="grid md:grid-cols-2 gap-4">
      {FIGHTER_TREES.map(f=>(
        <div key={f.name} className="rounded-2xl border bg-[var(--bg2)] p-5" style={{borderColor:f.color+"88"}}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2.5"><f.icon size={24} style={{color:f.color}}/><span className="font-display text-xl font-black">{f.name}</span></p>
            <span className="text-[11px] font-bold tracking-wide rounded-full px-2.5 py-1 text-black" style={{background:f.color}}>{f.unlock}</span>
          </div>
          <div className="relative h-5 mx-[8%] mt-2">
            <span className="absolute left-1/2 top-0 h-2.5 w-0.5" style={{background:f.color}}/>
            <span className="absolute top-2.5 left-[16.6%] right-[16.6%] h-0.5" style={{background:f.color}}/>
            {[16.6,50,83.3].map(p=><span key={p} className="absolute top-2.5 h-2.5 w-0.5" style={{left:`${p}%`,background:f.color}}/>)}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {f.branches.map(([bname,nodes]:any)=>(
              <div key={bname}>
                <p className="text-center text-[11px] tracking-[.2em] font-bold mb-1" style={{color:f.color}}>{bname.toUpperCase()}</p>
                {nodes.map((n:string,ni:number)=>(
                  <div key={n}>
                    {ni>0&&<div className="flex justify-center py-0.5"><ArrowDown size={12} style={{color:f.color}}/></div>}
                    <div className={`rounded-lg border bg-[var(--surface)] px-2 py-2 text-center text-[13px] leading-tight [overflow-wrap:anywhere] ${ni===2?"font-bold":""}`}
                      style={{borderColor:ni===2?f.color:"var(--line)"}}>{n}{ni===2&&<span className="block text-[10px] tracking-[.15em] mt-0.5" style={{color:f.color}}>CAPSTONE</span>}</div>
                  </div>))}
              </div>))}
          </div>
        </div>))}
    </div>
  </div>;
}

/* ---------- Enemy list per loka ---------- */
const ENEMY_LOKAS:{id:string;arc:string;name:string;range:string;color:string;weakness:string;enemies:[string,string,string,string][]}[]=[
{id:"bhu",arc:"ARC 1",name:"Bhu Loka",range:"Stages 1–14",color:"#f97316",weakness:"Fire · Damru shockwave — burn the swarm, beat the pack back",enemies:[
["Bhuta","Swarm grabber","Shambling pyre-ghosts that rush in numbers and latch on, dragging the hero toward the flames","Fire kills fast; damru shakes off every latch at once"],
["Pisacha","Fast pack hunter","Sprints on all fours, wall-jumps off temples and pyres, strikes from above and behind","Damru mid-leap knocks them out of the air; fire trails cut off wall routes"],
["Possessed Human","Front blocker","Villager bodies with tantrik sigils — block everything from the front, slow turning","Weak back: ash-step behind, or heavy overhead to break the guard"],
["Vetala","Long-arm grabber","Corpse-spirit with arms twice body length; snatches from mid-range and slams","Damru on the grab wind-up; burn the pyre it clings to"],
["Rakshasa Scout","Spear & shield trooper","Shield wall advance, spear poke from behind the shield, calls Pisacha packs","Heavy launcher breaks the shield; trishul throw pins the spear arm"]]},
{id:"preta",arc:"ARC 2",name:"Preta Loka",range:"Stages 15–26",color:"#a3a380",weakness:"Mantra Circle — nothing teleports, feeds or copies inside the sigil",enemies:[
["Preta","Teleporting hunger grabber","Vanishes in ash, reappears behind the hero for a soul-draining hunger grab","Mantra Circle blocks the teleport; damru interrupts the grab"],
["Hungry Preta Giant","Devourer / healer","Eats smaller Pretas mid-fight to heal; belly swells and glows after each meal","Stomach is the weak point — hit it while it feeds, inside a Mantra Circle so no food teleports in"],
["Karma Mirror","Combo copier","Mirrors the hero's last completed combo back at him, same speed, same strings","Change your rhythm — it cannot copy what you have not repeated; Mantra Circle shatters the mirror"],
["Corrupted Yamaduta","Chain puller","Yama's fallen enforcer: chain hook drags the hero into Preta packs, chain sweep clears space","Parry the chain to yank him off balance; Mantra Circle anchors you against the pull"],
["Asura Jailer","Heavy shockwave brute","Prison keys as flails; ground slam sends a ring shockwave down the cell rows","Jump or ash-step the ring; punish the slow recovery"],
["Asura Judge","Heavy shockwave caster","Reads a sentence, then a delayed shockwave erupts under the hero's feet","Keep moving until the gavel falls; Mantra Circle silences the sentence"]]},
{id:"smashana",arc:"ARC 3",name:"Smashana Loka",range:"Stages 27–39",color:"#e11d48",weakness:"Trishul throw anti-air · Damru interrupt — bring the sky down, stop the ritual",enemies:[
["Dakini Scout","Flying claw diver","Circles above the arena, dives with crossed claws, climbs before ground strings reach her","Trishul throw anti-air pins her to the ground for a full juggle"],
["Yogini","Fire-skull caster","Hurls burning skulls from inside a magic circle that buffs every Kapalika nearby","Damru interrupt breaks the cast; throw through the circle to scatter it"],
["Kapalika","Mirror fighter","Fights like the hero — light strings, ash-step, counters — and lays tantra traps between exchanges","Bait the counter, parry it back; damru clears his traps"],
["False Bhairava","Fire-trishul boss type","Kapalika wearing the form: burning trishul throws, fire trails, uninterruptible strings","Dodge the throw, punish the recall; save Bhairava Form for his second phase"]]},
{id:"patala",arc:"ARC 4",name:"Patala Loka",range:"Stages 40–54",color:"#22c55e",weakness:"Parry · Heavy launcher — break the shield wall, turn the spear aside",enemies:[
["Naga Warrior (Takshaka)","Spear & poison shield wall","Locked shield line, poison-tipped spears poking over the top, venom stacks on every hit","Heavy launcher breaks the wall; parry a spear to open the line"],
["Takshaka Duelist","Dual-spear skirmisher","Twin spears, spinning poison cloud that lingers and denies ground","Parry the first spear, counter inside the cloud's edge; never fight standing in venom"],
["Danava Brute","Heavy hammer / lava armor","Forge-worker in cooling lava plate; hammer slams crack the floor into lava seams","Heavy strings crack the armor plate by plate; parry the overhead for a stagger"],
["Maya Illusion","Fake ally deceiver","Wears the face of Yamaduta, Dakini or the Guru — attacks when trusted","Shadow tell: illusions cast no shadow and the damru beat makes them flicker"],
["Giant Serpent","Bite & tail sweeper","Arena-scale serpent: lunging bite from one side, tail sweep clearing the other","Bait the bite into a pillar, climb the stunned head; jump the tail"]]},
{id:"asura",arc:"ARC 5",name:"Asura Loka · Hiranyapura",range:"Stages 55–68",color:"#d4a017",weakness:"Heavy attacks · Bhairava Form · Fire — crack the gold, burn the blood",enemies:[
["Asura Elite","Armored combo breaker","Golden plate shrugs off light strings; breaks out of juggles with a pommel counter","Heavy attacks crack the armor first; only then do light strings hold"],
["Raktabija Clone","Blood cloner","Every drop of spilled blood stands up as another clone — killing one makes two","Burn the blood before it rises: fire prong, pyres, Bhairava trails"],
["Chanda & Munda","Headless brute + flying head","Chanda's headless body swings blind and huge while Munda's flying head bites and directs him","Kill Munda first and Chanda swings at nothing; heavy launcher grounds the head"],
["Shape-Shifter","Form changer","Man with a blade, buffalo charge, lion pounce — changes form mid-combo","Each form has one tell and one punish: sidestep the buffalo, parry the lion, heavy the man"],
["Twin King Guards","Perfect-defense pair","Two guards, one shield rhythm — while together, nothing gets through","Separate them: damru, throw-pin or arena geometry. Alone, each is mortal"]]},
{id:"andhaka",arc:"ARC 6",name:"Andhaka Loka",range:"Stages 69–78",color:"#8b5cf6",weakness:"Darkness Sense · Damru — hear them before you see them",enemies:[
["Blind Pisacha & Priests","Sound fighters","Hunt by ear in pitch-black arenas; freeze and turn toward every footstep and string","Darkness Sense outlines them to the damru beat; a damru blast deafens and staggers the pack"],
["Mahishasura Echo","Dead king echo — charge","The buffalo king's echo: arena charges, horn gores, tramples through light strings","Sidestep into the wall, heavy the exposed flank — as Durga taught"],
["Hiranyakashipu Echo","Dead king echo — pride","Fights at thresholds, dawn-lit and dusk-lit, untouchable in full light or full dark","Drag the fight to the doorway line; Darkness Sense shows where the light ends"],
["Shumbha Echo","Dead king echo — desire","Summons illusions of everything the hero wants; strikes from inside the vision","Damru dispels the vision; the real Shumbha never speaks"],
["Raktabija Echo","Dead king echo — blood","The original blood-cloner at full strength, in darkness","Fire prong and Bhairava trails burn every drop; Darkness Sense tracks the pools"],
["Andhaka Senapati","Summoner general","Commands the Army of All Lokas — summons Bhuta, Preta, Dakini, Naga and Asura waves","Ignore the summons, burn the Senapati: damru interrupts every summon cast"]]},
];

function EnemyList(){
  const [filter,setFilter]=useState("all");
  const shown=ENEMY_LOKAS.filter(l=>filter==="all"||l.id===filter);
  return <div className="mt-6">
    <div className="no-print flex flex-wrap gap-2 mb-4">
      {[{id:"all",name:"All Lokas",color:"#f5f0e8"},...ENEMY_LOKAS].map(l=>(
        <button key={l.id} onClick={()=>setFilter(l.id)} className={`px-3.5 py-1.5 rounded-full border text-sm transition ${filter===l.id?"text-black font-semibold":"border-[var(--line)] bg-[var(--surface)] text-[var(--ash2)]"}`}
          style={filter===l.id?{background:l.color,borderColor:l.color}:{}}>{l.name}</button>))}
    </div>
    <div className="grid xl:grid-cols-2 gap-4 items-start">
      {shown.map(l=>(
        <div key={l.id} className="rounded-2xl border bg-[var(--bg2)] overflow-hidden" style={{borderColor:l.color+"88"}}>
          <div className="p-4 pb-3 flex items-start gap-3">
            <span className="w-2 self-stretch rounded-full shrink-0" style={{background:l.color}}/>
            <div className="min-w-0">
              <p className="text-[11px] tracking-[.25em] font-bold" style={{color:l.color}}>{l.arc} · {l.range.toUpperCase()}</p>
              <h3 className="font-display text-xl font-black leading-tight">{l.name}</h3>
              <p className="text-xs mt-1.5 flex items-start gap-1.5 text-[var(--ash2)]"><Crosshair size={14} className="shrink-0 mt-0.5" style={{color:l.color}}/><span><b className="text-[var(--gold2)]">Loka weakness:</b> {l.weakness}</span></p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[580px]">
              <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 font-display text-[var(--gold2)]">Enemy</th><th className="p-3 font-display text-[var(--gold2)]">Role</th><th className="p-3 font-display text-[var(--gold2)]">Attack</th><th className="p-3 font-display text-[var(--gold2)]">Weakness</th></tr></thead>
              <tbody className="[&_td]:p-3 [&_td]:align-top [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
                {l.enemies.map(e=>(
                  <tr key={e[0]}><td className="font-semibold text-[var(--text)]">{e[0]}</td><td>{e[1]}</td><td>{e[2]}</td><td>{e[3]}</td></tr>))}
              </tbody>
            </table>
          </div>
        </div>))}
    </div>
    <p className="text-sm text-[var(--ash)] mt-4 flex gap-2"><ShieldOff size={16} className="text-[var(--fire)] shrink-0 mt-0.5"/> Design rule holds for every row: each attack is dodgeable, parryable or interruptible, and each weakness is a tool the player already owns by that loka — fire and damru in Bhu, Mantra Circle in Preta, anti-air throw in Smashana, parry and heavy launcher in Patala, Bhairava and fire in Asura, Darkness Sense in Andhaka.</p>
  </div>;
}

/* ---------- Hero move list ---------- */
const MOVE_GROUPS:{id:string;name:string;color:string;cols:[string,string,string,string];rows:[string,string,string,string][]}[]=[
{id:"core",name:"Core Moves",color:"#f97316",cols:["Move","Keyboard + Mouse","Controller","What it does"],rows:[
["Light ×4 — Slash, Slash, Spin, Thrust","Left mouse ×4","X ×4","Fast trishul string. Hits 1–2 slash, hit 3 spins and clears space, hit 4 thrusts and launches. Cancels into throw or damru at any point."],
["Heavy — Overhead Launcher","Right mouse (hold to charge)","Y (hold to charge)","Overhead prong slam. Launches grounded enemies, breaks shields and guard (Possessed Human, Rakshasa Scout, Naga wall)."],
["Air Light ×3","Left mouse ×3 in air","X ×3 in air","Aerial trishul string that holds the juggle and builds style rank."],
["Air Heavy — Dive","Right mouse in air","Y in air","Diving prong slam to the ground — ground bounce on light enemies, ends the juggle on your terms."],
["Ash Dash","Shift + WASD","B + left stick","Ash-dissolve dash with i-frames. No block button — this, positioning and the damru are the defence."],
["Parry — Kapala Counter","C, tapped on impact","LT, tapped on impact","Deflect with the kapala at the last frame: time slows, next hit crits. The answer to Naga spears, Kapalika counters, lion pounce."],
["Grab — Throw / Wall Slam","E near a staggered enemy","A near a staggered enemy (prompt)","Seize and hurl: into a pyre, off a ghat, or wall-slam for a bounce into a fresh string. Context prompt, fully remappable."],
["Jump","Space","A","Single jump for the Aghori (Dakini double-jumps). Jump cancels light strings for air routes."]]},
{id:"trishul",name:"Trishul Branch",color:"#d4a017",cols:["Move","Keyboard + Mouse","Controller","What it does"],rows:[
["Throw / Recall — Pin","F (hold to mouse-aim)","RT (hold to aim, stick)","Throw-and-recall. Pins one enemy where it lands — including Dakini Scouts out of the sky — and hits again on the way back."],
["Prong 1 — Fire","Automatic on throw / heavy","Automatic on throw / heavy","Recovered Stage 9, ignited in Preta Loka. Throw leaves a burning trail; burns Raktabija blood before it clones."],
["Prong 2 — Chain Lightning / Poison","Automatic on recall / heavy","Automatic on recall / heavy","Forged Stage 46 in Patala. Recall arcs chain lightning between packed enemies; heavy slams stack poison."],
["Prong 3 — Kailasa Pierce","F, charged (hold)","RT, charged (hold)","Completed Stage 61. Charged throw pierces armor and lines of enemies — Asura Elite plate, Twin Guard shields, the mirror himself."]]},
{id:"damru",name:"Damru / Mantra Branch",color:"#8b5cf6",cols:["Move","Keyboard + Mouse","Controller","What it does"],rows:[
["Damru Shockwave — 360°","Q","LB","Radial knockback and brief slow in every direction. Breaks surrounds, shakes off Bhuta latches, deafens blind enemies. Cooldown resets on kill streaks."],
["Mantra Circle","Q, held","LB, held","Burning sigil on the ground: anti-teleport (Preta), anti-copy (Karma Mirror), anchors against chain pulls, slowly heals the hero standing inside."],
["Vetala Summon","Q, double-tap","LB, double-tap","Beat the damru twice: a bound Vetala fights beside you for one arena, long arms pulling stragglers into your strings."],
["Darkness Sense","Passive — damru beat","Passive — damru beat","Tier 6 capstone. In dark arenas, enemy outlines pulse in time with the damru. Built for Andhaka Loka and Stage 78."]]},
{id:"ash",name:"Ash / Bhairava Branch",color:"#e11d48",cols:["Move","Keyboard + Mouse","Controller","What it does"],rows:[
["Kapala Heal — Risky","R (hold)","RB (hold)","Spend banked souls through the kapala to mend mid-arena. Long, interruptible channel — heal inside a Mantra Circle or not at all."],
["Ash Armor — Kill Streak","Passive","Passive","Kills harden smashana ash on skin: chip damage becomes ember meter, grab escapes get faster the longer the streak burns."],
["Bhairava Form","V","LT + RT","Unlocked Stage 34. Meter transformation: more damage, more speed, fire trails, uninterruptible strings — but health slowly drains while it burns. Kills feed the meter."],
["Ultimate — Smashana Rage","V in Bhairava Form, full meter","LT + RT in Bhairava Form, full meter","Tandava slam: every pyre in the arena explodes at once. Screen-clearing finisher; ends the form. Needs full style rank."]]},
{id:"fighters",name:"Other Fighters — Same Inputs",color:"#22c55e",cols:["Fighter","Light / Heavy (same inputs)","Special — Q / LB · R / RB","Signature"],rows:[
["Yamaduta — Chain","Chain sweeps instead of slashes; heavy is an overhead chain slam that pulls the pack together","Q: chain wave drags every enemy in front into one kill zone · R: soul hook","Crowd control: the whole arena ends up where his chain says it ends."],
["Dakini — Air Fire","Fast claw strings; heavy launches her with the enemy; double jump, full air strings","Q: ember-wing burst, air-juggle starter · R: pyre spiral dive","Lives above the fight — fragile grounded, untouchable airborne."],
["Naga Warrior — Spear Poison","Long spear strings at reach; heavy is a coiled counter stance, release to strike","Q: venom cloud at spear-point · R: poison stack detonation","Boss melter: poison stacks while he stays out of grab range."],
["Kapalika Woman — Tantra Heavy","Slow kapala slams; heavy plants a tantra sigil that detonates on the next hit","Q: ritual circle trap · R: skull-crusher grab","NG+ powerhouse: huge Bhairava-form uptime, every hit is an event."]]},
];

function MoveList(){
  const [tab,setTab]=useState("core");
  const G=MOVE_GROUPS.find(g=>g.id===tab)??MOVE_GROUPS[0];
  return <div>
    <div className="no-print flex flex-wrap gap-2 mb-4">
      {MOVE_GROUPS.map(g=>(
        <button key={g.id} onClick={()=>setTab(g.id)} className={`px-3.5 py-1.5 rounded-full border text-sm transition ${tab===g.id?"text-black font-semibold":"border-[var(--line)] bg-[var(--surface)] text-[var(--ash2)]"}`}
          style={tab===g.id?{background:g.color,borderColor:g.color}:{}}>{g.name}</button>))}
    </div>
    <div className="overflow-x-auto rounded-xl border" style={{borderColor:G.color+"88"}}>
      <table className="w-full text-sm min-w-[680px]">
        <thead><tr className="bg-[var(--surface2)] text-left">{G.cols.map(c=><th key={c} className="p-3 font-display" style={{color:G.color}}>{c}</th>)}</tr></thead>
        <tbody className="[&_td]:p-3 [&_td]:align-top [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
          {G.rows.map(r=>(
            <tr key={r[0]}><td className="font-semibold text-[var(--text)]">{r[0]}</td><td className="whitespace-nowrap"><Keyboard size={14} className="inline mr-1.5 text-[var(--ash)]"/>{r[1]}</td><td className="whitespace-nowrap"><Gamepad2 size={14} className="inline mr-1.5 text-[var(--ash)]"/>{r[2]}</td><td>{r[3]}</td></tr>))}
        </tbody>
      </table>
    </div>
    <p className="text-sm text-[var(--ash)] mt-3">One input language for all five fighters — learn the Aghori in Bhu Loka and Yamaduta, Dakini, Naga and Kapalika are already in your hands when they join. Every binding remappable on keyboard + mouse and controller; mouse-aimed trishul throw is the PC-first feature.</p>
  </div>;
}

/* ---------- First playable prototype ---------- */
const PROTO_WEEKS=[
{week:"WEEK 1",title:"Arena + Hero Controller",color:"#f97316",goal:"The Aghori moves like a beat 'em up hero in a smashana that reads at a glance.",items:["Smashana arena greybox: pyres, Ganga edge, invisible walls, side camera with 3D depth lanes","Hero controller: walk, run, ash dash, jump — game feel before combat","Keyboard + mouse and controller both driving the same character from day one"],exit:"Run laps of the arena on both inputs; movement alone feels good."},
{week:"WEEK 2",title:"Combat + Bhuta / Pisacha AI",color:"#d4a017",goal:"Light, heavy and air strings land with weight; two enemy types make waves worth fighting.",items:["Light ×4, heavy launcher, air light ×3, air heavy dive, dodge with i-frames","Bhuta swarm-grab AI and Pisacha fast pack / wall-jump AI","Waves of 3, then 5, then 8 — spawn from pyres and the Ganga steps"],exit:"Clear all three waves without a health bar on screen and want another run."},
{week:"WEEK 3",title:"Combat Feel + Damru",color:"#e11d48",goal:"Hits feel like hits. The damru becomes the panic button players reach for.",items:["Hit-stop, camera shake, ash VFX on every connect; enemy flash and knockback tuning","Damru shockwave (Q / LB): 360° knockback, cooldown, latch shake-off","Health, death and instant restart — dying costs five seconds, not a loading screen"],exit:"A surrounded player escapes with the damru and grins instead of quitting."},
{week:"WEEK 4",title:"Vetala Mini-Boss + Stage Flow",color:"#8b5cf6",goal:"Stage 1 plays start to finish as a 10-minute slice a stranger can finish.",items:["Mini-boss: Vetala on the Pyre — long-arm grab, throw, burning body, weak after its slam","Stage flow: intro walk, waves, gate lock, mini-boss, clear, one Guru Skull line","Playtest with five people who have never seen the GDD; tune wave sizes from their deaths"],exit:"Success test below — replay without story."},
];

type PlaytestNote={id:string;value:{text:string};created_at?:string};
async function recordsApi(action:string,args:Record<string,unknown>){
  const response=await fetch("actions",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action,args})});
  const payload=await response.json().catch(()=>null);
  if(!response.ok||payload?.error)throw new Error(payload?.error||"Saved notes are unavailable right now.");
  return payload?.data;
}
function PlaytestNotes(){
  const [notes,setNotes]=useState<PlaytestNote[]>([]);
  const [draft,setDraft]=useState("");
  const [status,setStatus]=useState("Loading saved playtest notes…");
  const [busy,setBusy]=useState(false);
  const pendingKey=useRef<string|null>(null);
  const reload=async()=>{
    const data=await recordsApi("records.list",{collection:"playtest_notes"});
    setNotes(Array.isArray(data?.records)?data.records:[]);
  };
  useEffect(()=>{let live=true;(async()=>{try{const data=await recordsApi("records.list",{collection:"playtest_notes"});if(live){setNotes(Array.isArray(data?.records)?data.records:[]);setStatus("");}}catch{if(live)setStatus("Saved notes are unavailable right now.");}})();return()=>{live=false;};},[]);
  const addNote=async()=>{
    const text=draft.trim();
    if(!text){setStatus("Write a playtest note first.");return;}
    if(!pendingKey.current)pendingKey.current=typeof crypto!=="undefined"&&"randomUUID"in crypto?crypto.randomUUID():`note-${Date.now()}-${Math.random()}`;
    setBusy(true);
    try{
      await recordsApi("records.create",{collection:"playtest_notes",value:{text},idempotency_key:pendingKey.current});
      pendingKey.current=null;setDraft("");
      await reload();setStatus("Playtest note saved.");
    }catch(e){setStatus(e instanceof Error?e.message:"Could not save that note.");}
    setBusy(false);
  };
  const removeNote=async(id:string)=>{
    setBusy(true);
    try{await recordsApi("records.delete",{collection:"playtest_notes",id});await reload();setStatus("Playtest note deleted.");}
    catch(e){setStatus(e instanceof Error?e.message:"Could not delete that note.");}
    setBusy(false);
  };
  return <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
    <h3 className="font-display text-xl font-bold text-[var(--gold2)]">Playtest Notes</h3>
    <p className="text-sm text-[var(--ash2)] mt-1">Record what playtesters did in Stage 1 — especially whether they wanted to replay it without the story.</p>
    <div className="flex flex-col sm:flex-row gap-2 mt-4">
      <label className="sr-only" htmlFor="playtest-note">Playtest note</label>
      <input id="playtest-note" value={draft} onChange={e=>{setDraft(e.target.value);pendingKey.current=null;}} onKeyDown={e=>{if(e.key==="Enter")addNote();}} placeholder="e.g. Died to Pisacha wave, hit restart immediately" className="min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--ash)]"/>
      <button onClick={addNote} disabled={busy} className="rounded-xl bg-[var(--fire)] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{busy?"Saving…":"Add note"}</button>
    </div>
    {status&&<p role="status" className="text-sm text-[var(--ash2)] mt-3">{status}</p>}
    {notes.length===0?<p className="text-sm text-[var(--ash)] mt-3">No playtest notes yet.</p>:
    <ul className="mt-3 space-y-2">{notes.map(n=>(
      <li key={n.id} className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-3.5 py-3">
        <span className="min-w-0 flex-1 text-sm text-[var(--ash2)] [overflow-wrap:anywhere]">{n.value?.text}</span>
        <button onClick={()=>removeNote(n.id)} disabled={busy} aria-label="Delete playtest note" className="shrink-0 rounded-lg border border-[var(--line)] p-1.5 text-[var(--ash)] hover:text-[var(--fire)] disabled:opacity-60"><Trash2 size={15}/></button>
      </li>))}</ul>}
  </div>;
}

function PrototypePlan(){
  const [week,setWeek]=useState(0);
  const W=PROTO_WEEKS[week];
  const timeline:[string,string,string][]=[
    ["0:00–1:00","Intro walk","Dawn ghats, burning pyres, broken trishul in hand. Guru Skull delivers one line. Movement taught by walking, not text."],
    ["1:00–3:00","Wave 1 — Bhuta ×3","Swarm grabbers teach light ×4 and the latch shake-off. Forgiving, funny, fast."],
    ["3:00–5:00","Wave 2 — Pisacha ×5","Fast pack with wall-jumps teaches heavy launcher, air strings and watching your back."],
    ["5:00–7:00","Wave 3 — Mixed ×8","Bhuta + Pisacha together; first surround teaches the damru shockwave. Gate locks behind you."],
    ["7:00–9:00","Mini-Boss — Vetala on the Pyre","Long-arm grab and throw, burning body, weak window after its slam. Everything learned, examined."],
    ["9:00–10:00","Clear","Pyre collapses, gate opens toward the Ganga ghat. Guru Skull line. Stage clear — replay prompt."]];
  const buildOrder:[string,string][]=[
    ["1 · Arena","Kashi Smashana: pyres as landmarks and hazards, Ganga at the back, invisible walls, side camera with real 3D depth lanes — beat 'em up readability, PC 3D space."],
    ["2 · Hero Controller","Walk, run, ash dash, light, heavy, air string, dodge. No Bhairava Form yet — the base kit must be fun naked."],
    ["3 · Enemy AI","Bhuta and Pisacha only. Waves of 3 / 5 / 8. If two enemy types cannot make three good waves, forty types will not save the game."],
    ["4 · Combat Feel","Hit-stop, screen shake, ash VFX, damru shockwave, health, death, instant restart. Feel is the feature."],
    ["5 · Mini-Boss","Vetala on the Pyre: grab, throw, burning body, weak after the slam. One boss pattern, taught by the waves before it."],
    ["6 · Stage Flow","Intro, waves, gate lock, mini-boss, clear, Guru Skull line. A beginning, a middle and an end in 10 minutes."]];
  const checklist:[string,string[]][]=[
    ["Arena",["Pyres, Ganga edge, invisible walls placed","Side camera + 3D depth lanes readable at 1080p and ultrawide","Gate lock / unlock triggers working"]],
    ["Hero",["Walk / run / ash dash / jump","Light ×4 · heavy launcher · air ×3 · air dive · dodge i-frames","Keyboard + mouse and controller parity"]],
    ["Enemies",["Bhuta swarm grab + latch shake-off","Pisacha pack + wall-jump","Waves 3 / 5 / 8 spawning cleanly"]],
    ["Feel",["Hit-stop + shake + ash VFX tuned","Damru shockwave with cooldown","Health, death, instant restart"]],
    ["Mini-Boss",["Vetala grab / throw / burning body","Weak window after the slam","Boss health bar + gate arena lock"]],
    ["Flow",["Intro walk + Guru Skull line","Clear state + replay prompt","60 FPS locked on minimum-spec PC"]]];
  return <div>
    <div className="rounded-2xl border-2 border-[var(--fire)] bg-[var(--surface)] p-5 sm:p-6 mb-4">
      <p className="flex items-center gap-2 text-[11px] tracking-[.25em] font-bold text-[var(--fire)]"><Target size={15}/> THE GOAL</p>
      <p className="font-display text-xl sm:text-2xl font-bold mt-2 leading-snug">Prove the beat 'em up is fun in Unreal on PC — Stage 1, Kashi Smashana, 10 minutes, nothing else.</p>
      <p className="text-sm text-[var(--ash2)] mt-2 leading-relaxed">No Bhairava Form, no tantra tree, no other lokas, no co-op. One arena, one hero, two enemy types, one mini-boss. If Stage 1 is not fun, the other 77 stages do not matter.</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {["UNREAL ENGINE","PC ONLY","10-MINUTE SLICE","1 ARENA","2 ENEMY TYPES","1 MINI-BOSS"].map(p=>(
          <span key={p} className="rounded-full border border-[var(--gold)]/60 bg-[var(--bg2)] px-3 py-1 text-[11px] font-bold tracking-[.15em] text-[var(--gold2)]">{p}</span>))}
      </div>
    </div>

    <h3 className="font-display text-xl font-bold text-[var(--gold2)] mt-6 mb-3 flex items-center gap-2"><Timer size={19} className="text-[var(--fire)]"/>The 10 Minutes, Minute by Minute</h3>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
      {timeline.map(t=>(
        <div key={t[0]} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <p className="text-xs font-bold tracking-[.15em] text-[var(--fire)]">{t[0]}</p>
          <p className="font-display font-bold mt-1">{t[1]}</p>
          <p className="text-sm text-[var(--ash2)] mt-1 leading-relaxed">{t[2]}</p>
        </div>))}
    </div>
    <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
      <span className="text-[var(--ash)]">Wave sizes:</span>
      {[3,5,8].map((n,i)=>(
        <span key={n} className="flex items-center gap-2">
          <span className="rounded-lg border border-[var(--line)] bg-[var(--bg2)] px-3 py-1.5 font-semibold">{["Bhuta","Pisacha","Mixed"][i]} ×{n}</span>
          {i<2&&<ArrowRight size={15} className="text-[var(--gold)]"/>}
        </span>))}
      <span className="text-[var(--ash)]">then the Vetala.</span>
    </div>

    <h3 className="font-display text-xl font-bold text-[var(--gold2)] mt-8 mb-3 flex items-center gap-2"><Hammer size={19} className="text-[var(--fire)]"/>Build Order — In This Order, No Skipping</h3>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
      {buildOrder.map(b=>(
        <div key={b[0]} className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] p-4">
          <p className="font-display font-bold text-[var(--gold2)]">{b[0]}</p>
          <p className="text-sm text-[var(--ash2)] mt-1.5 leading-relaxed">{b[1]}</p>
        </div>))}
    </div>

    <div className="rounded-2xl border border-[var(--gold)] bg-[var(--surface)] p-5 mt-6 text-center">
      <p className="text-[11px] tracking-[.25em] font-bold text-[var(--gold2)]">SUCCESS TEST</p>
      <p className="font-display text-xl sm:text-2xl font-black mt-2 leading-snug">The player wants to replay Stage 1 — without the story.</p>
      <p className="text-sm text-[var(--ash2)] mt-2 max-w-2xl mx-auto">Strip the intro and the Guru Skull line. If a playtester still hits restart to fight the waves and the Vetala cleaner, faster, with a better style rank — the core loop works and the descent gets built. If they only ask what happens next in the story, the combat goes back to Week 2.</p>
    </div>

    <h3 className="font-display text-xl font-bold text-[var(--gold2)] mt-8 mb-3">Milestones — Week 1 to Week 4</h3>
    <div className="no-print flex flex-wrap gap-2 mb-3">
      {PROTO_WEEKS.map((w,i)=>(
        <button key={w.week} onClick={()=>setWeek(i)} className={`px-3.5 py-1.5 rounded-full border text-sm transition ${week===i?"text-black font-semibold":"border-[var(--line)] bg-[var(--surface)] text-[var(--ash2)]"}`}
          style={week===i?{background:w.color,borderColor:w.color}:{}}>{w.week} — {w.title}</button>))}
    </div>
    <div className="rounded-2xl border bg-[var(--surface)] p-5 mb-4" style={{borderColor:W.color}}>
      <p className="text-[11px] tracking-[.25em] font-bold" style={{color:W.color}}>{W.week}</p>
      <h4 className="font-display text-2xl font-black mt-1">{W.title}</h4>
      <p className="text-sm text-[var(--ash2)] mt-1.5">{W.goal}</p>
      <ul className="mt-3 space-y-1.5 text-sm text-[var(--ash2)]">
        {W.items.map(it=><li key={it} className="flex gap-2"><span style={{color:W.color}}>◆</span><span>{it}</span></li>)}
      </ul>
      <p className="text-sm mt-3 pt-3 border-t border-[var(--line)]"><b className="text-[var(--gold2)]">Exit criteria:</b> {W.exit}</p>
    </div>
    <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
      <table className="w-full text-sm min-w-[620px]">
        <thead><tr className="bg-[var(--surface2)] text-left"><th className="p-3 font-display text-[var(--gold2)]">Week</th><th className="p-3 font-display text-[var(--gold2)]">Milestone</th><th className="p-3 font-display text-[var(--gold2)]">Deliverable</th><th className="p-3 font-display text-[var(--gold2)]">Exit criteria</th></tr></thead>
        <tbody className="[&_td]:p-3 [&_td]:align-top [&_tr]:border-t [&_tr]:border-[var(--line)] text-[var(--ash2)]">
          {PROTO_WEEKS.map((w,i)=>(
            <tr key={w.week} className={week===i?"bg-[var(--surface2)]":""}>
              <td className="font-display font-bold whitespace-nowrap" style={{color:w.color}}>{w.week}</td>
              <td className="font-semibold text-[var(--text)]">{w.title}</td>
              <td>{w.items.join(" · ")}</td>
              <td>{w.exit}</td>
            </tr>))}
        </tbody>
      </table>
    </div>

    <h3 className="font-display text-xl font-bold text-[var(--gold2)] mt-8 mb-3 flex items-center gap-2"><ListChecks size={19} className="text-[var(--fire)]"/>Prototype Checklist</h3>
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
      {checklist.map(([group,items])=>(
        <div key={group} className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] p-4">
          <p className="font-display font-bold text-[var(--gold2)]">{group}</p>
          <ul className="mt-2 space-y-1.5 text-sm text-[var(--ash2)]">
            {items.map(it=><li key={it} className="flex gap-2"><span className="text-[var(--ash)]">☐</span><span>{it}</span></li>)}
          </ul>
        </div>))}
    </div>
    <PlaytestNotes/>
    <p className="text-sm text-[var(--ash)] mt-4">Explicitly out of the prototype: Bhairava Form, tantra tree, trishul throw forks, co-op, other fighters, other lokas, save system beyond restart. Each enters only after the success test passes — in the order the descent unlocks them.</p>
  </div>;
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
          <div className="flex flex-col items-center text-center mb-8"><Trishul size={56}/><p className="font-display font-black tracking-[.25em] mt-3">BHAIRAVA</p><p className="text-xs text-[var(--ash)] mt-1">Blood of the Smashana<br/>Game Design Document v1.2<br/><span className="text-[var(--gold2)] font-semibold">PC only · Steam</span></p></div>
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

        {/* GAME PROGRESSION TREE */}
        <section id="game-tree"><H sub="The whole descent on one spine: Kashi to Kailasa and back. Unlocks branch left, the growing army and rising difficulty branch right.">Game Progression Tree</H>
          <GameTree/>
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

        {/* HERO MOVE LIST */}
        <section id="moves"><H sub="Every move the Aghori owns, on PC keyboard + mouse and controller — core kit, the three tantra branches, and how the other four fighters reuse the same inputs.">Hero Move List</H>
          <MoveList/>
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
        <section id="enemies"><H sub="The full roster, loka by loka — every enemy's role, its attack, and the weakness the player has already earned by the time they meet it. Filter by loka or read the whole descent.">Enemy List per Loka</H>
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
          <EnemyList/>
        </section>

        {/* PROGRESSION */}
        <section id="progression"><H>Progression</H>
          <div className="grid sm:grid-cols-3 gap-3">
            <Card title="Ash & Rudraksha">Ash (common) buys moves and health. Rudraksha beads (hidden, 108 total) unlock tantra-tree capstones — one full mala for completionists.</Card>
            <Card title="Tantra Tree">Three branches per fighter: Trishul (damage/throw), Damru (control/cooldown), Kapala (soul economy). Respec free at any pyre shrine.</Card>
            <Card title="Prongs as Power">Each recovered prong is a permanent moveset upgrade: forked throw (46), storm recall (61), full trishul + Bhairava Form mastery (78).</Card>
          </div>
        </section>

        {/* CHARACTER PROGRESSION TREE */}
        <section id="character-tree"><H sub="Four branches for the Aghori, six tiers aligned to the six lokas — plus a three-branch tree for every fighter who joins the descent.">Character Progression Tree</H>
          <CharacterTree/>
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
                  ["Parry (Kapala counter)","C (tap on impact)","LT (tap on impact)"],
                  ["Grab / throw (staggered enemy)","E (context prompt)","A (context prompt)"],
                  ["Lock-on","Tab / Middle mouse","R3 (right stick click)"],
                  ["Interact / co-op ping","E","D-pad ↑"],
                  ["Pause / Map of the descent","Esc / M","Menu / View"]].map(r=>(
                  <tr key={r[0]}><td className="font-semibold text-[var(--text)]">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[var(--ash)] mt-3">Every binding is remappable on both schemes. Vibration on damru and boss gates (toggleable), stick deadzone and mouse sensitivity sliders, and separate aim-assist strength for controller trishul throws.</p>
        </section>

        {/* FIRST PLAYABLE PROTOTYPE */}
        <section id="prototype"><H sub="Stage 1 — Kashi Smashana — as a 10-minute Unreal slice on PC. Build order, minute-by-minute flow, Week 1–4 milestones and the checklist that gates the other 77 stages.">First Playable Prototype Plan</H>
          <PrototypePlan/>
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
            <p className="text-xs text-[var(--ash)] mt-1 flex items-center justify-center gap-1.5"><Heart size={12} className="text-[var(--fire)]"/> GDD v1.2 · PC / Steam · 78 stages · 6 lokas · 1 gatekeeper</p>
          </footer>
        </section>
      </main>
    </div>
  </div>);
}
