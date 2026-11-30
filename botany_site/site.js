/* =====================================================================
   ✎ РЕДАКТИРАЙТЕ ТУК / EDIT HERE  (общи данни за всички страници)
   ===================================================================== */
const SITE={
  email:"hello@botanarium.example",
  social:[{name:"Instagram",url:"https://instagram.com/"}],
  person:{bg:"Якуб Златанов",en:"Yaqub Zlatanov"},
  initials:{bg:"ЯЗ",en:"YZ"},
  role:{bg:"Студент по фармация, Софийски университет „Св. Климент Охридски“",en:"Pharmacy student, Sofia University “St. Kliment Ohridski”"},
  bio:{
    bg:["Botanarium е личен проект, в който събирам растения, опити и знания за ботаниката — от систематиката и строежа до отглеждането.","Целта е ясен и полезен справочник, който расте заедно с мен."],
    en:["Botanarium is a personal project where I collect plants, experiments and botanical knowledge — from taxonomy and structure to cultivation.","The aim is a clear, useful reference that grows along with me."]},
  interests:[
   {bg:{t:"Ботаника",d:"Систематика, морфология и физиология на растенията."},en:{t:"Botany",d:"Plant taxonomy, morphology and physiology."}},
   {bg:{t:"Фармакогнозия",d:"Лекарствени растения и техните суровини."},en:{t:"Pharmacognosy",d:"Medicinal plants and their raw materials."}},
   {bg:{t:"Отглеждане",d:"Практически опити с билки и градински растения."},en:{t:"Cultivation",d:"Hands-on trials with herbs and garden plants."}}]
};
/* ===================== край на редактируемата част ===================== */
const B=document.body.dataset.base||"",P=document.body.dataset.page;
let L="bg";try{L=localStorage.getItem("lang")||"bg"}catch(x){}
const I={
 bg:{home:"Начало",experiments:"Експерименти",plants:"База растения",articles:"Статии",cultivation:"Отглеждане",about:"За мен",contacts:"Контакти",search:"Търсене…",none:"Няма резултати.",open:"Отвори →",back:"← Назад",family:"Семейство",habitat:"Местообитание",time:"Време",level:"Ниво",light:"Светлина",water:"Вода",soil:"Почва",season:"Сезон",steps:"Стъпки",tip:"Съвет",lead:"Растения, опити и знания — на едно място.",browse:"Към базата растения",mail:"Имейл",social:"Социални мрежи",plate:"Растителна плоча",interests:"Направления",hExp:"Опити с растения, стъпка по стъпка.",hPl:"Справочник с растителни видове.",hArt:"Кратки статии по ботаника.",hCul:"Как се отглеждат растенията.",rights:"Всички права запазени."},
 en:{home:"Home",experiments:"Experiments",plants:"Plant Database",articles:"Articles",cultivation:"Cultivation",about:"About me",contacts:"Contacts",search:"Search…",none:"No results.",open:"Open →",back:"← Back",family:"Family",habitat:"Habitat",time:"Time",level:"Level",light:"Light",water:"Water",soil:"Soil",season:"Season",steps:"Steps",tip:"Tip",lead:"Plants, experiments and knowledge — in one place.",browse:"Browse the plant database",mail:"Email",social:"Social media",plate:"Botanical plate",interests:"Focus areas",hExp:"Plant experiments, step by step.",hPl:"A reference of plant species.",hArt:"Short articles on botany.",hCul:"How to grow plants.",rights:"All rights reserved."}};
