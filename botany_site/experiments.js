/* =====================================================================
   ✎ РЕДАКТИРАЙТЕ ТУК / EDIT HERE
   Нов експеримент: 1) копирайте experiments-folder/experiment1.html като experiment4.html
   и сменете текста; 2) копирайте един блок в EXPERIMENTS и сменете file.
   ===================================================================== */
const EXPERIMENTS=[
 {file:"experiments-folder/experiment1.html",time:"40 min",level:{bg:"Лесно",en:"Easy"},
  bg:{name:"Хроматография на листни пигменти",desc:"Разделяне на хлорофили и каротеноиди върху хартия."},
  en:{name:"Chromatography of leaf pigments",desc:"Separating chlorophylls and carotenoids on paper."}},
 {file:"experiments-folder/experiment2.html",time:"30 min",level:{bg:"Средно",en:"Medium"},
  bg:{name:"Плазмолиза в луков епидермис",desc:"Наблюдение на осмоса в растителни клетки под микроскоп."},
  en:{name:"Plasmolysis in onion epidermis",desc:"Observing osmosis in plant cells under a microscope."}},
 {file:"experiments-folder/experiment3.html",time:"5 days",level:{bg:"Лесно",en:"Easy"},
  bg:{name:"Покълване на семена",desc:"Как светлината и температурата влияят на покълването."},
  en:{name:"Seed germination",desc:"How light and temperature affect germination."}}
];
/* ===================== край на редактируемата част ===================== */
R.experiments=()=>`${head("experiments","hExp")}`+list(EXPERIMENTS,(e,i)=>{const c=e[L];
 return `<article class="card" data-q="${(e.bg.name+" "+e.en.name+" "+e.bg.desc+" "+e.en.desc).toLowerCase()}"><div class="meta"><span>№ ${pad(i+1)}</span><span>${e.time}</span></div><h3>${c.name}</h3><p style="margin-top:10px">${c.desc}</p><p>${t("level")}: ${e.level[L]}</p><a class="go" href="${e.file}">${t("open")}</a></article>`});
