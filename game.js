(() => {
"use strict";
const $ = id => document.getElementById(id);
const today = new Date();
const dateKey = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
const STORE = "dailyMind_v1";
let data = loadData(), lang = localStorage.getItem("dm_lang") || "fr";
let screen = "home", selected = null, current = null, mode = "daily", answers = [], practiceCount = 0, dailyAttempt = 0, progressionSessionScore = 0;
const I18N = {
 fr:{tag:"Le défi cérébral quotidien",today:"DÉFI DU JOUR",welcome:"Trois défis.<br><em>Un esprit affûté.</em>",intro:"Quelques minutes pour faire travailler tes neurones.",progress:"PROGRESSION DU JOUR",score:"SCORE",practice:"POUR S'ENTRAÎNER",practiceTitle:"Parcours permanent",unlimited:"Sans limite",practiceName:"Continuer ma progression",practiceDesc:"Enchaîne les épreuves sans limite, cumule des points et fais progresser ton niveau.",streak:"SÉRIE",days:"jours consécutifs",best:"MEILLEUR SCORE",alltime:"tous les temps",home:"Accueil",stats:"Statistiques",back:"Accueil",daily:"DÉFI DU JOUR",practiceMode:"PROGRESSION",easy:"FACILE",medium:"INTERMÉDIAIRE",hard:"DIFFICILE",logic:"Logique",logicSub:"Trouve la suite.",observe:"Observation",observeSub:"Repère l'intrus.",speed:"Calcul mental",speedSub:"Fais le bon calcul.",question:"ÉPREUVE",of:"SUR",time:"À TON RYTHME",validate:"Valider ma réponse",continue:"Continuer",choose:"Choisis une réponse pour continuer.",correct:"Bonne réponse !",wrong:"Pas tout à fait. La bonne réponse est ",foot:"Pas de pression : réfléchis à ton rythme.",done:"DÉFI TERMINÉ",great:"Bien joué !",completed:"Tu as terminé les trois épreuves du jour.",points:"POINTS",resultHome:"Retour à l'accueil",journey:"TON PARCOURS",statsTitle:"Statistiques",played:"JOURS JOUÉS",total:"POINTS CUMULÉS",bestDay:"MEILLEUR JOUR",streakNow:"SÉRIE ACTUELLE",history:"Historique récent",empty:"Tes résultats apparaîtront ici après ta première partie.",reset:"Réinitialiser mes données",confirm:"Effacer tous tes scores et ton historique ?",dailyDone:"Défi du jour terminé",play:"À FAIRE",finished:"TERMINÉ",start:"Commencer",gameNumber:"Partie",playDaily:"JOUER",levelLabel:"NIVEAU",sessionLabel:"SESSION",earned:"+",day:"Jour",pts:"pts",noData:"Aucune donnée",todayDone:"Tu as déjà terminé le défi du jour. Reviens demain !",practiceEnd:"Encore une partie ?",yes:"Oui, rejouer",no:"Retour à l'accueil"},
 en:{tag:"The daily brain challenge",today:"DAILY CHALLENGE",welcome:"Three challenges.<br><em>One sharper mind.</em>",intro:"A few minutes to give your brain a workout.",progress:"TODAY'S PROGRESS",score:"SCORE",practice:"PRACTICE",practiceTitle:"Endless progression",unlimited:"Unlimited",practiceName:"Continue my progress",practiceDesc:"Play without limits, earn points and advance through the levels.",streak:"STREAK",days:"days in a row",best:"BEST SCORE",alltime:"all time",home:"Home",stats:"Stats",back:"Home",daily:"DAILY CHALLENGE",practiceMode:"PROGRESSION",easy:"EASY",medium:"MEDIUM",hard:"HARD",logic:"Logic",logicSub:"Find the next number.",observe:"Observation",observeSub:"Spot the odd one out.",speed:"Mental maths",speedSub:"Solve the calculation.",question:"CHALLENGE",of:"OF",time:"NO RUSH",validate:"Check my answer",continue:"Continue",choose:"Choose an answer to continue.",correct:"Correct answer!",wrong:"Not quite. The answer is ",foot:"No pressure: take your time.",done:"CHALLENGE COMPLETE",great:"Well done!",completed:"You completed all three challenges today.",points:"POINTS",resultHome:"Back to home",journey:"YOUR JOURNEY",statsTitle:"Statistics",played:"DAYS PLAYED",total:"TOTAL POINTS",bestDay:"BEST DAY",streakNow:"CURRENT STREAK",history:"Recent history",empty:"Your results will appear here after your first game.",reset:"Reset my data",confirm:"Delete all your scores and history?",dailyDone:"Daily challenge completed",play:"TO DO",finished:"DONE",start:"Start",gameNumber:"Game",playDaily:"PLAY",levelLabel:"LEVEL",sessionLabel:"SESSION",earned:"+",day:"Day",pts:"pts",noData:"No data",todayDone:"You have already completed today's challenge. Come back tomorrow!",practiceEnd:"Another round?",yes:"Yes, play again",no:"Back to home"}
};
const t = k => I18N[lang][k] || k;
function loadData(){try{const d=JSON.parse(localStorage.getItem(STORE))||{};d.days=d.days||{};d.practice=d.practice||0;d.progression=d.progression||{points:0,answered:0,correct:0,sessions:0,bestSession:0};d.activityDays=d.activityDays||{};return d}catch(e){return {days:{},practice:0,progression:{points:0,answered:0,correct:0,sessions:0,bestSession:0},activityDays:{}}}}
function save(){localStorage.setItem(STORE,JSON.stringify(data))}
function dateObj(k){return new Date(k+"T12:00:00")}
function dayDiff(a,b){return Math.round((dateObj(b)-dateObj(a))/86400000)}
function markActiveDay(){data.activityDays[dateKey]=true;save()}
function getStreak(){let keys=[...new Set([...Object.keys(data.activityDays),...Object.keys(data.days).filter(k=>data.days[k].completed)])].sort().reverse();if(!keys.length)return 0;let cursor=keys[0],n=1;if(dayDiff(cursor,dateKey)>1)return 0;for(let i=1;i<keys.length;i++){if(dayDiff(keys[i],cursor)===1){n++;cursor=keys[i]}else break}return n}
function getAttempts(day){if(Array.isArray(day.attempts))return day.attempts;return day.completed?[{answers:day.answers||[],score:day.score||0,completed:true}]:[]}
function getBest(){return Math.max(0,...Object.values(data.days).flatMap(x=>getAttempts(x).map(a=>a.score||0)),data.progression.bestSession||0)}
function getProgressLevel(){return Math.floor((data.progression.correct||0)/5)+1}
function getProgressDifficulty(){return getProgressLevel()===1?"easy":getProgressLevel()===2?"medium":"hard"}
function dailyLevel(i){return i===0?"easy":i===1?"medium":"hard"}
function seeded(seed){let x=0;for(let i=0;i<seed.length;i++)x=(x*31+seed.charCodeAt(i))>>>0;return ()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function makeQuestion(type,level,seed){
 const rand=seeded(seed+type+level), pick=a=>a[Math.floor(rand()*a.length)];
 if(type==="logic"){
  const sets={easy:[[2,4,6,8,10],[3,6,9,12,15],[1,2,4,8,16],[5,10,15,20,25]],medium:[[2,5,10,17,26],[1,4,9,16,25],[3,6,12,24,48],[2,6,12,20,30]],hard:[[1,1,2,3,5,8],[2,3,5,8,13,21],[1,4,9,16,25,36],[2,3,5,7,11,13]]};
  let s=pick(sets[level]),shown=s.slice(0,-1),ans=s[s.length-1],step=level==="easy"?2:level==="medium"?3:4;
  if(level==="hard"&&s[0]===1&&s[1]===1)shown=s.slice(0,5);
  let opts=new Set([ans]);while(opts.size<4){let delta=Math.ceil(rand()*step*3);opts.add(Math.max(1,ans+(rand()>.5?delta:-delta)))} 
  return {type,title:"logic",subtitle:"logicSub",icon:"∑",prompt:lang==="fr"?"Quel nombre complète cette suite ?":"Which number completes this sequence?",visual:shown.join("   ·   ")+"   ·   ?",answer:String(ans),options:[...opts].sort((a,b)=>a-b).map(String)};
 }
 if(type==="observe"){
  const shapes=["●","◆","▲","■","⬟","✦"],target=pick(shapes),other=pick(shapes.filter(x=>x!==target)),arr=Array(8).fill(other);let pos=Math.floor(rand()*8);arr[pos]=target;
  return {type,title:"observe",subtitle:"observeSub",icon:"◈",prompt:lang==="fr"?"Quel symbole est différent des autres ?":"Which symbol is different from the others?",visual:arr.join("   "),answer:target,options:[...new Set([target,...shapes.filter(x=>x!==target).sort(()=>rand()-.5).slice(0,3)])]};
 }
 let a=Math.floor(rand()*(level==="easy"?9:level==="medium"?20:40))+2,b=Math.floor(rand()*(level==="easy"?9:level==="medium"?20:40))+2,op=level==="easy"?pick(["+","−"]):level==="medium"?pick(["+","−","×"]):pick(["−","×"]);
 let ans=op==="+"?a+b:op==="−"?Math.abs(a-b):a*b;if(op==="−"&&b>a)[a,b]=[b,a];
 let opts=new Set([ans]);while(opts.size<4)opts.add(Math.max(0,ans+Math.floor(rand()*13)-6));
 return {type,title:"speed",subtitle:"speedSub",icon:"×",prompt:lang==="fr"?"Combien font :":"What is:",visual:`${a} ${op} ${b} = ?`,answer:String(ans),options:[...opts].sort((x,y)=>x-y).map(String)};
}
function dailyQuestions(attempt=0){return ["logic","observe","speed"].map((x,i)=>makeQuestion(x,dailyLevel(i),dateKey+"-attempt-"+attempt))}
function getToday(){return data.days[dateKey]||{completed:false,answers:[],score:0,attempts:[]}}
function show(name){screen=name;["homeScreen","gameScreen","resultScreen","statsScreen"].forEach(id=>$(id).classList.toggle("hidden",id!==name+"Screen"));$("homeNav").classList.toggle("active",name==="home");$("statsNav").classList.toggle("active",name==="stats");}
function renderHome(){
 const d=getToday(),qs=dailyQuestions();$("dateText").textContent=new Intl.DateTimeFormat(lang==="fr"?"fr-FR":"en-US",{weekday:"long",day:"numeric",month:"long"}).format(today);
 $("progressValue").textContent=`${d.answers.length}/3`; $("todayScore").textContent=d.score||0;$("progressBar").style.width=(d.answers.length/3*100)+"%";
 $("challengeList").innerHTML=qs.map((q,i)=>{let done=!!d.answers[i];return `<div class="challenge-row ${done?"done":""}"><span class="challenge-symbol">${q.icon}</span><span class="challenge-info"><strong>${t(q.title)}</strong><small>${t(q.subtitle)}</small></span><span class="challenge-state">${done?"✓ "+t("finished"):t("play")}</span></div>`}).join("");
 $("streakValue").innerHTML=`${getStreak()} <span>🔥</span>`;$("bestValue").textContent=getBest();$("progressionTotal").textContent=`${data.progression.points||0} ${t("pts")} · ${t("levelLabel")} ${getProgressLevel()}`;
}
function renderStats(){
  const keys=Object.keys(data.days).filter(k=>getAttempts(data.days[k]).length>0).sort().reverse();
  const runs=keys.flatMap(k=>getAttempts(data.days[k]).map((a,i)=>({date:k,score:a.score||0,number:i+1}))).sort((a,b)=>a.date===b.date?b.number-a.number:b.date.localeCompare(a.date));
  const activeDays=[...new Set([...Object.keys(data.activityDays||{}),...keys])];$("totalDays").textContent=activeDays.length;$("totalPoints").textContent=runs.reduce((s,a)=>s+a.score,0)+(data.progression.points||0);$("bestRun").textContent=getBest();$("currentStreak").textContent=getStreak();
  $("historyList").innerHTML=runs.length?runs.slice(0,10).map(a=>`<div class="history-line"><span>${new Intl.DateTimeFormat(lang==="fr"?"fr-FR":"en-US",{day:"numeric",month:"short",year:"numeric"}).format(dateObj(a.date))} · ${t("gameNumber")} ${a.number}</span><strong>${a.score} ${t("pts")}</strong></div>`).join(""):`<div class="empty-history">${t("empty")}</div>`;
 }
function begin(which){
 mode=which;answers=[];practiceCount=0;progressionSessionScore=0;if(mode==="practice"){data.progression.sessions=(data.progression.sessions||0)+1;markActiveDay()}else markActiveDay();
 startQuestion(0);
}
function startQuestion(index){
 selected=null;let q;
 if(mode==="daily")q=dailyQuestions(dailyAttempt)[index];else q=makeQuestion(["logic","observe","speed"][(data.progression.answered||0)%3],getProgressDifficulty(),dateKey+"progression"+(data.progression.answered||0)+"-"+Date.now());
 current={...q,index};show("game");$("gameModeLabel").textContent=t(mode==="daily"?"daily":"practiceMode");$("levelPill").textContent=t(mode==="daily"?dailyLevel(index):getProgressDifficulty());$("gameIcon").textContent=q.icon;$("gameTitle").textContent=t(q.title);$("gameSubtitle").textContent=t(q.subtitle);$("questionCounter").textContent=`${t("question")} ${mode==="daily"?index+1:((data.progression.answered||0)+1)} ${t("of")} ${mode==="daily"?3:"∞"}`;$("timerLabel").textContent=mode==="daily"?t("time"):`${t("sessionLabel")} : ${progressionSessionScore} ${t("pts")}`;$("questionText").textContent=q.prompt;$("questionVisual").textContent=q.visual;$("feedback").textContent="";$("feedback").className="feedback";$("validateBtn").classList.remove("hidden");$("nextBtn").classList.add("hidden");$("validateBtn").disabled=true;
 $("answerArea").innerHTML=q.options.map((o,i)=>`<button class="answer-option" data-answer="${String(o).replace(/"/g,"&quot;")}">${o}</button>`).join("");
 document.querySelectorAll(".answer-option").forEach(b=>b.addEventListener("click",()=>{if($("nextBtn").classList.contains("hidden")===false)return;selected=b.dataset.answer;document.querySelectorAll(".answer-option").forEach(x=>x.classList.toggle("selected",x===b));$("validateBtn").disabled=false}));
}
function validate(){
 if(selected===null){$("feedback").textContent=t("choose");return}
 const good=selected===current.answer;let points=good?100:0; if(good&&current.index===0&&mode==="daily")points+=25; if(good&&current.index===1&&mode==="daily")points+=40; if(good&&current.index===2&&mode==="daily")points+=10;
 if(mode==="practice"){const reward=good?(getProgressLevel()===1?100:getProgressLevel()===2?150:200):0;points=reward;data.progression.answered=(data.progression.answered||0)+1;if(good){data.progression.correct=(data.progression.correct||0)+1;data.progression.points=(data.progression.points||0)+reward;progressionSessionScore+=reward;}data.progression.bestSession=Math.max(data.progression.bestSession||0,progressionSessionScore);markActiveDay();}answers.push({type:current.type,good,points});document.querySelectorAll(".answer-option").forEach(b=>{b.disabled=true;if(b.dataset.answer===current.answer)b.classList.add("correct");else if(b.dataset.answer===selected)b.classList.add("wrong")});
 $("feedback").textContent=good?(t("correct")+(mode==="practice"?` ${t("earned")}${points} ${t("pts")}`:"")):t("wrong")+current.answer;$("feedback").className="feedback "+(good?"good":"bad");if(mode==="practice"){$("timerLabel").textContent=`${t("sessionLabel")} : ${progressionSessionScore} ${t("pts")}`;save()}$("validateBtn").classList.add("hidden");$("nextBtn").classList.remove("hidden");$("nextBtn").textContent=t("continue");
}
function next(){
 if(mode==="practice"){practiceCount++;startQuestion(practiceCount);return}
 let idx=current.index+1;if(idx<3){startQuestion(idx);return}
 let d=getToday();const score=answers.reduce((s,a)=>s+a.points,0)+100;const attempts=getAttempts(d);attempts.push({answers:answers.slice(),score,completed:true,finishedAt:new Date().toISOString()});d.attempts=attempts;d.answers=answers.slice();d.score=Math.max(d.score||0,score);d.completed=true;data.days[dateKey]=d;save();showResult({...d,score});
}
function showResult(d){
 $("resultScore").textContent=d.score;$("resultDetails").innerHTML=answers.map((a,i)=>`<div class="result-line"><span>${t(["logic","observe","speed"][i])}</span><strong>${a.good?"✓":"—"} ${a.points} ${t("pts")}</strong></div>`).join("")+`<div class="result-line"><span>${lang==="fr"?"Bonus complétion":"Completion bonus"}</span><strong>100 ${t("pts")}</strong></div>`;show("result");
}
function applyLanguage(){
 document.documentElement.lang=lang;$("tagline").textContent=t("tag");$("todayLabel").textContent=t("today");$("welcomeTitle").innerHTML=t("welcome");$("welcomeText").textContent=t("intro");$("progressLabel").textContent=t("progress");$("scoreLabel").textContent=t("score");$("practiceEyebrow").textContent=t("practice");$("practiceTitle").textContent=t("practiceTitle");$("unlimitedTag").textContent=t("unlimited");$("practiceName").textContent=t("practiceName");$("practiceDesc").textContent=t("practiceDesc");$("streakLabel").textContent=t("streak");$("streakCaption").textContent=t("days");$("bestLabel").textContent=t("best");$("bestCaption").textContent=t("alltime");$("navHome").textContent=t("home");$("navStats").textContent=t("stats");$("backText").textContent=t("back");$("gameFootnote").textContent=t("foot");$("validateBtn").textContent=t("validate");$("resultEyebrow").textContent=t("done");$("resultTitle").textContent=t("great");$("resultText").textContent=t("completed");$("pointsWord").textContent=t("points");$("resultHomeBtn").textContent=t("resultHome");$("statsBackText").textContent=t("back");$("statsEyebrow").textContent=t("journey");$("statsTitle").textContent=t("statsTitle");$("totalDaysLabel").textContent=t("played");$("totalPointsLabel").textContent=t("total");$("bestRunLabel").textContent=t("bestDay");$("currentStreakLabel").textContent=t("streakNow");$("historyTitle").textContent=t("history");$("resetBtn").textContent=t("reset");$("langBtn").textContent=lang==="fr"?"EN":"FR";$("dailyPlayBtn").textContent=t("playDaily");$("timerLabel").textContent=mode==="daily"?t("time"):`${t("sessionLabel")} : ${progressionSessionScore} ${t("pts")}`;renderHome();renderStats();
}
$("langBtn").addEventListener("click",()=>{lang=lang==="fr"?"en":"fr";localStorage.setItem("dm_lang",lang);applyLanguage();if(screen==="game"&&current)startQuestion(current.index)});
 $("dailyPlayBtn").addEventListener("click",()=>begin("daily"));
$("practiceBtn").addEventListener("click",()=>begin("practice"));$("validateBtn").addEventListener("click",validate);$("nextBtn").addEventListener("click",next);$("backBtn").addEventListener("click",()=>{renderHome();show("home")});$("resultHomeBtn").addEventListener("click",()=>{renderHome();show("home")});$("homeNav").addEventListener("click",()=>{renderHome();show("home")});$("statsNav").addEventListener("click",()=>{renderStats();show("stats")});$("statsBackBtn").addEventListener("click",()=>show("home"));$("resetBtn").addEventListener("click",()=>{if(confirm(t("confirm"))){data={days:{},practice:0,progression:{points:0,answered:0,correct:0,sessions:0,bestSession:0},activityDays:{}};save();renderHome();renderStats()}});
const dateFmt=new Intl.DateTimeFormat(lang==="fr"?"fr-FR":"en-US",{weekday:"long",day:"numeric",month:"long"});
applyLanguage();show("home");
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}))}
let deferredPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});$("installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")});
})();
