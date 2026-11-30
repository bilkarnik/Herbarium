/* =====================================================================
   ✎ РЕДАКТИРАЙТЕ ТУК / EDIT HERE
   Нова статия: 1) копирайте articles/article1.html като article4.html и сменете текста;
   2) копирайте един блок в ARTICLES и сменете file и текстовете.
   ===================================================================== */
const ARTICLES=[
 {file:"articles/article1.html",date:"2026-11",
  bg:{title:"Как растенията правят храна: фотосинтезата",desc:"Светлинни реакции, цикъл на Калвин и защо листата са зелени."},
  en:{title:"How plants make food: photosynthesis",desc:"Light reactions, the Calvin cycle and why leaves are green."}},
 {file:"articles/article2.html",date:"2026-11",
  bg:{title:"Бинарна номенклатура и растителни семейства",desc:"Защо учените използват латински имена и как се разпознават семействата."},
  en:{title:"Binomial nomenclature and plant families",desc:"Why scientists use Latin names and how to recognise families."}},
 {file:"articles/article3.html",date:"2026-11",
  bg:{title:"Как се прави хербарий",desc:"Събиране, пресоване, сушене и етикетиране на растения."},
  en:{title:"How to make a herbarium",desc:"Collecting, pressing, drying and labelling plants."}}
];
/* ===================== край на редактируемата част ===================== */
R.articles=()=>`${head("articles","hArt")}`+list(ARTICLES,(a,i)=>{const c=a[L];
 return `<article class="card" data-q="${(a.bg.title+" "+a.en.title+" "+a.bg.desc+" "+a.en.desc).toLowerCase()}"><div class="meta"><span>№ ${pad(i+1)}</span><span>${a.date}</span></div><h3>${c.title}</h3><p style="margin-top:10px">${c.desc}</p><a class="go" href="${a.file}">${t("open")}</a></article>`});
