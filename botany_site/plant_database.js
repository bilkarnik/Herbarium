/* =====================================================================
   БАЗА РАСТЕНИЯ — данните са в общата база ../database/plants.js
   Тук се показват: име, латинско название, семейство, местообитание и описание.
   Добавяне/махане на растение: редактирайте ../database/plants.js (един запис за двата сайта).
   ===================================================================== */
const PLANTS=(window.PLANT_DB||[]).map(p=>{const b=p.botanarium||{},f=l=>({name:(b.name||p.name)[l],habitat:b.habitat?b.habitat[l]:"",desc:b.desc?b.desc[l]:""});
  return {latin:p.latin,family:p.family,bg:f("bg"),en:f("en")}});
/* ===================== край на редактируемата част ===================== */
R.plants=()=>`${head("plants","hPl")}`+list(PLANTS,(p,i)=>{const c=p[L];
 return `<article class="card" data-q="${(p.bg.name+" "+p.en.name+" "+p.latin+" "+p.family+" "+p.bg.habitat+" "+p.en.habitat).toLowerCase()}"><div class="meta"><span>№ ${pad(i+1)}</span><span>${p.family}</span></div><h3>${c.name}</h3><p class="lat">${p.latin}</p><dl><dt>${t("family")}</dt><dd><i>${p.family}</i></dd>${c.habitat?`<dt>${t("habitat")}</dt><dd>${c.habitat}</dd>`:""}</dl>${c.desc?`<p>${c.desc}</p>`:""}</article>`});
