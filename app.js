const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const state = { own: "Akali", lane: "", enemies: ["", "", "", "", ""], champions: [] };
const FALLBACK = ["Aatrox","Ahri","Akali","Akshan","Alistar","Amumu","Anivia","Annie","Aphelios","Ashe","Aurelion Sol","Azir","Bard","Bel'Veth","Blitzcrank","Brand","Braum","Briar","Caitlyn","Camille","Cassiopeia","Cho'Gath","Corki","Darius","Diana","Dr. Mundo","Draven","Ekko","Elise","Evelynn","Ezreal","Fiddlesticks","Fiora","Fizz","Galio","Gangplank","Garen","Gnar","Gragas","Graves","Gwen","Hecarim","Heimerdinger","Hwei","Illaoi","Irelia","Ivern","Janna","Jarvan IV","Jax","Jayce","Jhin","Jinx","K'Sante","Kai'Sa","Kalista","Karma","Karthus","Kassadin","Katarina","Kayle","Kayn","Kennen","Kha'Zix","Kindred","Kled","Kog'Maw","LeBlanc","Lee Sin","Leona","Lillia","Lissandra","Lucian","Lulu","Lux","Malphite","Malzahar","Maokai","Master Yi","Mel","Milio","Miss Fortune","Mordekaiser","Morgana","Naafiri","Nami","Nasus","Nautilus","Neeko","Nidalee","Nilah","Nocturne","Nunu & Willump","Olaf","Orianna","Ornn","Pantheon","Poppy","Pyke","Qiyana","Quinn","Rakan","Rammus","Rek'Sai","Rell","Renata Glasc","Renekton","Rengar","Riven","Rumble","Ryze","Samira","Sejuani","Senna","Seraphine","Sett","Shaco","Shen","Shyvana","Singed","Sion","Sivir","Skarner","Smolder","Sona","Soraka","Swain","Sylas","Syndra","Tahm Kench","Taliyah","Talon","Taric","Teemo","Thresh","Tristana","Trundle","Tryndamere","Twisted Fate","Twitch","Udyr","Urgot","Varus","Vayne","Veigar","Vel'Koz","Vex","Vi","Viego","Viktor","Vladimir","Volibear","Warwick","Wukong","Xayah","Xerath","Xin Zhao","Yasuo","Yone","Yorick","Yuumi","Zac","Zed","Zeri","Ziggs","Zilean","Zoe","Zyra"];
const known = {
  "Syndra": {tags:["ranged","burst","hardCC"], lane:"Syndra's E is the key control spell. Respect its stun angle, especially when spheres are already on the ground. Her range makes careless Q approaches expensive."},
  "Lee Sin": {tags:["earlyGank","engage","burst","displacement"], note:"Lee Sin can punish pushed waves and can turn a seemingly safe all-in with his kick. Track his position before committing deep."},
  "Jinx": {tags:["scaling","immobile","reset"], note:"Jinx is vulnerable to flank access, but her passive can rapidly turn a fight after the first takedown. Avoid giving her a cleanup fight."},
  "Leona": {tags:["hardCC","engage","tank"], note:"Respect point-and-click follow-up CC and avoid entering fights before her engage tools are accounted for."},
  "Nautilus": {tags:["hardCC","engage","tank"], note:"Track hook and passive root. A committed dive can be stopped by layered lockdown."},
  "Malzahar": {tags:["hardCC","ranged","suppression"], note:"His suppression is a major commitment check. Do not assume shroud alone makes an all-in safe."},
  "Morgana": {tags:["hardCC","ranged"], note:"Black Shield and binding can disrupt your entry or protect the carry. Bait the binding before committing."},
  "Lulu": {tags:["peel","antiDive"], note:"Polymorph and ultimate can deny an assassin's burst window. Try to draw defensive spells before the decisive engage."},
  "Janna": {tags:["peel","antiDive"], note:"Disengage and knockback tools can interrupt your access. Look for cooldown windows or a flank that forces her to choose a target."},
  "Vex": {tags:["antiDash","burst","hardCC"], lane:"Vex is especially dangerous when her Gloom mark is ready. Avoid repeatedly dashing into her while the mark is available; bait it, then look for a window."},
  "Galio": {tags:["antiDive","hardCC","tank"], lane:"Galio's taunt and magic-damage defenses make predictable all-ins difficult. Short trades and wave/roam timing are often more reliable than forcing a straight duel."},
  "Annie": {tags:["burst","hardCC","ranged"], lane:"Track her stun indicator. Do not take a committed trade while her passive stun is ready unless you can avoid or survive the follow-up."},
  "Ahri": {tags:["ranged","pick"], lane:"Respect Charm before using your mobility aggressively. Her ultimate gives her multiple chances to reposition, so avoid spending every gap closer at once."},
  "Zed": {tags:["burst","assassin"], lane:"Track shadow placement and avoid predictable shuriken angles. Keep enough space to respond to his ultimate mark rather than automatically trading back."},
  "Yasuo": {tags:["melee","extendedTrade"], lane:"Watch his minion-dash routes and wind wall timing. Avoid extended trades in a large minion wave where he can keep repositioning."},
  "Orianna": {tags:["ranged","burst","teamfight"], lane:"Track the ball before stepping up. Her zone control and ultimate are more dangerous when you enter through a predictable choke."}
};
const runeLogic = {
  Akali: {
    short:"For a ranged burst lane, consider a burst-oriented page when you can reliably reach and proc it. A sustained-fight page is more attractive when the enemy team is durable and fights will last.",
    detail:"Resolve secondary can help stabilize a difficult poke or burst lane; an offensive secondary is more attractive when you expect to control the lane and convert trades into kills."
  },
  Katarina: {
    short:"Choose between burst-focused and sustained-fight keystones based on whether the enemy team is mostly fragile or likely to force extended fights. Your ability to safely enter resets matters more than a one-size-fits-all page.",
    detail:"A defensive secondary can help against reliable lane pressure or lockdown. An offensive secondary is more appealing when you have room to roam and snowball."
  },
  Thresh: {
    short:"Prioritize a support page that matches your job: reliable engage and durability when you are the primary initiator; more defensive/peel value when your team needs you to protect a carry.",
    detail:"Adjust defensive minor runes to the enemy's damage profile and lane pressure. The enemy bot-lane pairing matters as much as the support matchup."
  }
};
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderEnemies(){
  $("#enemyGrid").innerHTML = state.enemies.map((name,i)=>`<div class="enemy-slot ${name?"filled":""}"><span class="slot-num">ENEMY ${i+1}</span>${name?`<span class="slot-name">${safe(name)}</span><button type="button" aria-label="Remove ${safe(name)}" data-remove="${i}">×</button>`:"<span>Empty slot</span>"}</div>`).join("");
  $("#selectedCount").textContent = `${state.enemies.filter(Boolean).length} of 5 enemy champions selected`;
  $$("[data-remove]").forEach(b=>b.addEventListener("click",()=>{state.enemies[Number(b.dataset.remove)]="";renderEnemies();}));
}
function setupSearch(inputSel,boxSel,onPick,exclude=()=>[]){
  const input=$(inputSel), box=$(boxSel);
  function show(){
    const q=input.value.trim().toLowerCase();
    if(!q){box.classList.remove("open");box.innerHTML="";return;}
    const matches=state.champions.filter(n=>n.toLowerCase().includes(q)&&!exclude().includes(n)).slice(0,7);
    box.innerHTML=matches.length?matches.map(n=>`<button class="suggestion" type="button" data-name="${safe(n)}">${safe(n)}</button>`).join(""):`<div class="suggestion">No champion found</div>`;
    box.classList.add("open");
    box.querySelectorAll("[data-name]").forEach(b=>b.addEventListener("click",()=>{onPick(b.dataset.name);input.value="";box.classList.remove("open");box.innerHTML="";}));
  }
  input.addEventListener("input",show);
  input.addEventListener("focus",show);
  document.addEventListener("click",e=>{if(!e.target.closest(".search-wrap"))box.classList.remove("open");});
}
function setOwn(name){state.own=name;$$("[data-own]").forEach(b=>b.classList.toggle("active",b.dataset.own===name));}
function analyze(){
  const own=state.own, lane=state.lane, enemies=state.enemies.filter(Boolean), tags=new Set(enemies.flatMap(n=>known[n]?.tags||[]));
  const fullLane=lane?known[lane]?.lane||`${lane} matchup: identify the opponent's most important crowd-control or defensive cooldown before committing. Avoid spending all mobility at once; use short, repeatable trades until a clear cooldown or positioning mistake creates an all-in window.`:"No lane opponent entered. Add your direct opponent for precise lane trading notes.";
  const danger=[];
  if(tags.has("hardCC")||tags.has("suppression"))danger.push("Layered crowd control is your biggest commitment risk. Track the key stun, root, taunt, or suppression before using your full entry.");
  if(tags.has("earlyGank"))danger.push("Respect early jungle pressure. Keep the wave in a position where you can retreat and avoid chasing beyond safe vision.");
  if(tags.has("antiDive")||tags.has("peel"))danger.push("The enemy has tools to deny your access. Force defensive cooldowns or approach from a flank rather than entering front-to-back.");
  if(tags.has("scaling")||tags.has("reset"))danger.push("Do not let the enemy carry clean up a low-health fight. Prioritize access to the carry while preserving an exit route.");
  if(tags.has("tank"))danger.push("Avoid spending your entire rotation on the frontline unless your team can follow up. Look for a route to the backline.");
  if(!danger.length)danger.push("Enemy composition is incomplete or lacks known threat tags. Keep tracking unlisted crowd control and peel tools as picks are revealed.");
  const rune=runeLogic[own];
  const laneTips=own==="Akali"
    ? ["Use Q spacing and passive movement to take controlled trades rather than forcing every time you have energy.","Against ranged control, preserve E or shroud as part of your escape plan; do not spend every tool just to touch the opponent.","Look to punish a major control spell on cooldown, then disengage before jungle or support follow-up arrives."]
    : own==="Katarina"
    ? ["Treat dagger placement and the opponent's interrupt cooldown as the center of every trade.","Do not commit E into a wave or champion cluster if the enemy still has reliable crowd control available.","Look for reset opportunities after key defensive spells are used; a failed first entry can leave you with no safe exit."]
    : ["Use brush control and threat of hook to create space; you do not need to throw Q every time it is available.","Flay can interrupt or peel as well as start a fight. Decide whether your job is to engage or protect your carry before the fight begins.","Track the enemy lane's engage range and jungler position before walking forward to contest vision."];
  const plan=own==="Thresh"
    ? ["Decide whether you are the primary engage or the main peel tool; do not abandon your carry if the enemy has divers.","Use fog and flank angles to threaten hooks, then save Flay or lantern for the follow-up that matters most.","In teamfights, protect the highest-value carry and use your ultimate to control space rather than automatically opening with it."]
    : ["Look for side angles and fog-of-war entries instead of approaching through the enemy frontline.","Track the enemy's most reliable interrupt before committing your full combo. Enter after key control spells are used or baited.","Your best fight is usually a fast pick or a clean backline access window, not a prolonged front-to-back fight into every defensive cooldown."];
  $("#resultTitle").textContent=`${own} vs. ${lane||"unknown lane matchup"}`;
  $("#runeTitle").textContent="Choose by lane + full draft";
  $("#runeBody").innerHTML=`<p>${safe(rune.short)}</p><p>${safe(rune.detail)}</p><div class="callout">Draft read: ${tags.has("hardCC")||tags.has("suppression")?"High crowd-control caution.":tags.has("tank")?"Durable targets present.":"No dominant known composition tag yet."} Confirm the exact rune page against the current patch before locking.</div>`;
  $("#tradeBody").innerHTML=`<p>${safe(fullLane)}</p><ul>${laneTips.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`;
  $("#threatBody").innerHTML=`<ul>${danger.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>${enemies.length?`<div class="callout">Enemy picks: ${safe(enemies.join(", "))}</div>`:""}`;
  $("#strategyBody").innerHTML=`<ul>${plan.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`;
  $("#guideStatus").textContent="Prototype guidance: strategic framework and selected champion notes, not live win-rate, pick-rate, or verified patch-specific rune statistics. Matchup coverage will be expanded and reviewed.";
  $("#results").hidden=false;$("#results").scrollIntoView({behavior:"smooth",block:"start"});
}
async function loadRoster(){
  state.champions=FALLBACK;
  try{
    const versions=await fetch("https://ddragon.leagueoflegends.com/api/versions.json",{cache:"no-store"}).then(r=>r.json());
    const version=versions[0];
    const data=await fetch(`https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`).then(r=>r.json());
    state.champions=Object.values(data.data).map(c=>c.name).sort((a,b)=>a.localeCompare(b));
    $("#patchLabel").textContent=`Data ${version}`;
  }catch(e){$("#patchLabel").textContent="Offline roster";}
}
$$("[data-own]").forEach(b=>b.addEventListener("click",()=>setOwn(b.dataset.own)));
setupSearch("#laneOpponent","#laneSuggestions",n=>{state.lane=n;$("#laneOpponent").value=n;});
setupSearch("#enemySearch","#enemySuggestions",n=>{const i=state.enemies.findIndex(x=>!x);if(i<0){$("#selectedCount").textContent="All five enemy slots are filled.";return;}state.enemies[i]=n;renderEnemies();},()=>state.enemies);
$("#clearDraft").addEventListener("click",()=>{state.enemies=["","","","",""];renderEnemies();});
$("#analyzeBtn").addEventListener("click",analyze);
$("#editDraft").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
setOwn("Akali");renderEnemies();loadRoster();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
