/* =====================================================================
   ✎ РЕДАКТИРАЙТЕ ТУК / EDIT HERE
   Добавяне на растение: копирайте един блок { ... } в PLANTS и сменете текстовете.
   Махане: изтрийте целия му блок. Не забравяйте запетаята между блоковете.
   ===================================================================== */
const PLANTS=[
 {latin:"Lavandula angustifolia",family:"Lamiaceae",
  bg:{name:"Лавандула",habitat:"Сухи слънчеви варовити склонове; у нас се отглежда масово.",desc:"Вечнозелен полухраст със сребристо-сиви тесни листа и класовидни синьо-виолетови съцветия."},
  en:{name:"Lavender",habitat:"Dry, sunny, limy slopes; widely cultivated in Bulgaria.",desc:"Evergreen subshrub with narrow grey-green leaves and spike-like blue-violet flower clusters."}},
 {latin:"Matricaria chamomilla",family:"Asteraceae",
  bg:{name:"Лечебна лайка",habitat:"Угари, полета и крайпътни места.",desc:"Едногодишно растение с кошничковидни съцветия — бели езичести цветове около жълт диск."},
  en:{name:"German chamomile",habitat:"Fallow land, fields and roadsides.",desc:"Annual plant with flower heads of white ray florets around a yellow disc."}},
 {latin:"Hypericum perforatum",family:"Hypericaceae",
  bg:{name:"Жълт кантарион",habitat:"Поляни, сухи пасища и ръбове на гори.",desc:"Многогодишна билка с жълти цветове и листа с прозрачни точки — жлези със секрет."},
  en:{name:"St John’s wort",habitat:"Meadows, dry pastures and woodland edges.",desc:"Perennial herb with yellow flowers and leaves dotted with translucent secretory glands."}},
 {latin:"Mentha × piperita",family:"Lamiaceae",
  bg:{name:"Мента",habitat:"Влажни почви; отглежда се в градини и на полета.",desc:"Хибрид между водна и класна мента; четирите ръба на стъблото са типични за семейство Lamiaceae."},
  en:{name:"Peppermint",habitat:"Moist soils; grown in gardens and fields.",desc:"A hybrid of water mint and spearmint; its square stem is typical of the Lamiaceae."}},
 {latin:"Calendula officinalis",family:"Asteraceae",
  bg:{name:"Лечебен невен",habitat:"Градини и култивирани площи.",desc:"Едногодишно растение с оранжеви до жълти кошнички, цъфтящо от късна пролет до есента."},
  en:{name:"Pot marigold",habitat:"Gardens and cultivated land.",desc:"Annual with orange-to-yellow flower heads, blooming from late spring to autumn."}},
 {latin:"Rosa damascena",family:"Rosaceae",
  bg:{name:"Казанлъшка роза",habitat:"Култивирана; известна с Розовата долина.",desc:"Храст с ароматни розови цветове, от които се добива розово масло."},
  en:{name:"Damask rose",habitat:"Cultivated; known from the Rose Valley.",desc:"Shrub with fragrant pink flowers, the source of rose oil."}}
];
/* ===================== край на редактируемата част ===================== */
R.plants=()=>`${head("plants","hPl")}`+list(PLANTS,(p,i)=>{const c=p[L];
 return `<article class="card" data-q="${(p.bg.name+" "+p.en.name+" "+p.latin+" "+p.family+" "+p.bg.habitat+" "+p.en.habitat).toLowerCase()}"><div class="meta"><span>№ ${pad(i+1)}</span><span>${p.family}</span></div><h3>${c.name}</h3><p class="lat">${p.latin}</p><dl><dt>${t("family")}</dt><dd><i>${p.family}</i></dd><dt>${t("habitat")}</dt><dd>${c.habitat}</dd></dl><p>${c.desc}</p></article>`});