const NAV=[["index","home"],["experiments","experiments"],["plant_database","plants"],["articles","articles"],["cultivation","cultivation"],["about_me","about"],["contacts","contacts"]];
const t=k=>I[L][k],$=s=>document.querySelector(s),pad=n=>String(n).padStart(2,"0");
Object.assign(I.bg,{tag:"Растения · опити · знания",sections:"Разделите",results:"резултата"});
Object.assign(I.en,{tag:"Plants · experiments · knowledge",sections:"Sections",results:"results"});
const leaf=`<svg viewBox="0 0 200 260" aria-hidden="true"><g fill="var(--sage)" fill-opacity=".35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path fill="none" d="M100 252C92 200 112 150 100 70"/><ellipse cx="70" cy="200" rx="34" ry="13" transform="rotate(-30 70 200)"/><ellipse cx="132" cy="168" rx="34" ry="13" transform="rotate(30 132 168)"/><ellipse cx="72" cy="132" rx="30" ry="12" transform="rotate(-35 72 132)"/><ellipse cx="128" cy="102" rx="28" ry="11" transform="rotate(32 128 102)"/><circle cx="100" cy="52" r="16"/><path fill="none" d="M100 36V20M88 44L76 34M112 44L124 34"/></g></svg>`;
const head=(k,h)=>`<div class="eyebrow">${pad(NAV.findIndex(n=>n[1]===k)+1)} / ${pad(NAV.length)}</div><h1>${t(k)}</h1>${h?`<p class="lead">${t(h)}</p>`:""}`;
/* списък с търсачка: items = масив, fn(item,i) връща <article class="card" data-q="..."> */
const list=(items,fn)=>`<div class="find"><input id="q" type="search" placeholder="${t("search")}" aria-label="${t("search")}"><span id="cnt">${items.length} ${t("results")}</span></div><div class="grid">${items.map(fn).join("")}</div><p id="none" hidden>${t("none")}</p>`;
const R={
 home(){const c=[["experiments","hExp"],["plant_database","hPl"],["articles","hArt"],["cultivation","hCul"]],nm={experiments:"experiments",plant_database:"plants",articles:"articles",cultivation:"cultivation"};
  return `<section class="hero"><div><div class="eyebrow">${t("tag")}</div><h1>Botanarium</h1><p class="lead">${t("lead")}</p><a class="btn" href="${B}plant_database.html">${t("browse")}</a></div><div class="seal">${leaf}</div></section><h2>${t("sections")}</h2><div class="grid">${c.map(([f,h],i)=>`<article class="card"><div class="meta"><span>№ ${pad(i+1)}</span></div><h3>${t(nm[f])}</h3><p style="margin-top:10px">${t(h)}</p><a class="go" href="${B}${f}.html">${t("open")}</a></article>`).join("")}</div>`},
 about(){return `<section class="hero"><div><div class="eyebrow">${t("about")}</div><h1>${SITE.person[L]}</h1><p class="lat">${SITE.role[L]}</p>${SITE.bio[L].map(b=>`<p class="lead">${b}</p>`).join("")}</div><div class="seal ini">${SITE.initials[L]}</div></section><h2>${t("interests")}</h2>${SITE.interests.map(x=>`<div class="row"><h3>${x[L].t}</h3><p>${x[L].d}</p></div>`).join("")}`},
 contacts(){return head("contacts")+`<div class="row" style="margin-top:36px"><h3>${t("mail")}</h3><p class="big"><a href="mailto:${SITE.email}" style="color:inherit">${SITE.email}</a></p></div><div class="row"><h3>${t("social")}</h3><p>${SITE.social.map(s=>`<a class="go" href="${s.url}">${s.name}</a>`).join(" · ")}</p></div>`}
};
function render(){
  document.documentElement.lang=L;document.title=(P==="index"?"":t(NAV.find(n=>n[0]===P)?.[1]||"home")+" · ")+"Botanarium";
  $("#hd").innerHTML=`<div class="wrap mast"><a class="brand" href="${B}index.html">${leaf}<span>Botanarium<small>${t("tag")}</small></span></a><div class="lang"><button data-lang="bg" aria-pressed="${L==="bg"}">БГ</button><button data-lang="en" aria-pressed="${L==="en"}">EN</button></div></div>`;
  $("#nv").innerHTML=`<div class="wrap">${NAV.map(([f,k])=>`<a href="${B}${f}.html" class="${f===P?"on":""}">${t(k)}</a>`).join("")}</div>`;
  $("#foot").innerHTML=`<div class="wrap"><b>Botanarium</b><span>© 2026 — ${t("rights")}</span><span>${SITE.email}</span></div>`;
  const page=R[{index:"home",about_me:"about",plant_database:"plants"}[P]||P];if(page)$("#app").innerHTML=page();
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  const q=$("#q");if(q)q.oninput=()=>{const v=q.value.trim().toLowerCase();let n=0;document.querySelectorAll(".card").forEach(c=>{const h=!c.dataset.q.includes(v);c.hidden=h;if(!h)n++});$("#none").hidden=n>0;$("#cnt").textContent=n+" "+t("results")};
}
document.addEventListener("click",e=>{const l=e.target.dataset.lang;if(!l)return;L=l;try{localStorage.setItem("lang",l)}catch(x){}render()});
document.addEventListener("DOMContentLoaded",render);
