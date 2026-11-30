/* =====================================================================
   ✎ РЕДАКТИРАЙТЕ ТУК / EDIT HERE
   Ново ръководство: копирайте един блок в GUIDES и сменете текстовете.
   steps = стъпките, по една в масива.
   ===================================================================== */
const GUIDES=[
 {latin:"Lavandula angustifolia",
  bg:{name:"Лавандула",light:"Пълно слънце",water:"Малко; понася суша",soil:"Лека, добре дренирана, леко алкална",season:"Засаждане през пролетта",steps:["Засадете разсад на слънчево място с разстояние около 40–60 см.","Поливайте умерено, само докато се вкорени.","След цъфтеж подрязвайте леко, без да режете в стария дървесен дял."],tip:"Преовлажняването е по-опасно от сушата."},
  en:{name:"Lavender",light:"Full sun",water:"Little; tolerates drought",soil:"Light, well-drained, slightly alkaline",season:"Plant in spring",steps:["Plant seedlings in a sunny spot, about 40–60 cm apart.","Water moderately, only until rooted.","Trim lightly after flowering, without cutting into old woody growth."],tip:"Overwatering is more dangerous than drought."}},
 {latin:"Mentha × piperita",
  bg:{name:"Мента",light:"Слънце до полусянка",water:"Редовно; влажна почва",soil:"Богата, влажна, рохкава",season:"Засаждане през пролетта или есента",steps:["Размножавайте с вкоренени резници или с делене на туфата.","Засадете в саксия или с бариера, защото се разпространява с коренища.","Късайте връхчетата редовно, за да става по-гъста."],tip:"Най-добре е да се отглежда в отделна саксия."},
  en:{name:"Peppermint",light:"Sun to partial shade",water:"Regularly; keep soil moist",soil:"Rich, moist, loose",season:"Plant in spring or autumn",steps:["Propagate from rooted cuttings or by dividing a clump.","Plant in a pot or behind a barrier, as it spreads by rhizomes.","Pinch the tips regularly to keep it bushy."],tip:"It is best grown in a separate pot."}},
 {latin:"Calendula officinalis",
  bg:{name:"Лечебен невен",light:"Слънце",water:"Умерено",soil:"Всякаква добре дренирана почва",season:"Сеитба през април–май",steps:["Сейте семената директно на 1–2 см дълбочина.","Прореждайте разсада на около 25 см.","Береждайте цветовете редовно — така цъфти по-дълго."],tip:"Лесно се самосява."},
  en:{name:"Pot marigold",light:"Sun",water:"Moderate",soil:"Any well-drained soil",season:"Sow in April–May",steps:["Sow seeds directly, 1–2 cm deep.","Thin seedlings to about 25 cm apart.","Pick flowers regularly — this prolongs blooming."],tip:"It self-seeds easily."}}
];
/* ===================== край на редактируемата част ===================== */
R.cultivation=()=>`${head("cultivation","hCul")}`+list(GUIDES,(g,i)=>{const c=g[L];
 return `<article class="card" data-q="${(g.bg.name+" "+g.en.name+" "+g.latin+" "+g.bg.soil+" "+g.en.soil).toLowerCase()}"><div class="meta"><span>№ ${pad(i+1)}</span><span>${c.season}</span></div><h3>${c.name}</h3><p class="lat">${g.latin}</p><dl><dt>${t("light")}</dt><dd>${c.light}</dd><dt>${t("water")}</dt><dd>${c.water}</dd><dt>${t("soil")}</dt><dd>${c.soil}</dd></dl><p class="k">${t("steps")}</p><ol>${c.steps.map(s=>`<li>${s}</li>`).join("")}</ol><p><b>${t("tip")}:</b> ${c.tip}</p></article>`});
