{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const touch=matchMedia('(hover:none)').matches;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='orbit-of-culture:v4';/* v4: ARK has four objects, so object indexes changed */
const fresh=()=>({name:'',id:'',base:0,before:null,visited:[],planets:{},ach:[],equip:null,quiz:[],finalR:[],after:null,note:''});
let S;try{S=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY))||{})}catch(e){S=fresh()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- client copy ---------- */
/* NEXUS fragment pieces: cut from the client's Figma Fragment Pieces sheet, one file per piece */
const FRAG=["a/nxf/p00.webp", "a/nxf/p01.webp", "a/nxf/p02.webp", "a/nxf/p03.webp", "a/nxf/p04.webp", "a/nxf/p05.webp", "a/nxf/p06.webp", "a/nxf/p07.webp", "a/nxf/p08.webp", "a/nxf/p09.webp", "a/nxf/p10.webp", "a/nxf/p11.webp", "a/nxf/p12.webp", "a/nxf/p13.webp", "a/nxf/p14.webp", "a/nxf/p15.webp", "a/nxf/p16.webp", "a/nxf/p17.webp", "a/nxf/p18.webp", "a/nxf/p19.webp", "a/nxf/p20.webp", "a/nxf/p21.webp", "a/nxf/p22.webp", "a/nxf/p23.webp", "a/nxf/p24.webp", "a/nxf/p25.webp", "a/nxf/p26.webp", "a/nxf/p27.webp", "a/nxf/p28.webp", "a/nxf/p29.webp", "a/nxf/p30.webp", "a/nxf/p31.webp", "a/nxf/p32.webp", "a/nxf/p33.webp"];
const FN=["Heart Window", "Sparkle", "Mini Server", "Sparkle", "Chip Cube", "Sparkle", "Server Tower", "Pixel Squares", "Blue Block", "Cable Screen", "Pink Tower", "Pink Sparkle", "Signal Bars", "Data Tower", "Game Controller", "Handheld Console", "Pink Monitor", "Pixel Cube", "Purple Box", "Pixel Trail", "Signal Tower", "Sparkle", "CRT Friend", "Sparkle", "Folder", "Old Window", "Blue Bar", "Researcher Boy", "Researcher Girl", "Data Block", "Keyboard", "Signal Ribbon", "Signal Line", "Satellite Dish"];
const NXS=[[31,212.5,89.0,76.0],[32,113.5,196.0,104.0],[0,34.5,68.0,79.0],[1,254.0,68.0,13.5],[2,135.5,70.5,30.5],[3,220.0,71.5,9.0],[4,282.0,74.5,41.5],[5,197.5,79.0,20.5],[6,130.0,120.0,36.0],[7,275.5,129.5,19.5],[8,305.5,131.0,21.5],[9,37.0,163.5,50.0],[10,213.5,176.0,41.5],[11,100.5,180.0,18.5],[12,298.0,188.0,30.5],[13,302.5,235.0,28.0],[14,103.0,245.5,34.0],[15,27.0,263.0,65.0],[16,218.0,270.5,36.5],[17,299.5,296.0,26.5],[18,220.0,324.0,35.5],[19,141.5,329.0,29.0],[20,293.0,329.0,39.5],[21,103.0,334.0,26.5],[22,29.0,370.5,99.5],[23,149.5,404.0,13.5],[24,278.0,428.0,59.0],[25,46.0,463.0,49.5],[26,116.5,478.0,77.0],[27,277.0,488.0,58.5],[28,203.5,503.0,66.5],[29,107.0,527.0,72.0],[30,41.5,565.5,86.5],[33,211.0,423.0,61.5]];/* Fragment Pieces sheet: [piece, left, top, width] in panel px, from the Figma sheet */
const FAR=[1.184,1.259,1.115,1.333,1.145,1.293,1.792,1.000,1.674,1.690,1.807,1.297,0.984,1.696,2.324,1.538,1.110,0.943,0.873,1.017,2.165,1.283,0.869,1.259,0.864,1.818,0.643,2.547,2.015,0.785,0.410,4.408,2.731,1.211];/* height / width of each fragment */
const P={
nexus:{id:'NEXUS-01',name:'Cyber Nexus',theme:'Reinterpretation & Agency',acc:'#3fd8ff',img:'a/planet-nexus.webp',
 hover:'Explore how older technologies can be rediscovered, remixed, and transformed.',
 law:'Lost technology leaves behind cultural signals that can later be rediscovered and recoded.',
 desc:'NEXUS explores how older technologies and media can return in new forms rather than being copied exactly.',
 els:[['Signal Tower',FRAG[1],'Older cultural forms can leave behind signals that are later rediscovered.',[56,14]],['Screens',FRAG[0],'Older technologies can remain culturally meaningful even after newer alternatives appear.',[30,40]],['Games',FRAG[3],'Retro games show how past media can still be experienced, replayed, and reinterpreted today.',[50,72]],['Pixelated Fragments',FRAG[15],'Fragmentation represents cultural material being broken apart and reconstructed into new forms.',[16,74]]],
 act:'Recode the Signal',fnum:'01',finding:'Something from the past does not need to return exactly as it was. It can be reused, modified, recombined, and given new meaning in a different context.',take:'The past can be reinterpreted.',
 q:'How much did you change the original?',opts:[['Kept it mostly the same','You preserved most of the original elements while making only small changes. Reinterpretation can happen even when much of the original form remains recognisable.'],['Changed some parts','You combined familiar elements with new choices. This shows how older cultural material can be modified and given a different meaning.'],['Made it very different','You transformed the original fragments into a new composition. This shows how elements from the past can be heavily reworked and reinterpreted in a new context.']],
 achv:'Signal Recoder',item:'Signal Visor'},
ark:{id:'ARK-02',name:'Memory Ark',theme:'Materiality & Memory',acc:'#ffb534',img:'a/planet-ark.webp',
 hover:'Explore why physical objects can carry memories and meaning.',
 law:'Physical objects collect memory traces through their connections with people, places and experiences.',
 desc:'ARK explores how physical objects can remain meaningful beyond their practical functions.',
 els:[['Film Camera','a/ark02-05-film-front.webp','Physical moments can be captured and preserved through an analog process.',[70,74]],['Photographs / Film Strips','a/ark02-01-photograph-front.webp','Physical images can preserve moments and become connected to people, places and experiences.',[20,64]],['Vinyl / Cassette','a/ark02-02-vinyl-front.webp','Physical media can hold meaning beyond their basic function through sound, memory and personal attachment.',[34,20]],['Locket','LOCKET','Personal objects can hold emotional meaning through the memories and relationships attached to them.',[50,46]]],
 act:'Memory Imprint',fnum:'02',finding:'Physical objects can remain meaningful because memories, people, places and experiences become attached to them. Their value can continue even when their practical function is no longer important.',take:'Value can exist beyond function.',
 achv:'Memory Keeper',item:'Keepsake Cardigan'},
tact:{id:'TACT-03',name:'Tactile Terra',theme:'Intentionality & Making',acc:'#ff5cb8',img:'a/planet-tact.webp',
 hover:'Explore why making by hand can make the process itself meaningful.',
 law:'Every physical action leaves a trace, and every trace becomes part of the final outcome.',
 desc:'TACT explores how limitations, manual actions and physical processes shape the experience of making.',
 els:[['Stamps','a/tact-stamp-11-rubber-stamp.svg','Each stamped mark records a physical action and shows a visible trace of the making process.',[64,28]],['Handwritten Marks','a/tact-stamp-06-pencil.svg','Handwriting reflects direct human input and makes each outcome feel personal and unique.',[24,34]],['Paper Layers','a/tact-stamp-10-scrapbook.svg','Layered paper shows how a final result can be built gradually through repeated physical actions.',[46,56]],['Craft Materials','a/tact-stamp-12-yarn.svg','Physical materials require touching, choosing, arranging, and transforming, making the process part of the experience.',[82,62]],['Stickers','a/tact-stamp-13-gift-tag.svg','Stickers represent personal choice and customisation, where each placement changes the final outcome.',[26,76]]],
 act:'Leave Your Trace',fnum:'03',finding:'Limitations, manual actions, and physical decisions can shape how we make and experience the final outcome.',take:'The process can be part of the value.',
 q:'How did limiting yourself to three stamp designs affect the way you created?',opts:[['I explored different ways to combine them.','The limitation pushed you to experiment, finding new combinations inside a small set of choices.'],['I repeated the same designs to create patterns.','Repetition turned a few simple marks into something new, showing how a limited set of tools can still create variety.'],['The limitation did not affect me much.','Even when a limitation feels small, each physical action still becomes part of the final result.']],
 achv:'Trace Maker',item:"Maker's Apron"}};
const ORDER=['nexus','ark','tact'];
const pc=a=>a.map(([f,x,y,s,r])=>({f,x,y,s,r}));
const ORIGINAL=pc([[16,50,58,54,352],[1,38,22,16,0],[2,62,22,17,0],[4,21,40,20,354],[0,48,46,24,0],[6,76,44,17,4],[8,28,73,20,0],[3,52,76,18,356],[7,75,74,17,3],[14,50,91,30,0],[17,88,16,12,0],[15,11,84,12,0]]);
const VARS=[pc([[16,50,58,62,352],[1,38,22,16,0],[2,62,22,17,0],[4,21,40,20,354],[0,48,46,24,0],[6,76,44,17,4],[8,28,73,20,0],[3,56,78,18,20],[7,75,74,17,3],[14,50,91,30,0],[17,14,16,12,0],[15,88,84,12,0]]),
 pc([[16,50,52,58,20],[1,16,30,18,350],[11,48,44,22,0],[4,78,30,18,8],[10,62,60,12,330],[8,30,74,22,6],[9,74,74,16,0],[14,50,91,30,0],[17,88,14,12,0],[12,22,52,16,0]]),
 pc([[15,30,50,40,0],[10,62,30,20,20],[4,80,62,24,345],[5,50,72,18,30],[13,16,20,14,0],[14,60,88,40,340],[17,86,16,14,0],[0,38,24,18,15],[3,22,80,16,300]])];
const STN=['Vinyl','Planet','Checker','Dots','Waves','Shooting Star','Bow','Sparkles','Cassette','Camera','Heart'];
const STAMPS=['s00-vinyl','s01-planet','s02-checker','s03-dots','s04-waves','s05-star','s06-bow','s07-sparkle','s08-cassette','s09-camera','s10-heart'].map(n=>`a/tc2/${n}.webp?v=3`),TSW=[149,184,202,199,175,121,110,81,143,150,100];/* natural widths: the stamps keep their sizes relative to each other */
const OBJ=[['Photograph','a/ark/st-photo.webp','Preserves a printed image'],['Film Camera','a/ark/st-film.webp','Captures photographs on film'],['Vinyl','a/ark/st-vinyl.webp','Plays recorded music'],['Cassette','a/ark/st-cassette.webp','Stores and plays audio']];
const CONN={People:['#ff8fb8','The object is connected to someone important.','♥'],Place:['#7db7ff','The object is connected to a meaningful place.','◦'],Experience:['#ffb054','The object is connected to an event or lived experience.','✦'],Memory:['#c7a6ff','The object carries a remembered moment.','◆']};
const TIERS=[['Common','#ecebf5','The object is mainly valued for what it does.','Functional'],['Rare','#7db7ff','The object has one personal connection beyond its function.','Personal'],['Epic','#c7a6ff','The object has layered personal meaning.','Layered'],['Legendary','#ff9ad5','The object has several layers of personal meaning.','Layered'],['Mythic','#ffd56b','The object has a deep, layered personal connection.','Deep']];
const QUIZ=[
['Why can analog practices remain meaningful in a digital society?',['Because old technology is always better','Because analog practices can provide different emotional, material and experiential values','Because digital technology will disappear'],1],
['Someone uses the visual style of an old video game and changes it into a new contemporary design. What does this show?',['The past can only be preserved exactly','Something from the past can be reused and given new meaning','Older media should replace new technology'],1],
['Someone keeps an old photograph even though they already have a digital copy. Why might the physical photograph still be meaningful?',['Because physical objects can carry memories and personal connections','Because digital photographs cannot store images','Because old objects are always more valuable'],0],
['A visitor is allowed to use only three stamps to create an image. How might this limitation affect the making process?',['It may make the visitor think more carefully about each choice','It makes the activity meaningless','It guarantees a better final result'],0]];
const BEFORE=['Mainly a return to the past','A way of preserving physical things','A different way of experiencing the present','I am not sure yet'];
const AFTER=['Mainly a return to the past','A reinterpretation of the past','A way physical objects can carry meaning','A different experience shaped by making and process','A combination of these'];
const FINALR=['Greater intentionality and focus','A sense of memory and emotional connection','More creative control and personal involvement','The enjoyment of the process itself'];
const OVERALL='Analog culture continues to return not simply because people want to recreate the past. It can remain meaningful because the past can be reinterpreted, physical objects can carry meaning beyond their practical function, and hands-on processes can create different experiences through limitation, effort, and personal involvement. Together, these three findings show that analog culture can offer forms of meaning and experience that remain relevant even in a digital society.';
const LABEL={home:'Home',register:'Researcher Registration',briefing:'Mission Briefing',hub:'Orbit Hub',nexus:'NEXUS-01',ark:'ARK-02',tact:'TACT-03','nexus-play':'NEXUS · Recode the Signal','ark-play':'ARK · Memory Imprint','tact-play':'TACT · Leave Your Trace',report:'Final Report',quiz:'Quiz & Reflection',complete:'Mission Complete'};

/* ---------- placeholder characters ---------- */
const SKIN=['#f2c7a5','#c68b62','#8d5a3b'],HAIR=['#2b1d3a','#6b3b2a','#1b1b2b'];
function avatar(b=S.base,o=S.equip,w=120){
 const hair=[`<path d="M34 40 Q34 14 60 14 Q86 14 86 40 Q80 26 60 26 Q40 26 34 40Z" fill="${HAIR[0]}"/>`,
  `<path d="M30 70 Q26 14 60 14 Q94 14 90 70 L82 70 Q86 30 60 28 Q34 30 38 70Z" fill="${HAIR[1]}"/>`,
  `<circle cx="60" cy="22" r="14" fill="${HAIR[2]}"/><path d="M34 42 Q34 18 60 18 Q86 18 86 42 Q76 30 60 30 Q44 30 34 42Z" fill="${HAIR[2]}"/>`][b];
 const suit=o==='ark'?'#f3a28c':o==='tact'?'#c7b2ff':o==='nexus'?'#5a63d8':'#8fa0c8';
 let x='';
 if(o==='nexus')x=`<rect x="36" y="38" width="48" height="12" rx="6" fill="#3fd8ff" opacity=".9"/><rect x="40" y="41" width="40" height="3" fill="#ff9ad5"/><path d="M30 92 L48 84 L48 124 L30 124Z M90 92 L72 84 L72 124 L90 124Z" fill="#ff9ad5"/>`;
 if(o==='ark')x=`<path d="M38 86 L52 84 L56 124 L36 124Z M82 86 L68 84 L64 124 L84 124Z" fill="#ffb534"/><circle cx="60" cy="100" r="6" fill="#ffd56b" stroke="#b0584a" stroke-width="2"/><path d="M50 84 L60 94 L70 84" stroke="#b0584a" stroke-width="2" fill="none"/>`;
 if(o==='tact')x=`<path d="M44 90 L76 90 L80 124 L40 124Z" fill="#fbf7ff"/><rect x="46" y="100" width="28" height="10" rx="3" fill="#ff9ad5"/><path d="M66 94 l6-4 2 6z" fill="#6a3fc0"/>`;
 return `<svg viewBox="0 0 120 130" width="${w}" height="${Math.round(w*130/120)}" role="img" aria-label="Researcher ${b+1}"><path d="M26 130 Q26 86 60 84 Q94 86 94 130Z" fill="${suit}"/><rect x="54" y="66" width="12" height="20" fill="${SKIN[b]}"/><circle cx="60" cy="46" r="24" fill="${SKIN[b]}"/>${hair}<circle cx="52" cy="48" r="2.6" fill="#1b1640"/><circle cx="68" cy="48" r="2.6" fill="#1b1640"/><path d="M54 58 Q60 62 66 58" stroke="#1b1640" stroke-width="2" fill="none" stroke-linecap="round"/>${x}${o?'':'<rect x="56" y="100" width="8" height="8" rx="2" fill="#3fd8ff"/>'}</svg>`;
}
const LOCKET=`<svg viewBox="0 0 60 60"><circle cx="30" cy="34" r="16" fill="#ffd56b" stroke="#b0584a" stroke-width="3"/><path d="M30 18 V8" stroke="#b0584a" stroke-width="3"/><path d="M24 33 a6 6 0 0 1 12 0 l-6 7z" fill="#e2477f"/></svg>`;
const elImg=src=>src==='LOCKET'?LOCKET:`<img src="${src}" alt="">`;
/* ---------- icons (UI decoration only; planet art stays the client's own) ---------- */
const I={
logo:`<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lgo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fe9ff"/><stop offset=".5" stop-color="#a99bff"/><stop offset="1" stop-color="#ff7ccf"/></linearGradient></defs><circle cx="20" cy="20" r="10" fill="url(#lgo)"/><path d="M3 25 Q20 32 37 15" fill="none" stroke="#ffd56b" stroke-width="2.4" stroke-linecap="round"/><path d="M3 25 Q8 12 30 10" fill="none" stroke="#ffd56b" stroke-width="1.2" stroke-opacity=".5"/><path d="M32 4l1.2 2.8L36 8l-2.8 1.2L32 12l-1.2-2.8L28 8l2.8-1.2z" fill="#fff"/></svg>`,
user:`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>`,
star:`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>`,
rocket:`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 19l3-1 8-8c2-2 3-5 3-7-2 0-5 1-7 3l-8 8-1 3z"/><path d="M9 15l-3-3M14 6l4 4"/></svg>`,
card:`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.6 1.6-2 3-2s2.4.4 3 2M14 10h4M14 13h3"/></svg>`,
trophy:`<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M7 3h10v3h3v2a4 4 0 0 1-4 4 5 5 0 0 1-3 3v2h3v3H8v-3h3v-2a5 5 0 0 1-3-3 4 4 0 0 1-4-4V6h3zm-1 5c0 .9.6 1.7 1.4 1.9L7 8zm12 0h-1.4l-.4 1.9C17.4 9.7 18 8.9 18 8z"/></svg>`,
shirt:`<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M12 2.2a1.3 1.3 0 1 1 1.1 2v1"/><path fill="currentColor" d="M8.6 5.6 3.2 8.1a1 1 0 0 0-.5 1.3l1.4 3.2a1 1 0 0 0 1.3.5l1.1-.5v7.6c0 .6.4 1 1 1h9c.6 0 1-.4 1-1v-7.6l1.1.5a1 1 0 0 0 1.3-.5l1.4-3.2a1 1 0 0 0-.5-1.3l-5.4-2.5c-.5 1.5-1.8 2.4-3.4 2.4s-2.9-.9-3.4-2.4z"/></svg>`,
restart:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>`,
folder:`<svg viewBox="0 0 26 22"><path d="M1 3h9l3 3h12v15H1z" fill="#7d6be0"/><path d="M1 8h24v13H1z" fill="#a99bff"/></svg>`,
bclip:`<svg viewBox="0 0 50 46"><path d="M10 18 L16 2 h18 l6 16" fill="none" stroke="#c9c3e6" stroke-width="4"/><rect x="2" y="16" width="46" height="28" rx="4" fill="#2a2350"/><rect x="6" y="20" width="38" height="5" rx="2" fill="#4a4280"/></svg>`,
pclip:`<svg viewBox="0 0 34 70" fill="none" stroke="#9aa0c8" stroke-width="4" stroke-linecap="round"><path d="M10 60 V14 a7 7 0 0 1 14 0 V52 a4 4 0 0 1-8 0 V20"/></svg>`,
pin:`<svg viewBox="0 0 34 52"><circle cx="17" cy="14" r="12" fill="#ff5cb8"/><circle cx="13" cy="10" r="4" fill="#ffd1eb"/><path d="M17 26 L17 50" stroke="#c9c3e6" stroke-width="3"/></svg>`,
report:`<svg viewBox="0 0 46 52" fill="none" stroke="#f3f1ff" stroke-width="3" stroke-linejoin="round"><path d="M8 4h22l10 10v34H8z"/><path d="M30 4v10h10M15 24h18M15 32h18M15 40h11"/></svg>`,
lamp:`<svg viewBox="0 0 120 170" aria-hidden="true"><ellipse cx="84" cy="160" rx="30" ry="8" fill="#5a4aa8"/><path d="M84 156 V112" stroke="#b7aee0" stroke-width="7" stroke-linecap="round"/><path d="M84 112 L52 66" stroke="#b7aee0" stroke-width="7" stroke-linecap="round"/><circle cx="84" cy="112" r="7" fill="#e6e1f5"/><circle cx="52" cy="66" r="6" fill="#e6e1f5"/><path d="M52 66 L74 36 L22 18 Z" fill="#c9c0ec"/><path d="M74 36 L22 18 L30 52 Z" fill="#9d94c6"/><ellipse cx="34" cy="46" rx="9" ry="6" fill="#fff6c8"/><circle cx="34" cy="46" r="22" fill="#ffd56b" opacity=".18"/></svg>`,
phones:`<svg viewBox="0 0 140 110" aria-hidden="true"><path d="M20 70 Q20 10 70 10 Q120 10 120 70" fill="none" stroke="#c9c0ec" stroke-width="12" stroke-linecap="round"/><path d="M20 70 Q20 10 70 10 Q120 10 120 70" fill="none" stroke="#9d94c6" stroke-width="4"/><rect x="4" y="58" width="34" height="46" rx="14" fill="#b7aee0"/><rect x="10" y="64" width="22" height="34" rx="10" fill="#ff9ad5"/><rect x="102" y="58" width="34" height="46" rx="14" fill="#b7aee0"/><rect x="108" y="64" width="22" height="34" rx="10" fill="#ff9ad5"/></svg>`,
mug:`<svg viewBox="0 0 90 100" aria-hidden="true"><path d="M30 18 q-6 -8 0 -14 M44 18 q-6 -8 0 -14" fill="none" stroke="#ffffff66" stroke-width="3" stroke-linecap="round"/><path d="M62 40 h10 a14 14 0 0 1 0 28 h-10" fill="none" stroke="#e6e1f5" stroke-width="8"/><path d="M8 28 h56 v52 a14 14 0 0 1 -14 14 h-28 a14 14 0 0 1 -14 -14z" fill="#f4f1ff"/><ellipse cx="36" cy="28" rx="28" ry="5" fill="#5a3a2a"/><circle cx="36" cy="60" r="11" fill="#a99bff"/><ellipse cx="36" cy="60" rx="19" ry="5" fill="none" stroke="#ff7ccf" stroke-width="3" transform="rotate(-18 36 60)"/></svg>`,
cass:`<svg viewBox="0 0 100 64" aria-hidden="true"><rect x="2" y="2" width="96" height="60" rx="6" fill="#ff9ad5"/><rect x="12" y="10" width="76" height="26" rx="4" fill="#fff"/><circle cx="32" cy="23" r="8" fill="#2a2350"/><circle cx="68" cy="23" r="8" fill="#2a2350"/><path d="M26 62 l6-14 h36 l6 14" fill="#e06fb4"/></svg>`,
astro:`<svg viewBox="0 0 60 80" aria-hidden="true"><rect x="16" y="40" width="28" height="30" rx="10" fill="#f4f1ff"/><rect x="8" y="44" width="10" height="20" rx="5" fill="#e6e1f5"/><rect x="42" y="44" width="10" height="20" rx="5" fill="#e6e1f5"/><circle cx="30" cy="26" r="20" fill="#f4f1ff"/><rect x="16" y="18" width="28" height="16" rx="8" fill="#3a2a9a"/><rect x="20" y="21" width="8" height="4" rx="2" fill="#8fe9ff"/><rect x="18" y="70" width="10" height="8" rx="3" fill="#c9c0ec"/><rect x="32" y="70" width="10" height="8" rx="3" fill="#c9c0ec"/></svg>`
};

/* ---------- helpers ---------- */
const done=k=>!!(S.planets[k]&&S.planets[k].complete);
const allDone=()=>ORDER.every(done);
const regOK=()=>!!S.id&&!!(S.name||'').trim();/* finished Registration (name typed and Continue pressed) */
const hubOK=()=>regOK()&&S.before!=null;/* registered and finished the Mission Briefing */
const go=h=>{location.hash=h};
const setAcc=(c,c2)=>{document.documentElement.style.setProperty('--acc',c||'#3fd8ff');document.documentElement.style.setProperty('--acc2',c2||'#a99bff')};
const statusHTML=()=>ORDER.map(k=>`<span class="${done(k)?'d':''}">${P[k].id} ${done(k)?'✓':'○'}</span>`).join('<br>');
const pState=k=>done(k)?'done':(S.planets[k]&&S.planets[k].started)?'prog':'none';
const PSL={none:'Not Started',prog:'In Progress',done:'Completed'},PSI={none:'○',prog:'◐',done:'✓'};
const pstatHTML=()=>{const n=ORDER.filter(done).length;return `<section class="frame pstat" aria-label="Planet status">${tb('planet_status',n+'/3')}
 <p class="lbl" style="font-weight:700;color:var(--nx);margin-bottom:8px">Planet Status</p>${seg(n,3)}
 <ul class="psl">${ORDER.map(k=>{const st=pState(k);return `<li class="ps ${st}" style="--c:${P[k].acc}"><a href="#${k}" aria-label="${P[k].id} ${P[k].name}: ${PSL[st]}"><span class="pim"><img src="${P[k].img}" alt="">${st==='done'?'<i class="tick">✓</i>':''}</span><span class="pnm"><b>${P[k].id}</b><small>${P[k].name}</small><em class="psb">${PSI[st]} ${PSL[st]}</em></span></a></li>`}).join('')}</ul>
 <p class="wcount" style="margin-top:4px"><span>COMPLETED</span><b style="color:var(--nx)">${n} / 3</b></p>
 ${allDone()?`<button class="btn wide sm" style="margin-top:10px;--acc:#ffd56b;--acc2:#ffb534" onclick="location.hash='report'">Open Final Report ▶</button>`:`<p class="note" style="margin:6px 0 0">${3-n} planet${3-n===1?'':'s'} remaining. Complete all three to unlock your Final Report.</p>`}</section>`};
const railHTML=()=>`<aside class="prail" aria-label="Planet status"><span class="rl">STATUS</span>${ORDER.map(k=>{const st=pState(k);return `<a href="#${k}" class="ri ${st}" style="--c:${P[k].acc}" title="${P[k].id} ${P[k].name}: ${PSL[st]}" aria-label="${P[k].id} ${P[k].name}: ${PSL[st]}"><img src="${P[k].img}" alt="">${st==='done'?'<i class="tick">✓</i>':st==='prog'?'<i class="dot"></i>':''}<span class="rt"><b>${P[k].id}</b>${PSL[st]}</span></a>`}).join('')}</aside>`;
const seg=(n,of,cur)=>`<div class="seg" aria-hidden="true">${Array.from({length:of},(_,i)=>`<i class="${i<n?'on':i===cur?'cur':''}"></i>`).join('')}</div>`;
const tb=(t,r)=>`<div class="tb"><i></i><i></i><i></i>${t}${r?`<span>${r}</span>`:''}</div>`;
/* Memory Depth: 0 Common · 1 Rare · 2 Epic · 3 Legendary · all 4 Mythic (index 4) */
function arkTier(conn,trace){return Math.min(conn.length,4)}/* all four connections = Mythic */
const closeDlg=()=>{$('#dlg').innerHTML=''};
const PCOL={nexus:['#3fd8ff','#a99bff'],ark:['#ffb534','#ff8a4c'],tact:['#ff5cb8','#d94bd6']};

/* ---------- header: one nav on every page ---------- */
function header(h){
 const sec=h==='home'?'home':['report','quiz','complete'].includes(h)?'report':['register','briefing'].includes(h)?'':'hub';
 const lock=!allDone(),hlock=!hubOK();
 const links=[['home','Home'],['hub','Orbit Hub'],['report','Final Report']];
 $('#hd').innerHTML=`<a class="logo" href="#home" aria-label="Orbit of Culture, home"><img src="a/oc-logo-sm.webp" alt="" width="186" height="83"></a><i class="hdiv" aria-hidden="true"></i>
 <nav class="main" aria-label="Main">${links.map(([k,t])=>`<a href="#${k}" class="${sec===k?'on':''} ${(k==='report'&&lock)||(k==='hub'&&hlock)?'lock':''}" ${k==='report'&&lock?'title="Complete all three planets to unlock the report"':k==='hub'&&hlock?'title="Finish Registration and the Mission Briefing to unlock the Orbit Hub"':''}>${t}</a>`).join('')}<a href="#" id="pm" aria-haspopup="true">Pages <span class="tri" aria-hidden="true">▼</span></a></nav>
 ${S.id&&S.name.trim()&&h!=='register'?`<div class="hres" aria-label="Researcher ${esc(S.name.trim())}, ID ${esc(S.id)}">RESEARCHER<br>NAME: ${esc(S.name.trim())}<br>ID: ${esc(S.id)}</div>`:''}
 <div class="hright">${S.id?`<span class="hid">RESEARCH ID<b>${esc(S.id)}</b></span>`:''}
 <button class="hbtn wd" id="wd" aria-label="Achievement Wardrobe, ${S.ach.length} of 3 collected">${I.shirt}<span class="t">Wardrobe</span><span class="n">${S.ach.length}/3</span></button>
 <button class="hbtn so" id="so">${I.restart}<span class="t">Start Over</span></button>
 <button class="hbtn mn" id="mn" aria-label="Menu" aria-haspopup="true">☰</button></div>`;
 const st=['register','briefing'].includes(h)?['Register','Briefing','Orbit'].map((t,i)=>`<span class="${(h==='register'?0:1)===i?'on':''}">0${i+1} ${t}</span>`).join(''):'';
 $('#steps').innerHTML=st?`<div class="steps">${st}</div>`:'';
 const PAGEORDER=['home','register','briefing','hub','nexus','nexus-play','ark','ark-play','tact','tact-play','report','quiz','complete'];
 const MLOCK='<svg class="mlk" viewBox="0 0 16 18" aria-label="locked" role="img"><rect x="2" y="8" width="12" height="9" rx="2" fill="currentColor"/><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
 const openMenu=(full,e)=>{e.preventDefault();e.stopPropagation();const m=$('#menu');if(m){m.remove();return}
  const top=full?links.map(([k,t])=>`<a href="#${k}">${k==='report'&&lock?'🔒 ':''}${t}</a>`).join('')+'<hr>':'';
  document.body.insertAdjacentHTML('beforeend',`<nav class="menu" id="menu" aria-label="Pages">${full&&S.id?`<p>Research ID · ${esc(S.id)}</p>`:''}${top}<p>All pages</p>${PAGEORDER.map(v=>v==='home'||S.visited.includes(v)||v===h?`<a href="#${v}" class="mpg ${v===h?'on':''}">${LABEL[v]}</a>`:`<span class="mpg lk" aria-disabled="true" title="Not reached yet">${LABEL[v]}${MLOCK}</span>`).join('')}</nav>`)};
 const pm=$('#pm');
 /* the Pages menu closes by itself (rolling back up) when the mouse leaves it and the Pages button */
 const shutMenu=()=>{const m=$('#menu.under');if(!m||m.classList.contains('closing'))return;m.classList.add('closing');setTimeout(()=>m.remove(),220)};
 let mt=0;const keep=()=>clearTimeout(mt),leave=e=>{if(e.pointerType==='touch')return;clearTimeout(mt);mt=setTimeout(shutMenu,300)};
 if(pm){pm.onpointerenter=keep;pm.onpointerleave=leave}
 if(pm)pm.onclick=e=>{const open=$('#menu.under');if(open&&!open.classList.contains('closing')){e.preventDefault();e.stopPropagation();shutMenu();return}openMenu(false,e);const m=$('#menu');if(m){m.onpointerenter=keep;m.onpointerleave=leave;const r=pm.getBoundingClientRect();m.style.left=r.left+'px';m.style.right='auto';m.style.top=(r.bottom+8)+'px';m.style.minWidth=Math.max(r.width,240)+'px';m.classList.add('under')}};
 addEventListener('resize',()=>{const m=$('#menu.under');if(m)m.remove()});
 $('#mn').onclick=e=>openMenu(true,e);
 $('#wd').onclick=wardrobe;$('#so').onclick=startOver;
}
addEventListener('click',e=>{const m=$('#menu');if(m&&!m.contains(e.target))m.remove()});
addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('#menu');if(m)m.remove();if($('#dlg .confirm'))closeDlg()}});

/* ---------- Start Over: confirm, reset everything, back to Landing ---------- */
function startOver(){
 const back=document.activeElement;
 $('#dlg').innerHTML=`<div class="dialog wdlg" role="alertdialog" aria-modal="true" aria-labelledby="sot" aria-describedby="sod"><div class="sobox" id="sobox">
 <h3 id="sot">Start over?</h3><span class="soctl"><span aria-hidden="true">–&nbsp;▢&nbsp;</span><button class="sox" id="sox" aria-label="Close">✕</button></span><i class="wline" aria-hidden="true"></i>
 <p id="sod">This restarts the whole experience.<br>Your researcher ID, planet progress,<br>activity choices, quiz answers and<br>unlocked achievements will be cleared,<br>and you'll return to the Landing Page.</p>
 <button class="socan" id="soc">CANCEL</button><button class="soyes" id="soy">YES, START OVER <small>▶</small></button></div></div>`;
 dlgFit('#sobox',600,370);
 $('#soc').focus();
 $('#soc').onclick=()=>{closeDlg();if(back&&back.focus)back.focus()};
 $('#sox').onclick=$('#soc').onclick;
 $('#soy').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}S=fresh();qi=0;ans=null;bs=0;ak=newAk();nx=newNx();closeDlg();
  if((location.hash||'#home')==='#home')render();else go('home')};
}

/* ---------- pages ---------- */
const R={};
R.home=()=>{setAcc('#ec7fb8','#b19ccb');const d=new Date(),dd=String(d.getDate()).padStart(2,'0'),mm=String(d.getMonth()+1).padStart(2,'0');
 const ui=S.ui||{};
 const sp=(x,y,s)=>`<i class="sp" style="--x:${x};--y:${y};width:${s}px"></i>`;
 const dot=(x,y,s)=>`<i class="dt" style="--x:${x};--y:${y};width:${s}px"></i>`;
 const tube=(k,c)=>{const st=pState(k);return `<a class="tube ${st}" href="${S.id?'#'+k:'#register'}" style="--c:${c}" aria-label="${P[k].id}: ${PSL[st]}"><span class="glass"><span class="liq"></span></span><b>${P[k].id}</b></a>`};
 return `<div class="cstage fade" id="cstage"><div class="console" id="console">
 <section class="ctl bright" aria-label="Screen brightness"><div class="well"><input type="range" id="brt" min="10" max="100" step="5" value="${ui.brt||100}" aria-label="Brightness"><span class="val" id="brtv" aria-hidden="true"></span><span class="nm" aria-hidden="true">Brightness</span></div></section>
 <section class="ctl vol" aria-label="Volume"><div class="well"><input type="range" id="vol" min="0" max="100" step="5" value="${ui.vol!=null?ui.vol:0}" aria-label="Volume"><span class="val" id="volv" aria-hidden="true"></span><span class="nm" aria-hidden="true">Volume</span></div></section>
 <div class="tv"><div class="scr" id="scr">
  <div class="stars" aria-hidden="true">${sp(97,56,32)}${sp(125,538,32)}${sp(930,297,32)}${dot(55,244,11)}${dot(491,50,11)}${dot(560,316,11)}${dot(789,499,11)}${dot(878,566,11)}${dot(919,153,11)}${dot(956,68,11)}${dot(935,487,11)}${dot(107,445,11)}${dot(167,286,11)}${dot(114,147,11)}${dot(264,528,11)}${dot(72,578,11)}</div>
  <h1 class="sr">Orbit of Culture</h1>
  <img class="oclogo" src="a/oc-logo.webp" alt="" width="633" height="282">
  <p class="otag">Explore why analog culture continues to return in a digital society</p>
  <a class="enter" href="#register">Enter Mission</a>
  <p class="hint">${touch?'Tap to explore':'Use mouse / keyboard to explore'}</p>
 </div></div>
 <div class="dates" role="img" aria-label="Today's date, ${dd}/${mm}"><span class="flip l">${dd}</span><span class="flip r">${mm}</span><i class="sp big" aria-hidden="true"></i><i class="swoosh" aria-hidden="true"></i></div>
 <section class="sig" aria-label="Planet signals"><p class="det"><i></i>Signal Detected</p>
  <div class="tubes">${tube('nexus','#95e9ff')}${tube('ark','#ffd879')}${tube('tact','#ff8dbf')}</div></section>
 <div class="deck"><span class="vent" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
  <span class="keys" role="group" aria-label="Planet signal lights">${[['nexus','#95e9ff'],['ark','#ffd879'],['tact','#ff8dbf']].map(([k,g])=>{const off=(S.ui&&S.ui.off||[]).includes(k);return `<button type="button" class="key${off?'':' on'}" data-k="${k}" aria-pressed="${!off}" aria-label="${P[k].id} signal light" style="--g:${g}"></button>`}).join('')}</span>
  <span class="strip" id="strip" role="img" aria-label="Star scanner. Drag to look around the stars."><span class="field" id="field"></span></span>
  <span class="knobs">${[50,-17,-53].map((r,i)=>`<button type="button" class="knob" role="slider" aria-label="Dial ${i+1}" aria-valuemin="-135" aria-valuemax="135" aria-valuenow="${(S.ui&&S.ui.kn&&S.ui.kn[i]!=null)?S.ui.kn[i]:r}" style="--r:${(S.ui&&S.ui.kn&&S.ui.kn[i]!=null)?S.ui.kn[i]:r}deg"></button>`).join('')}</span>
  <span class="vent" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
 </div></div>`};
R.home.on=()=>{
 const b=$('#brt'),v=$('#vol'),scr=$('#scr');
 const ui=()=>S.ui||(S.ui={});
 const fill=el=>el.parentNode.style.setProperty('--pn',((el.value-el.min)/(el.max-el.min)).toFixed(4));
 const ub=()=>{fill(b);$('#brtv').textContent=b.value+'%';b.setAttribute('aria-valuetext',b.value+'%');scr.style.setProperty('--brt',(.45+.55*b.value/100).toFixed(3))};
 const uv=()=>{fill(v);$('#volv').textContent=v.value+'%';v.setAttribute('aria-valuetext',v.value==0?'Music off':v.value+'%')};
 b.oninput=()=>{ub();ui().brt=+b.value;save()};
 v.oninput=()=>{uv();ui().vol=+v.value;save();Music.set(+v.value)};
 ub();uv();
 /* planet lights: press to switch on/off; the matching signal tube follows */
 const lights=()=>$$('.key').forEach(k=>{const t=$(`.tube[href$="${k.dataset.k}"]`)||$$('.tube')[['nexus','ark','tact'].indexOf(k.dataset.k)];if(t)t.classList.toggle('dim',!k.classList.contains('on'))});
 $$('.key').forEach(k=>k.onclick=()=>{const on=!k.classList.contains('on');k.classList.toggle('on',on);k.setAttribute('aria-pressed',on);
  ui().off=$$('.key:not(.on)').map(x=>x.dataset.k);save();lights();Music.blip(on?880:440)});
 lights();
 /* knobs: drag round, scroll wheel, or arrow keys */
 const kn=$$('.knob'),setK=(el,a)=>{a=Math.max(-135,Math.min(135,Math.round(a)));el.style.setProperty('--r',a+'deg');el.setAttribute('aria-valuenow',a);
  const u=ui();u.kn=kn.map(x=>+x.getAttribute('aria-valuenow'));save()};
 kn.forEach(el=>{
  const ang=e=>{const r=el.getBoundingClientRect();return Math.atan2(e.clientX-(r.left+r.width/2),-(e.clientY-(r.top+r.height/2)))*180/Math.PI};
  el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('grab');setK(el,ang(e))};
  el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))setK(el,ang(e))};
  el.onpointerup=el.onpointercancel=()=>el.classList.remove('grab');
  el.onwheel=e=>{e.preventDefault();setK(el,+el.getAttribute('aria-valuenow')-Math.sign(e.deltaY)*10)};
  el.onkeydown=e=>{const d={ArrowUp:10,ArrowRight:10,ArrowDown:-10,ArrowLeft:-10}[e.key];if(d){e.preventDefault();setK(el,+el.getAttribute('aria-valuenow')+d)}};
 });
 /* star scanner: a wide starfield that drifts and can be dragged sideways */
 const strip=$('#strip'),field=$('#field'),FW=2600;let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 let h='';for(let i=0;i<90;i++){const x=rnd()*FW,y=6+rnd()*78,big=rnd()<.18,c=['#fff','#fff','#fff','#95e9ff','#ffd879','#ff8dbf'][Math.floor(rnd()*6)];
  h+=big?`<i class="sp" style="--x:${x.toFixed(0)};--y:${(y-6).toFixed(0)};width:12px"></i>`:`<i class="dt" style="--x:${x.toFixed(0)};--y:${y.toFixed(0)};width:${(2+rnd()*3).toFixed(1)}px;background:${c};box-shadow:0 0 5px ${c}"></i>`}
 for(let i=0;i<4;i++){const x=200+i*640+rnd()*200,y=10+rnd()*55,c=['#95e9ff','#ffd879','#ff8dbf','#b19ccb'][i];h+=`<i class="pl" style="--x:${x.toFixed(0)};--y:${y.toFixed(0)};--c:${c}"></i>`}
 field.innerHTML=`<span>${h}</span><span style="left:${FW}px">${h}</span>`;
 let off=0,vel=0,drag=null,last=performance.now();const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const k=()=>parseFloat(getComputedStyle($('#console')).getPropertyValue('--k'))||1;
 strip.onpointerdown=e=>{e.preventDefault();strip.setPointerCapture(e.pointerId);drag={x:e.clientX,o:off};vel=0;strip.classList.add('grab')};
 strip.onpointermove=e=>{if(!drag)return;const n=drag.o+(e.clientX-drag.x)/k();vel=n-off;off=n};
 strip.onpointerup=strip.onpointercancel=()=>{drag=null;strip.classList.remove('grab')};
 const tick=t=>{if(!field.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  if(!drag){vel*=.94;off+=vel+(still?0:-14*dt)}
  off=((off%FW)+FW)%FW-FW;field.style.transform=`translateX(${off.toFixed(1)}px)`;requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
 if(+v.value===0)Music.set(0);
 fitConsole();
};

/* background music: an original, generated retro-space ambient loop (Web Audio, works offline, no files).
   Off at 0% volume (the default); any value above 0 starts it. */
const Music=(()=>{let ac,out,timer,vol=0,bar=0,next=0;
 const CH=[[53,57,60,64],[52,55,59,62],[50,53,57,64],[48,55,59,64]];/* Fmaj7 Em7 Dm9 Cmaj7, MIDI */
 const hz=m=>440*Math.pow(2,(m-69)/12);
 function init(){if(ac)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();
  out=ac.createGain();out.gain.value=0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;
  const dl=ac.createDelay(1);dl.delayTime.value=.42;const fb=ac.createGain();fb.gain.value=.38;const wet=ac.createGain();wet.gain.value=.35;
  out.connect(lp);lp.connect(ac.destination);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(ac.destination)}
 function note(f,t,d,type,g,a){const o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.value=f;
  e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.setTargetAtTime(0,t+d-a*.5,a*.6);o.connect(e);e.connect(out);o.start(t);o.stop(t+d+a*3)}
 function sched(){const B=4.8;while(next<ac.currentTime+1.5){const c=CH[bar%4],t=next;
   c.forEach((m,i)=>{note(hz(m),t,B,'triangle',.045,1.4);note(hz(m)*1.004,t,B,'sine',.03,1.6)});
   note(hz(c[0]-12),t,B,'sine',.09,.4);
   for(let s=0;s<8;s++)if(Math.random()<.55){const m=c[Math.floor(Math.random()*4)]+12+(Math.random()<.3?12:0);note(hz(m),t+s*B/8,.9,'sine',.035,.01)}
   next+=B;bar++}}
 function set(v){vol=v;if(v>0){init();if(!ac)return;ac.resume();if(!timer){next=ac.currentTime+.1;sched();timer=setInterval(sched,400)}
   out.gain.setTargetAtTime(Math.pow(v/100,2)*.9,ac.currentTime,.25)}
  else if(ac){out.gain.setTargetAtTime(0,ac.currentTime,.2);clearInterval(timer);timer=null;setTimeout(()=>{if(!vol)ac.suspend()},800)}}
 function blip(f){if(!ac||!vol)return;note(f,ac.currentTime,.25,'square',.02,.005)}
 /* a saved volume resumes on the visitor's first tap or key (browsers block sound before that) */
 const wake=()=>{const v=S.ui&&S.ui.vol;if(v>0&&!timer)set(v);removeEventListener('pointerdown',wake);removeEventListener('keydown',wake)};
 addEventListener('pointerdown',wake);addEventListener('keydown',wake);
 /* sound effects: generated, no files; they follow the same volume slider and stay silent at 0% */
 let fxo,noise;
 function fxInit(){if(!ac||fxo)return;fxo=ac.createGain();fxo.connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
 function hiss(t,dur,type,f0,f1,peak,att,q){const s=ac.createBufferSource();s.buffer=noise;const f=ac.createBiquadFilter();f.type=type;f.Q.value=q||.9;
  f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=ac.createGain();env(g,t,att,peak,dur);
  s.connect(f);f.connect(g);g.connect(fxo);s.start(t,Math.random()*.4);s.stop(t+dur+att+.05)}
 function tone(t,f,dur,type,peak,f2){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  const g=ac.createGain();env(g,t,.006,peak,dur);o.connect(g);g.connect(fxo);o.start(t);o.stop(t+dur+.05)}
 const FX={
  /* paper: a soft dry swish, tiny crinkle grains, then a light flap as the page lands */
  flip:t=>{hiss(t,.3,'bandpass',600,1500,.1,.08,.7);hiss(t+.05,.22,'lowpass',2200,1200,.03,.06);for(let i=0;i<6;i++)hiss(t+.05+Math.random()*.25,.012+Math.random()*.012,'bandpass',1400+Math.random()*1400,1400+Math.random()*1400,.01+Math.random()*.015,.003,1.2);hiss(t+.36,.09,'lowpass',500,180,.15,.008)},
  rustle:t=>hiss(t,.12,'highpass',2400,3600,.18,.02),
  tick:t=>tone(t,1500,.035,'sine',.06),
  click:t=>{tone(t,900,.05,'square',.035);tone(t+.012,1800,.03,'sine',.04)},
  select:t=>{tone(t,660,.09,'triangle',.16);tone(t+.07,990,.14,'triangle',.14)},
  /* a mechanical keyboard key: sharp switch click, then the keycap bottoming out, then a faint rattle */
  type:t=>{const r=Math.random();hiss(t,.008,'bandpass',3200+r*1200,3200+r*1200,.95,.0005,1.2);hiss(t+.012,.05,'bandpass',1000+r*350,850+r*300,1.1,.001,1.8);tone(t+.012,520+r*120,.045,'triangle',.14,380);tone(t+.012,1250+r*200,.025,'square',.03);hiss(t+.045,.016,'highpass',4500,6000,.14,.001)},
  reroll:t=>{for(let i=0;i<6;i++)tone(t+i*.045,500+i*160+Math.random()*80,.04,'square',.04)},
  /* a gentle transmission chime instead of a whoosh */
  whoosh:t=>{tone(t,523.25,.35,'sine',.12,1046.5);tone(t+.08,1318.5,.5,'sine',.07);tone(t+.16,1975.5,.6,'sine',.04);tone(t+.08,659.25,.4,'triangle',.05)},
  drop:t=>{hiss(t,.35,'bandpass',2600,500,.3,.08);tone(t+.38,180,.14,'triangle',.22,90);hiss(t+.38,.06,'highpass',1800,2600,.2,.003)},
  begin:t=>{[523.25,659.25,783.99,1046.5].forEach((f,i)=>{tone(t+i*.09,f,.5,'triangle',.14);tone(t+i*.09,f*2,.3,'sine',.04)})},
  nope:t=>{tone(t,220,.12,'square',.05);tone(t+.13,180,.16,'square',.05)},
  /* a soft tap: a stamp or fragment set down on the board */
  place:t=>{tone(t,420,.06,'triangle',.12,300);hiss(t,.03,'bandpass',1800,1200,.08,.002,1.4)},
  /* a rubber stamp pressed onto card: dull thump, paper slap, short ink squish */
  stamp:t=>{tone(t,140,.16,'sine',.32,70);hiss(t,.05,'lowpass',900,300,.3,.002,.8);hiss(t+.03,.09,'bandpass',2400,1400,.06,.01,1.1)},
  pop:t=>{tone(t,700,.07,'sine',.09,360)},
  pickup:t=>{tone(t,520,.05,'triangle',.08,760)},
  correct:t=>{tone(t,783.99,.16,'triangle',.15);tone(t+.1,1174.66,.3,'triangle',.14);tone(t+.1,2349.3,.2,'sine',.03)},
  wrong:t=>{tone(t,311.13,.16,'triangle',.13,293.66);tone(t+.14,233.08,.28,'triangle',.12,220)},
  /* a short sparkle for opening a panel or dialog */
  open:t=>{[1318.5,1760,2349.3].forEach((f,i)=>tone(t+i*.04,f,.18,'sine',.05))},
  /* achievement unlocked: rising arpeggio with a shimmer on top */
  unlock:t=>{[523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>{tone(t+i*.08,f,.6,'triangle',.13);tone(t+i*.08,f*2,.35,'sine',.035)});hiss(t+.35,.5,'highpass',5000,9000,.05,.05)},
  /* mission complete: a longer major fanfare and a soft bell chord */
  complete:t=>{[[523.25,0],[659.25,.12],[783.99,.24],[1046.5,.36],[783.99,.6],[1046.5,.72]].forEach(([f,d])=>{tone(t+d,f,.45,'triangle',.14);tone(t+d,f/2,.45,'sine',.05)});
   [523.25,659.25,783.99,1046.5].forEach(f=>tone(t+.95,f,1.6,'sine',.06));hiss(t+.9,.9,'highpass',5000,9500,.05,.08)},
  save:t=>{tone(t,880,.1,'sine',.1);tone(t+.09,1318.5,.22,'sine',.09)}};
 function fx(n){if(!ac||!vol||!FX[n])return;if(ac.state!=='running')ac.resume();fxInit();
  fxo.gain.value=Math.pow(vol/100,1.4)*.9;FX[n](ac.currentTime+.01)}
 return{set,blip,fx}})();
const sfx=n=>{try{Music.fx(n)}catch(e){console.warn('sfx',n,e)}};
/* sound hooks shared by every page: hovers tick, clicks answer back */
{let lastHover=null;
 addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const el=e.target.closest('.bpc,.bchip,.brole,.hbtn,nav.main a,.bopt,.enter,.cont,.chars2 [data-base],.reroll,.bbegin,.bflip,.tube,.key,.knob,.npill,.nstart:not(:disabled),.tbtn,.btn,.hwbtn,.hslot,.ncard,.q2-o:not(:disabled),.q2-back,.q2-next:not(:disabled),.nxr-op,.tcr-op,[data-o],[data-n],.stp,.cf,.r2-th,.r2-wb,.ypill,button:not(:disabled),a[href]');
  if(el&&el!==lastHover)sfx('tick');lastHover=el});
 addEventListener('click',e=>{const t=e.target;
  if(t.closest('.bopt,[data-base]'))sfx('select');
  else if(t.closest('#gen'))sfx('reroll');
  else if(t.closest('.enter,.brole'))sfx('whoosh');
  else if(t.closest('#cont'))sfx(S.name.trim()?'whoosh':'nope');
  else if(t.closest('#begin'))sfx(S.before!=null?'begin':'nope');
  else if(t.closest('nav.main a,.hbtn,#pm,.tube'))sfx('click');
  else if(t.closest('.q2-o[data-f],.q2-o[data-a],.nxr-op,.tcr-op,[data-o],[data-n],.stp,[data-ps]'))sfx('select');
  else if(t.closest('#sr,[data-save]'))sfx('open');
  else if(t.closest('.nstart:not(:disabled),.q2-next:not(:disabled)'))sfx('whoosh');
  else if(t.closest('.nstart:disabled,.q2-next:disabled'))sfx('nope');
  else if(t.closest('button:not(:disabled),a[href],[role=button]')&&!t.closest('[data-q],.g-del,.ghost,.g-rot'))sfx('click')});
 addEventListener('input',e=>{if(e.target.id==='nm')sfx('type')});}
/* Cinematic hand-off from the landing CRT to the next page:
   1 zoom towards the CRT while the side controls slide away · 2 scanlines, flicker, RGB split
   3 shift to deep navy #181B4B with a centre glow and signal interference · 4 white-blue light reveals the next page */
function cineTo(dest){
 const st=$('#cstage'),c=$('#console'),scr=$('#scr');if(!st||st.classList.contains('cine'))return;
 const sr=st.getBoundingClientRect(),r=scr.getBoundingClientRect();
 st.style.transformOrigin=`${r.left+r.width/2-sr.left}px ${r.top+r.height/2-sr.top}px`;
 const k=Math.max(innerWidth/r.width,innerHeight/r.height)*1.08;st.style.setProperty('--zk',k.toFixed(3));
 let fx=$('#cinefx');if(fx)fx.remove();
 fx=document.createElement('div');fx.id='cinefx';fx.setAttribute('aria-hidden','true');
 fx.innerHTML='<i class="navy"></i><i class="glow"></i><i class="intf"></i><i class="light"></i>';document.body.appendChild(fx);
 document.body.classList.add('cine-run');
 st.classList.add('cine');                                   /* 0.0s zoom + controls leave */
 setTimeout(()=>scr.classList.add('crtfx'),650);             /* 0.65s CRT scanlines/flicker/RGB */
 setTimeout(()=>fx.classList.add('s3'),1500);                /* 1.5s navy shift + glow + interference */
 setTimeout(()=>{fx.classList.add('s4');                     /* 2.3s white-blue light, load next page */
  document.body.classList.add('arrive');go(dest);
  setTimeout(()=>fx.classList.add('out'),350);               /* reveal */
  setTimeout(()=>{fx.remove();document.body.classList.remove('cine-run','arrive')},2200)},2300);
}
/* the 1920×945 Figma console is scaled as one piece to fit the viewport at every width */
function fitConsole(){const st=$('#cstage'),c=$('#console');if(!st||!c)return;
  const W=1920,H=945,aw=st.clientWidth,ah=Math.max(200,innerHeight-($('#hd').offsetHeight||0)-($('#steps').offsetHeight||0));
 const k=Math.min(aw/W,ah/H);c.style.setProperty('--k',k);st.style.height=(H*k)+'px';c.style.top='0px';
 st.style.marginTop=Math.max(0,Math.round((ah-H*k-36)/2))+'px'}
addEventListener('resize',()=>{if($('#cstage'))fitConsole()});

/* Staff ID card, redrawn as vector from the Figma card art so it stays sharp at any size */
const sparkle=(x,y,r)=>`<path d="M${x} ${y-r}C${x+r*.12} ${y-r*.25} ${x+r*.25} ${y-r*.12} ${x+r} ${y}C${x+r*.25} ${y+r*.12} ${x+r*.12} ${y+r*.25} ${x} ${y+r}C${x-r*.12} ${y+r*.25} ${x-r*.25} ${y+r*.12} ${x-r} ${y}C${x-r*.25} ${y-r*.12} ${x-r*.12} ${y-r*.25} ${x} ${y-r}Z" fill="#f0deec"/>`;
const pix=(x,y,c,s=11)=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${c}"/>`;
const dots=(x0,y0,cols,rows,gap)=>{let h='';for(let r=0;r<rows;r++)for(let c=0;c<cols-r;c++)h+=`<circle cx="${x0+c*gap+(r%2)*gap/2}" cy="${y0+r*gap}" r="1.6"/>`;return h};
const cardSVG=b=>`<svg class="cardart" viewBox="0 0 473 741" width="473" height="741" aria-hidden="true">
 <defs><linearGradient id="cbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1c4b"/><stop offset=".5" stop-color="#352b61"/><stop offset="1" stop-color="#4f3a79"/></linearGradient>
 <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6f9e" stop-opacity=".95"/><stop offset="1" stop-color="#8a6f9e" stop-opacity=".85"/></linearGradient></defs>
 <rect x="10" y="10" width="453" height="721" rx="20" fill="url(#cbg)" stroke="#fff" stroke-width="2.5"/>
 <g fill="#b19ccb" fill-opacity=".35">${dots(38,38,6,4,19)}${dots(340,630,6,4,19)}</g>
 <g stroke="#f0deec" stroke-width="2.5" stroke-linecap="round"><line x1="38" y1="72" x2="124" y2="72"/><line x1="349" y1="72" x2="435" y2="72"/></g>
 <text x="236.5" y="84" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="33" letter-spacing="2.5" fill="#f0deec">STAFF ID</text>
 ${pix(388,100,'#72cfe9')}${pix(399,111,'#72cfe9')}${pix(410,122,'#9fd9ee')}
 ${sparkle(96,129,13)}${sparkle(72,162,17)}${sparkle(78,689,13)}
 ${pix(38,432,'#f8c2da')}${pix(49,443,'#f8c2da')}${pix(60,454,'#e78fbd')}
 ${pix(431,679,'#ffe1b3')}${pix(420,690,'#f6c27e')}${pix(409,701,'#f5a05a')}
 <ellipse cx="322" cy="433" rx="122" ry="36" transform="rotate(-19 322 433)" fill="none" stroke="#f0deec" stroke-width="2.5"/>
 <image href="a/reg/portrait-${b}.webp" x="102" y="174" width="268" height="268" preserveAspectRatio="xMidYMid slice" class="por" id="por"/>
 <rect x="101.5" y="172.5" width="270" height="270" fill="none" stroke="#f0deec" stroke-width="3"/>
 <rect x="226" y="139" width="147" height="33" fill="#f0deec"/>
 <text x="299.5" y="163" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="500" font-size="18" letter-spacing=".5" fill="#2b2c6d">RESEARCHER</text>
 ${sparkle(436,396,13)}<circle cx="394" cy="378" r="3.5" fill="#6a8fd8"/><circle cx="356" cy="460" r="3.5" fill="#e78fbd"/><circle cx="238" cy="487" r="3.5" fill="#ffd879"/>
 <g fill="#f0deec"><circle cx="53" cy="500" r="7"/><circle cx="53" cy="592" r="7"/><circle cx="419" cy="572" r="7"/><circle cx="419" cy="664" r="7"/></g>
 <g stroke="#f0deec" stroke-width="2.5"><line x1="53" y1="500" x2="53" y2="560"/><line x1="419" y1="513" x2="419" y2="572"/><line x1="53" y1="592" x2="53" y2="652"/><line x1="419" y1="606" x2="419" y2="664"/></g>
 <text x="69" y="508" font-family="Space Grotesk, sans-serif" font-weight="500" font-size="19" letter-spacing=".5" fill="#f0deec">NAME</text>
 <text x="69" y="600" font-family="Space Grotesk, sans-serif" font-weight="500" font-size="19" letter-spacing=".5" fill="#f0deec">RESEARCHER ID</text>
 <rect x="55" y="513" width="362" height="47" fill="url(#bar)"/><rect x="55" y="606" width="362" height="46" fill="url(#bar)"/>
</svg>`;
R.register=()=>{setAcc('#ec7fb8','#b19ccb');
 if(!S.id){S.id=newId();save()}
 if(S.base>1){S.base=0;save()}
 const ic={user:`<svg viewBox="0 0 26 29" width="26" height="29" fill="none" stroke="#fff" stroke-width="2"><circle cx="13" cy="8" r="6.5"/><path d="M1.5 28c0-6.6 5.1-11 11.5-11s11.5 4.4 11.5 11"/></svg>`,
  star:`<svg viewBox="0 0 34 34" width="34" height="34" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M17 2.5l4.3 9.2 10.1 1.2-7.5 6.9 2 10-8.9-5-8.9 5 2-10-7.5-6.9 10.1-1.2z"/></svg>`,
  idc:`<svg viewBox="0 0 30 22" width="30" height="22" fill="none" stroke="#fff" stroke-width="2"><rect x="1" y="1" width="28" height="20" rx="2"/><circle cx="9.5" cy="9" r="3"/><path d="M4.5 17c.8-2.6 2.7-4 5-4s4.2 1.4 5 4M18 7.5h7M18 11.5h7M18 15.5h5"/></svg>`};
 return `<div class="cstage fade" id="cstage"><div class="console reg" id="console">
 <div class="rgb" id="badge">
  
  <i class="rgsb" aria-hidden="true"></i>
  <div class="rgcard" aria-label="Your researcher ID card preview">
   ${cardSVG(S.base)}
   <span class="gl nmv" id="cnm" aria-hidden="true"></span><span class="gl idv" id="cid" aria-hidden="true"></span>
   <span class="sr" id="cardtxt"></span>
  </div>
  <i class="rgc" aria-hidden="true"></i>
  <img class="rgs" src="a/reg/lanyard.webp" alt="" width="120" height="292">
 </div>
 <i class="vdiv" aria-hidden="true"></i>
 <div class="regform">
  <h1>RESEARCHER REGISTRATION</h1>
  <p class="lead">Create your researcher identity before the mission begins.</p>
  <div class="rbox r1"><span class="ri">${ic.user}</span><div class="rin"><label for="nm">RESEARCHER NAME</label><input id="nm" type="text" maxlength="16" autocomplete="off" spellcheck="false" value="${esc(S.name)}" placeholder="Enter Your Name..."></div></div>
  <div class="rbox r2"><span class="ri">${ic.star}</span><div class="rin"><span class="lb" id="chl">SELECT CHARACTER</span>
   <div class="chars2" role="radiogroup" aria-labelledby="chl">${[0,1].map(b=>`<button type="button" role="radio" aria-checked="${S.base===b}" data-base="${b}" class="${S.base===b?'sel':''}" aria-label="Researcher ${b+1}"><img src="a/reg/thumb-${b}.webp" alt="" width="105" height="105"></button>`).join('')}</div></div></div>
  <div class="rbox r3"><span class="ri">${ic.idc}</span><div class="rin"><span class="lb">RESEARCHER ID</span><b class="ridv" id="rid">${esc(S.id)}</b></div>
   <button type="button" class="reroll" id="gen" aria-label="Reroll Researcher ID">${I.restart}<span>REROLL</span></button></div>
  <p class="rstat" id="rstat"><i></i><span>Status: Pending Mission</span></p>
  <button type="button" class="cont" id="cont">CONTINUE TO MISSION BRIEFING <span aria-hidden="true">▶</span></button>
 </div>
 </div></div>`};
/* ID-card lettering: the glyph images from the "Font for the staff id" frame in Figma */
const GW={A:50,B:49,C:47,D:49,E:39,F:37,G:47,H:45,I:39,J:46,K:48,L:38,M:64,N:46,O:49,P:44,Q:49,R:44,S:46,T:46,U:46,V:49,W:71,X:51,Y:51,Z:41,'-':25,0:47,1:32,2:44,3:46,4:50,5:45,6:45,7:43,8:47,9:45};
function glyphs(el,txt,max){const t=String(txt||'').toUpperCase().replace(/[^A-Z0-9\- ]/g,'');const gap=10,sp=26;
 const w=[...t].reduce((a,c)=>a+(c===' '?sp:GW[c]+gap),0)-gap;const k=Math.min(.42,max/Math.max(1,w));
 el.innerHTML=[...t].map(c=>c===' '?`<i style="width:${sp*k}px"></i>`:`<img src="a/reg/g/${c==='-'?'dash':c}.webp" alt="" style="width:${GW[c]*k}px;margin-right:${gap*k}px">`).join('')}
const newId=()=>'CR-'+String(Math.floor(Math.random()*10000)).padStart(4,'0');
R.register.on=()=>{setTimeout(()=>sfx("drop"),80);
 const nm=$('#nm'),cont=$('#cont');
 const upd=()=>{glyphs($('#cnm'),S.name.trim(),300);glyphs($('#cid'),S.id,300);
  $('#cardtxt').textContent=`Name: ${S.name.trim()||'not entered yet'}. Researcher ID: ${S.id}.`;
  const ok=!!(S.name.trim()&&S.id);cont.setAttribute('aria-disabled',!ok);cont.classList.toggle('off',!ok);
  };
 upd();
 nm.oninput=()=>{S.name=nm.value;save();upd()};
 nm.onkeydown=e=>{if(e.key==='Enter')cont.click()};
 $$('[data-base]').forEach(b=>b.onclick=()=>{S.base=+b.dataset.base;save();const p=$('#por');p.classList.remove('swap');void p.offsetWidth;p.setAttribute('href',`a/reg/portrait-${S.base}.webp`);p.classList.add('swap');
  $$('[data-base]').forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-checked',x===b)})});
 $('#gen').onclick=()=>{S.id=newId();save();$('#rid').textContent=S.id;const r=$('#rid');r.classList.remove('flash');void r.offsetWidth;r.classList.add('flash');upd();header('register')};
 cont.onclick=()=>{if(!(S.name.trim()&&S.id)){nm.focus();nm.classList.remove('need');void nm.offsetWidth;nm.classList.add('need');return}S.name=S.name.trim();save();go('briefing')};
 fitConsole();
};

/* briefing: the Mission Brief open book from Figma (frame 9:192), on the same 1920×945 scaled stage as home and registration.
   Two spreads: 01 Mission Brief + 02 Definition, then 03 Context + 04 Question. "Press to flip" turns the right page right-to-left. */
const chk=`<svg class="btk" viewBox="0 0 27 23" width="27" height="23" aria-hidden="true"><path d="M3.2 12.6L5.2 11.3L10 17C14.4 10.8 19.2 5.2 25.4 1.2L26.3 2.2C20.3 7.7 15.1 14 10.8 21.7H10Z" fill="#1b1c4b"/></svg>`;
const slashes=`<svg class="sls" viewBox="0 0 47 33" width="47" height="33" aria-hidden="true">${[0,1,2,3].map(i=>`<path d="M${11+i*10} 2L${2+i*10} 31" stroke="#f2a6d2" stroke-width="4.5" stroke-linecap="round"/>`).join('')}</svg>`;
const BPG=[
()=>`<h2 class="bt">${slashes}<span>MISSION BRIEF</span>${slashes}</h2>
 <span class="ypill yp1">Your Mission</span>
 <ul class="bchk">${['Investigate 3 cultural planets','Complete each research task','Collect findings &amp; reflections','Submit your final report'].map((t,i)=>`<li style="top:${178+i*36}px"><i class="box"></i>${chk}${t}</li>`).join('')}</ul>
 ${[['nexus','#d1f6ff',34,345,[11,5,138,133]],['ark','#ffeccf',226,380,[18,22,125,120]],['tact','#ffd2f0',418,319,[21,12,123,124]]].map(([k,bg,x,y,im])=>`<div class="bpc" style="left:${x}px;top:${y}px;background:${bg}"><img src="a/reg/fp-${k}.webp" alt="${P[k].id} key visual" style="left:${im[0]}px;top:${im[1]}px;width:${im[2]}px;height:${im[3]}px"><b>${P[k].id}</b></div>`).join('')}
 <p class="bpara" style="left:39px;top:593px">You have been assigned to investigate three cultural worlds. Each world represents a different way analog practices can remain meaningful in today's digital society.<br><b>Your task is to observe, interact, collect findings, and complete the research mission.</b></p>`,
()=>`<p class="bk">02 DEFINITION</p><span class="ypill yp2">What is analog culture?</span>
 <p class="bpara" style="left:36px;top:155px">For this project, analog culture refers to the contemporary use, revival, and appreciation of older physical technologies, media, and <span class="nw">hands-on</span> practices.</p>
 <p class="bpara" style="left:36px;top:316px">Examples:</p>
 ${[['Film Photography',36,357],['Vinyl Records',322,357],['Retro Gaming',36,418],['Cassette Tapes',322,418],['Journaling',36,479],['Scrapbooking',322,479],['Handmade Craft',179,540]].map(([t,x,y])=>`<span class="bchip" style="left:${x}px;top:${y}px">${t}</span>`).join('')}
 <p class="bpara" style="left:30px;top:620px">These practices often involve physical objects, manual processes, and more direct interaction compared with digital alternatives.</p>
 <button type="button" class="bflip nx" data-turn="1">PRESS TO FLIP<span aria-hidden="true"> ▶</span></button>`,
()=>`<p class="bk">03 CONTEXT</p><span class="ypill yp3">Why is analog culture returning?</span>
 <p class="bpara" style="left:38px;top:156px;width:580px">Digital technology makes many activities faster, easier, and more convenient. However, people continue to return to physical and <span class="nw">hands-on</span> practices because they can offer different experiences,</p>
 <p class="bpara" style="left:38px;top:339px">Such as</p>
 ${[['Greater Intentionality',34,378,310],['Creative Control',385,374,237],['Effort and Skill',34,439,234],['Enjoyment of the Process',289,439,332],['Physical Interaction',34,501,284],['Personal Involvement',338,501,283],['Memory and Emotional Connection',108,560,422]].map(([t,x,y,w])=>`<span class="bchip" style="left:${x}px;top:${y}px;width:${w}px">${t}</span>`).join('')}
 <p class="bpara" style="left:38px;top:651px;width:580px">Analog and digital culture do not have to be completely separate. Older practices can also be rediscovered, adapted, and combined with contemporary technology.</p>
 <button type="button" class="bflip pv" data-turn="-1"><span aria-hidden="true">◀ </span>PRESS TO FLIP BACK</button>`,
()=>`<p class="bk">04 QUESTION</p>
 <p class="bpara" style="left:41px;top:101px;width:500px">Why do people still choose physical, slower, or more difficult practices when digital alternatives are easier?</p>
 <button type="button" class="bbegin" id="begin" ${S.before==null?'aria-disabled="true"':''}>BEGIN RESEARCH <span aria-hidden="true">▸</span></button>`];
/* the questionnaire sits on the pink card that the dark panel flips into */
const quizHTML=()=>`<p id="bqq">Before entering the Orbit, how do you see analog culture?</p>
 <div class="bopts" role="radiogroup" aria-labelledby="bqq">${[0,2,1,3].map(i=>`<button type="button" class="bopt ${S.before===i?'sel':''}" role="radio" aria-checked="${S.before===i}" data-bf="${i}">${BEFORE[i]}</button>`).join('')}</div>`;
/* ---- paper page-curl: the turning sheet is folded along the perpendicular bisector of its corner and the dragged point ---- */
let bs=0,turning=false,bP=null,bAnim=0;
const bpg=(i,side)=>`<div class="bpg ${side}">${BPG[i]()}</div>`;
const BW=1300,BH=850,SP=650,REST=[0,0],PEEK=[58,44];
const bC=()=>bs===0?[BW,BH]:[0,BH];
const bRest=(r=(bs===0?[34,26]:REST))=>bs===0?[BW-r[0],BH-r[1]]:[r[0],BH-r[1]];
function bClamp(p){let [x,y]=p;y=Math.min(y,BH+10);
 const lim=(cx,cy,r)=>{const dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy);if(d>r){x=cx+dx*r/d;y=cy+dy*r/d}};
 lim(SP,BH,SP);lim(SP,0,Math.hypot(SP,BH));return [x,y]}
function halfClip(poly,f){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=f(a),fb=f(b);
 if(fa>=0)out.push(a);if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
const polyCSS=p=>p.length<3?'polygon(0 0,0 0,0 0)':`polygon(${p.map(q=>`${q[0].toFixed(1)}px ${q[1].toFixed(1)}px`).join(',')})`;
function bDraw(P){bP=P=bClamp(P);const C=bC(),fr=$('#bfront'),fl=$('#bflap'),cv=$('#bshade');if(!fr||!cv)return;
 const ctx=cv.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
 const dx=C[0]-P[0],dy=C[1]-P[1],L=Math.hypot(dx,dy);
 const prog=bs===0?(BW-P[0])/BW:P[0]/BW;$('#console').classList.toggle('p2',bs===0?prog>.5:prog<=.5);
 if(L<.5){fr.style.clipPath='none';fl.style.visibility='hidden';return}
 const n=[dx/L,dy/L],M=[(C[0]+P[0])/2,(C[1]+P[1])/2],f=q=>(q[0]-M[0])*n[0]+(q[1]-M[1])*n[1];
 const sheet=bs===0?[[SP,0],[BW,0],[BW,BH],[SP,BH]]:[[0,0],[SP,0],[SP,BH],[0,BH]];
 const lifted=halfClip(sheet,f),stay=halfClip(sheet,q=>-f(q));
 fr.style.clipPath=polyCSS(stay);
 const refl=q=>{const d=2*f(q);return [q[0]-d*n[0],q[1]-d*n[1]]};
 const A00=1-2*n[0]*n[0],A01=-2*n[0]*n[1],A11=1-2*n[1]*n[1],mn=2*(M[0]*n[0]+M[1]*n[1]);
 fl.style.visibility='visible';fl.style.clipPath=polyCSS(lifted.map(q=>[BW-q[0],q[1]]));
 fl.style.transform=`matrix(${-A00},${-A01},${A01},${A11},${BW*A00+mn*n[0]},${BW*A01+mn*n[1]})`;
 if(lifted.length<3)return;
 ctx.setTransform(1,0,0,1,200,200);
 const path=p=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath()};
 const w=Math.max(10,Math.min(120,L*.35)),w2=Math.max(14,Math.min(230,L*.6));
 /* shadow cast on the page being revealed */
 ctx.save();path(lifted);ctx.clip();let g=ctx.createLinearGradient(M[0],M[1],M[0]+n[0]*w,M[1]+n[1]*w);
 g.addColorStop(0,'rgba(27,20,60,.45)');g.addColorStop(1,'rgba(27,20,60,0)');ctx.fillStyle=g;ctx.fillRect(-200,-200,1700,1250);ctx.restore();
 /* curl shading on the back of the turning sheet: dark crease, soft highlight, then flat */
 ctx.save();path(lifted.map(refl));ctx.clip();ctx.fillStyle='rgba(70,50,120,.07)';ctx.fillRect(-200,-200,1700,1250);
 g=ctx.createLinearGradient(M[0],M[1],M[0]-n[0]*w2,M[1]-n[1]*w2);
 g.addColorStop(0,'rgba(40,25,80,.34)');g.addColorStop(.1,'rgba(255,255,255,.14)');g.addColorStop(.45,'rgba(255,255,255,.04)');g.addColorStop(1,'rgba(255,255,255,0)');
 ctx.fillStyle=g;ctx.fillRect(-200,-200,1700,1250);ctx.restore()}
function bLayout(){const b=$('#book');if(!b)return;
 $('#bL').innerHTML=bpg(0,'l');$('#bR').innerHTML=bpg(3,'r');
 $('#bfront').innerHTML=bs===0?bpg(1,'r'):bpg(2,'l');$('#bflap').innerHTML=bs===0?bpg(2,'l'):bpg(1,'r');
 $('#bL').inert=bs===0?false:true;$('#bR').inert=bs===0;$('#bflap').inert=true;$('#bquiz').inert=bs===0;
 const h=$('#bhit');h.className='bhit '+(bs===0?'r':'l');h.setAttribute('aria-label',bs===0?'Drag the corner to turn the page':'Drag the corner to turn back');
 $('#console').classList.toggle('p2',bs===1);bookBind();bDraw(bRest())}
function bTween(to,ms,lift,done){cancelAnimationFrame(bAnim);const from=bP.slice(),t0=performance.now();
 const step=now=>{const t=Math.min(1,(now-t0)/ms),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  bDraw([from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e-lift*Math.sin(Math.PI*e)]);
  if(t<1)bAnim=requestAnimationFrame(step);else if(done)done()};bAnim=requestAnimationFrame(step)}
const bLift=on=>{const c=$('#console');if(c)c.classList.toggle('turning',on)};
function bFinish(){turning=false;bs=1-bs;bLayout();const r=bRest();bDraw(bC());bTween(r,260,0,()=>bLift(false))}
function turn(d){if(turning||!$('#book')||(d>0)!==(bs===0))return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){bs=1-bs;bLayout();return}
 turning=true;bLift(true);sfx('flip');const end=bs===0?[0,BH]:[BW,BH];bTween(end,950,150,bFinish)}
function bookBind(){
 $$('#book [data-turn]').forEach(b=>b.onclick=()=>turn(+b.dataset.turn));
 $$('#bquiz [data-bf]').forEach(b=>b.onclick=()=>{S.before=+b.dataset.bf;save();$$('#bquiz [data-bf]').forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-checked',x===b)});const g=$('#begin');if(g)g.removeAttribute('aria-disabled')});
 const bg=$('#book #begin');if(bg)bg.onclick=()=>{if(S.before==null){const o=$('#bquiz .bopts');o.classList.remove('need');void o.offsetWidth;o.classList.add('need');return}go('hub')}}
R.briefing=()=>{if(!regOK()){go('register');return ''}setAcc('#e065a6','#b19ccb');if(bs>1)bs=0;turning=false;
 return `<div class="cstage fade" id="cstage"><div class="console brief ${bs?'p2':''}" id="console">
 <i class="bsheet" aria-hidden="true"></i><i class="broleb" aria-hidden="true"></i><i class="bpink" aria-hidden="true"></i>
 <a class="brole" href="#register" aria-label="Your role: Cultural Researcher. Back to registration"><p>01 Role<br>Cultural Researcher</p><img src="a/reg/body-${S.base>1?0:S.base}.webp" alt=""><span class="brback" aria-hidden="true">◀ BACK TO REGISTRATION</span></a>
 <svg class="barrow" viewBox="0 0 60 40" width="60" height="40" aria-hidden="true"><path d="M1 35C15 38.5 30 34 41 23.5L46.5 29L53 4L29 11.5L35.5 17.5C27 26.5 14 32 1 35Z" fill="#1b1c4b"/></svg>
 <div class="bbook" id="book"><div id="bL"></div><div id="bR"></div><div class="bwrap" id="bfront"></div>
  <div class="bflapw"><div class="bwrap" id="bflap" aria-hidden="true"></div></div>
  <i class="bspine" aria-hidden="true"></i><canvas id="bshade" width="1700" height="1250" aria-hidden="true"></canvas><div class="bhit r" id="bhit" role="presentation"></div></div>
 <div class="bquiz" id="bquiz">${quizHTML()}</div>
 </div></div>`};
R.briefing.on=()=>{bP=bRest();bLayout();fitConsole();
 const h=$('#bhit'),book=$('#book');let drag=null;
 const pt=e=>{const r=book.getBoundingClientRect(),k=r.width/BW;return [(e.clientX-r.left)/k,(e.clientY-r.top)/k]};
 h.onpointerenter=()=>{if(!drag&&!turning){bTween(bRest(PEEK),220,0)}};
 h.onpointerleave=()=>{if(!drag&&!turning)bTween(bRest(),260,0)};
 h.onpointerdown=e=>{if(turning)return;e.preventDefault();cancelAnimationFrame(bAnim);h.setPointerCapture(e.pointerId);drag={moved:0};bLift(true);h.classList.add('drag');bDraw(pt(e))};
 h.onpointermove=e=>{if(!drag)return;drag.moved++;bDraw(pt(e))};
 const up=e=>{if(!drag)return;const moved=drag.moved;drag=null;h.classList.remove('drag');
  const prog=bs===0?(BW-bP[0])/BW:bP[0]/BW;
  if(prog>.3||moved<3){turning=true;sfx('flip');bTween(bs===0?[0,BH]:[BW,BH],Math.max(350,900*(1-prog)),moved<3?150:60,bFinish)}
  else bTween(bRest(),320,0,()=>bLift(false))};
 h.onpointerup=up;h.onpointercancel=up;
 /* grab the page anywhere (not just the corner): the corner follows the pointer's movement */
 const fr=$('#bfront');let g=null;
 book.addEventListener('pointerdown',e=>{if(turning||drag||e.button>0||e.target.closest('button,a,input,.bhit'))return;cancelAnimationFrame(bAnim);
  e.preventDefault();g={x:e.clientX,y:e.clientY,k:book.getBoundingClientRect().width/BW,moved:false,id:e.pointerId}});
 book.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=(e.clientX-g.x)/g.k,dy=(e.clientY-g.y)/g.k;
  if(!g.moved){if(Math.hypot(dx,dy)<8)return;g.moved=true;book.setPointerCapture(g.id);book.classList.add('drag');bLift(true)}
  const C=bC();bDraw([C[0]+dx,C[1]+dy-Math.min(Math.abs(dx)*.12,90)])});
 const gup=e=>{if(!g)return;const was=g.moved;g=null;book.classList.remove('drag');if(!was)return;
  const prog=bs===0?(BW-bP[0])/BW:bP[0]/BW;
  if(prog>.3){turning=true;sfx('flip');bTween(bs===0?[0,BH]:[BW,BH],Math.max(350,900*(1-prog)),60,bFinish)}else bTween(bRest(),320,0,()=>bLift(false))};
 book.addEventListener('pointerup',gup);book.addEventListener('pointercancel',gup);
};
addEventListener('keydown',e=>{if(location.hash==='#briefing'&&!e.target.matches('input,textarea')&&!$('#dlg .dialog')){if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)}});

/* hub */
const POS={nexus:[50,30],ark:[24,60],tact:[76,60]},POSW={nexus:[50,28],ark:[22,64],tact:[78,64]};
let me={x:50,y:88},target=null,near=null,raf=0,keys={};
function wardSlots(){return ORDER.map(k=>{const ok=S.ach.includes(k);return `<div class="wslot ${ok?'got':'lk'}" style="--c:${P[k].acc}" title="${ok?P[k].achv+' · '+P[k].item:'Complete '+P[k].id+' to unlock'}">${ok?avatar(S.base,k,60):`<img src="${P[k].img}" alt=""><span class="lkic">🔒</span>`}</div>`}).join('')}
/* Orbit Hub from the Figma frame (1920×945 stage): the researcher walks; near a planet a Signal Detected card pops up */
const HBT={nexus:'#95e9ff',ark:'#ffd879',tact:'#e065a6'},HBC={nexus:'#cff5ff',ark:'#ffdf9c',tact:'#e78cbc'};/* edge + centre of each button's radial gradient *//* button colour per planet */
const HPL={nexus:{c:[1172,273],s:480,lt:'#8fe0f7',id:'#94e2fa'},ark:{c:[725,605],s:420,lt:'#f4d7ae',id:'#ffd879'},tact:{c:[1609,607],s:410,lt:'#fcd0ee',id:'#f088bb'}};
const HST={none:['Not Started','#d9d3e8'],prog:['In Progress','#ffe1b3'],done:['Completed','#c2f99f']};
const LOCK=`<svg viewBox="0 0 24 28" width="24" height="28" aria-hidden="true"><path d="M6 12V8a6 6 0 0 1 12 0v4" fill="none" stroke="#fff" stroke-width="3.2"/><rect x="2" y="12" width="20" height="15" rx="3" fill="#fff"/><circle cx="12" cy="18.5" r="2.3" fill="#49496f"/><rect x="11" y="19" width="2" height="4.5" rx="1" fill="#49496f"/></svg>`;
R.hub=()=>{if(!regOK()){go('register');return ''}setAcc('#3fd8ff','#a99bff');cancelAnimationFrame(raf);me={x:960,y:850,f:1};target=null;
 const n=ORDER.filter(done).length,sp=(x,y)=>`<i class="sp" style="--x:${x-9};--y:${y-10};width:18px"></i>`,dt=(x,y)=>`<i class="dt" style="--x:${x-2.5};--y:${y-2.5};width:5px"></i>`;
 return `<div class="cstage fade" id="cstage"><div class="console hub" id="console"><div class="hscn" id="scene"><i class="hbg" aria-hidden="true"></i>
 <div class="stars" aria-hidden="true">${[[528,76],[1606,349],[1398,811],[486,813]].map(a=>sp(...a)).join('')}${[[911,58],[1376,76],[1841,86],[766,138],[1726,138],[1524,188],[476,253],[1770,288],[588,295],[486,407],[1830,424],[1354,496],[493,587],[1069,612],[1222,675],[922,747],[91,797],[1069,799],[1271,805],[1805,838],[324,850],[172,861]].map(a=>dt(...a)).join('')}</div>
 <h1 class="hh1">ORBIT HUB</h1><p class="hsub">Explore the three cultural<br>planets and complete your mission.</p>
 <section class="hbox hps" aria-label="Planet status"><h2>Planet Status</h2><ul>${ORDER.map(k=>{const st=pState(k);return `<li><a href="#${k}" style="--s:${HST[st][1]};--i:${HPL[k].id}"><i></i><span>${HST[st][0]}</span><b>${P[k].id}</b></a></li>`}).join('')}</ul>
  <p class="hsum"><span>Completed</span><span>${n}/3</span></p>${n===3?`<button class="hrep" onclick="location.hash='report'">OPEN FINAL REPORT <small>▶</small></button>`:`<p class="hrem">${3-n} planet${3-n===1?'':'s'} remaining. Complete all three<br>to unlock your Final Report.</p>`}</section>
 <section class="hbox hwd" aria-label="Achievement Wardrobe"><h2>Achievement Wardrobe</h2><div class="hslots">${ORDER.map(k=>{const ok=S.ach.includes(k);return `<div class="hslot ${ok?'got':''}" style="--sb:${{nexus:'#95e9ff',ark:'#ffd879',tact:'#ff8dbf'}[k]};--sl:${{nexus:'#2b436f',ark:'#493e35',tact:'#492853'}[k]}" title="${ok?P[k].achv+' · '+P[k].item:'Complete '+P[k].id+' to unlock'}"><span class="hpw"><img class="b${S.base>1?0:S.base}" src="a/reg/slot2-${S.base>1?0:S.base}-${k}.webp" alt="${ok?P[k].item:P[k].id+' locked'}"></span>${ok?'':LOCK}<small>${P[k].id}</small></div>`}).join('')}</div>
  <p class="hsum"><span>Collected</span><span>${S.ach.length}/3</span></p><button class="hwbtn" id="owd">${I.shirt}Wardrobe</button></section>
 ${ORDER.map(k=>{const p=HPL[k];return `<button class="hpl" data-k="${k}" style="--x:${p.c[0]};--y:${p.c[1]};--s:${p.s};--i:${p.id};--g:${PCOL[k][0]};z-index:${p.c[1]}" aria-label="${P[k].id} ${P[k].theme}: ${PSL[pState(k)]}"><img src="a/hub/planet-${k}.webp" alt=""><b>${P[k].id}${done(k)?' ✓':''}</b></button>`}).join('')}
 <div class="hme" id="me"><img src="${S.equip?`a/reg/wdl-${S.base>1?0:S.base}-${S.equip}.webp`:`a/reg/body-${S.base>1?0:S.base}.webp`}" alt="You"></div><!-- wears the outfit picked in the Achievement Wardrobe -->
 <div class="hpop" id="sig" role="status" aria-live="polite"></div>
 <p class="hhint">${touch?'Tap the space to move, or tap a planet':'Move with WASD / arrow keys, or click a planet'}</p>
 <p class="hskip">Prototype shortcut: <button id="skip">mark all planets complete</button></p>
 </div></div></div>`};
R.hub.on=()=>{fitConsole();
 $('#skip').onclick=()=>{ORDER.forEach(k=>{S.planets[k]=Object.assign({},S.planets[k],{started:true,complete:true});if(!S.ach.includes(k))S.ach.push(k)});['home','register','briefing','hub','nexus','nexus-play','ark','ark-play','tact','tact-play','report','quiz','complete'].forEach(v=>{if(!S.visited.includes(v))S.visited.push(v)});save();render()};
 const sc=$('#scene'),c=$('#console'),m=$('#me'),sig=$('#sig');
 sc.querySelectorAll('.hpl').forEach(b=>b.onclick=e=>{e.stopPropagation();go(b.dataset.k)});
 sc.onpointerdown=e=>{if(e.target.closest('.hpl,.hbox,.hpop,a,button'))return;const r=c.getBoundingClientRect(),k=r.width/1920;target={x:(e.clientX-r.left)/k,y:(e.clientY-r.top)/k}};
 $('#owd').onclick=wardrobe;
 near=undefined;let last=0,cand=null,candT=0;
 const tick=t=>{if(!document.body.contains(sc))return;const dt=last?Math.min(50,t-last)/16.7:1;last=t;
  const dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);let mv=false;
  if(dx||dy){target=null;const l=Math.hypot(dx,dy);me.x+=dx/l*7*dt;me.y+=dy/l*7*dt;mv=true;if(dx)me.f=dx}
  else if(target){const vx=target.x-me.x,vy=target.y-me.y,d=Math.hypot(vx,vy);if(d<4)target=null;else{const s=Math.min(d,8*dt);me.x+=vx/d*s;me.y+=vy/d*s;mv=true;if(Math.abs(vx)>2)me.f=Math.sign(vx)}}
  me.x=Math.max(470,Math.min(1860,me.x));me.y=Math.max(190,Math.min(905,me.y));
  m.style.left=me.x+'px';m.style.top=me.y+'px';m.style.zIndex=1500;m.classList.toggle('walk',mv);m.classList.toggle('fl',me.f<0);
  let n=null,best=1e9;ORDER.forEach(k=>{const p=HPL[k],d=Math.hypot(p.c[0]-me.x,p.c[1]-(me.y-70));if(d<p.s*.44+30&&d<best){best=d;n=k}});
  if(n!==near){const first=near===undefined;near=n;sc.querySelectorAll('.hpl').forEach(b=>b.classList.toggle('near',b.dataset.k===n));
   if(n){const p=HPL[n];sig.style.setProperty('--lt',p.lt);sig.style.setProperty('--i',p.id);sig.style.setProperty('--bt',HBT[n]);sig.style.setProperty('--bc',HBC[n]);
    sig.innerHTML=`<p class="hsd"><i></i>Signal Detected</p><b>${P[n].id}</b><span>${P[n].theme}</span><button class="hgo" onclick="location.hash='${n}'">${touch?'TAP TO INVESTIGATE':'PRESS E TO INVESTIGATE'} <small>▶</small></button>`;
    sig.classList.add('on')}
   else sig.classList.remove('on')}
  raf=requestAnimationFrame(tick)};
 raf=requestAnimationFrame(tick);
};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(location.hash==='#hub'&&!e.target.matches('input,textarea')&&!$('#dlg .dialog')){if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){keys[k]=true;e.preventDefault()}if(k==='e'&&near)go(near)}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});

/* Achievement Wardrobe (header, hub, report) */
/* draw a reveal card at exactly the pixels it is shown at, so the text stays sharp (no downscaling blur) */
const sheetK=id=>{const b=$(id),z=b&&parseFloat(b.style.zoom)||1;return Math.min(4,Math.max(1,z*(devicePixelRatio||1)))};
const dlgFit=(id,W,H,S=1)=>{const b=$(id);if(!b)return;const f=()=>{if(!document.body.contains(b)){removeEventListener('resize',f);return}b.style.zoom=Math.min(innerWidth/1920*S,(innerWidth-28)/W,(innerHeight-28)/H)};f();addEventListener('resize',f)};
function wardrobe(){
 const b=S.base>1?0:S.base,n=S.ach.length,WC={nexus:'#95e9ff',ark:'#ffd879',tact:'#ff8dbf'},AB={nexus:'#5fb3d8',ark:'#d1a54d',tact:'#c4689f'};
 const items=[[null,'RESEARCHER']].concat(ORDER.map(k=>[k,P[k].id]));
 $('#dlg').innerHTML=`<div class="dialog wdlg" role="dialog" aria-modal="true" aria-labelledby="wdt"><div class="wbox" id="wbox">
 <h3 id="wdt">Achievement Wardrobe</h3><button class="wclose" id="wc">CLOSE</button><i class="wline" aria-hidden="true"></i>
 <div class="wport ${S.equip?"e-"+S.equip:""}" id="wp"><img class="b${b}" src="a/reg/wdl-${b}-${S.equip||'base'}.webp" alt="Your researcher"></div>
 <p class="wh" style="top:116px">Achievements</p><span class="wcnt">${n}/3</span>
 <div class="wachs">${ORDER.map(k=>{const ok=S.ach.includes(k);return `<div class="wach ${ok?'got':''}" style="--c:${AB[k]};--i:${HPL[k].id}" title="${ok?P[k].achv:'Complete '+P[k].id+' to unlock'}"><span class="wpi"><img src="a/hub/wplanet-${k}.webp" alt="">${ok?'':LOCK}</span><b>${P[k].achv}</b><small>${P[k].id}</small></div>`}).join('')}</div>
 <p class="wh" style="top:381px">Clothing</p>
 <div class="wcl">${items.map(([k,l])=>{const ok=!k||S.ach.includes(k);return `<button data-o="${k||''}" class="${S.equip===k?'sel':''} ${ok?'':'lk'}" style="--sb:${k?WC[k]:'#a593c3'}" ${ok?'':'disabled'} aria-label="${k?P[k].item:'Mission Jumpsuit'}${ok?'':' (locked)'}"><img class="b${b}" src="a/reg/wd-${b}-${k||'base'}.webp" alt="">${ok?'':LOCK}<span>${l}</span></button>`}).join('')}</div>
 </div></div>`;
 dlgFit('#wbox',932,708);
 $$('#dlg [data-o]').forEach(x=>x.onclick=()=>{S.equip=x.dataset.o||null;save();$('#wp img').src=`a/reg/wdl-${b}-${S.equip||'base'}.webp`;$('#wp').className='wport'+(S.equip?' e-'+S.equip:'');$$('#dlg [data-o]').forEach(y=>y.classList.toggle('sel',y===x));sfx('select')});
 $('#wc').focus();
 $('#wc').onclick=()=>{closeDlg();render()};
}

/* planet pages */
const backRow=k=>`<div class="backrow"><div class="ptitle"><img src="${P[k].img}" alt=""><div><b>${P[k].id}</b><small>${P[k].name.toUpperCase()}</small></div></div><button class="btn ghost sm" onclick="location.hash='hub'">◀ Orbit Hub</button></div>`;
function info(k){if(!S.id){go('register');return ''}const p=P[k];setAcc(p.acc,PCOL[k][1]);
 return `<div class="fade">${backRow(k)}
 <div class="pgrid"><div><div class="kv" id="kv"><img src="${p.img}" alt="${p.name} key visual">
 ${p.els.map((e,i)=>`<button class="hs" data-i="${i}" style="left:${e[3][0]}%;top:${e[3][1]}%" aria-label="${e[0]}">${elImg(e[1])}</button>`).join('')}<div id="bub"></div></div>
 <p class="note" style="text-align:center">${touch?'Tap':'Click'} the glowing elements to investigate.</p></div>
 <div class="frame corners">${tb('planet_file · '+p.id,'● SCANNING')}<span class="chip">Planet ID: ${p.id}</span><h1 style="font-size:clamp(30px,4.6vw,48px);margin-top:10px">${p.name}</h1>
 <dl><dt>Learning Theme</dt><dd>${p.theme}</dd><dt>World Law</dt><dd>${p.law}</dd><dt>Description</dt><dd>${p.desc}</dd></dl>
 <p class="lbl" style="margin:16px 0 6px">Elements investigated: <span id="fc">0</span> / 5</p><div id="fseg">${seg(0,5)}</div>
 <div style="text-align:right;margin-top:16px"><button class="btn" onclick="location.hash='${k}-play'">Start Activity ▶</button></div></div></div></div>`}
function infoOn(k){const seen=new Set();
 $$('.hs').forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.i,el=P[k].els[i],[x,y]=el[3];seen.add(i);$('#fc').textContent=seen.size;$('#fseg').innerHTML=seg(seen.size,5);b.classList.add('seen');
  $$('.hs').forEach(h=>h.classList.toggle('sel',h===b));
  const right=x<50,below=y<50,cls=(below?'t':'b')+(right?'l':'r');
  const st=`${right?`left:${Math.max(2,x-6)}%`:`right:${Math.max(2,100-x-6)}%`};${below?`top:calc(${y}% + 32px)`:`bottom:calc(${100-y}% + 32px)`}`;
  $('#bub').innerHTML=`<div class="bub ${cls}" style="${st}"><b>${el[0]}</b>${el[2]}</div>`});
 $('#kv').onclick=()=>{$('#bub').innerHTML='';$$('.hs').forEach(h=>h.classList.remove('sel'))};
}
ORDER.forEach(k=>{R[k]=()=>info(k);R[k].on=()=>infoOn(k)});
const NXH=[["tower",433,84,94,208,"55.3% 0.0%,84.0% 0.0%,86.2% 11.5%,80.9% 17.3%,83.0% 31.7%,72.3% 38.5%,100.0% 95.2%,76.6% 100.0%,7.4% 99.0%,0.0% 93.3%,47.9% 39.4%,26.6% 32.7%,23.4% 17.3%,39.4% 10.6%,54.3% 7.7%","b"],["tower",518,118,184,238,"58.2% 0.0%,72.8% 0.0%,97.3% 13.4%,100.0% 26.9%,83.7% 32.8%,83.7% 61.8%,72.8% 71.4%,51.1% 72.7%,53.8% 80.7%,53.8% 93.3%,45.7% 100.0%,10.9% 100.0%,1.1% 93.3%,3.8% 84.0%,16.3% 78.2%,0.0% 62.2%,5.4% 55.5%,15.8% 58.8%,10.9% 47.1%,8.2% 34.5%,17.4% 27.7%,36.4% 27.3%,52.7% 25.2%,57.6% 23.5%","b"],["frag",56,255,197,232,"1.0% 3.0%,10.7% 0.0%,95.4% 21.6%,100.0% 28.9%,100.0% 94.4%,92.4% 100.0%,7.1% 81.9%,0.0% 75.9%","b"],["screens",257,329,240,208,"0.0% 13.5%,0.0% 78.4%,12.9% 83.2%,13.3% 88.5%,15.0% 92.8%,21.7% 98.1%,28.3% 100.0%,36.2% 100.0%,45.4% 96.2%,49.2% 97.6%,83.3% 84.1%,83.3% 77.4%,100.0% 60.6%,100.0% 23.1%,63.3% 8.2%,54.6% 8.2%,35.0% 0.0%","t"],["games",562,433,162,240,"0.0% 19.6%,8.6% 15.4%,95.1% 0.0%,100.0% 3.3%,99.4% 81.2%,16.0% 100.0%,0.0% 96.2%","bl"],["games",364,532,182,114,"98.4% 18.4%,95.6% 11.4%,89.6% 3.5%,83.5% 0.0%,76.4% 0.0%,17.6% 31.6%,11.0% 37.7%,2.7% 50.9%,0.0% 62.3%,1.1% 79.8%,3.8% 87.7%,9.3% 95.6%,16.5% 100.0%,23.6% 100.0%,29.7% 96.5%,37.4% 87.7%,44.0% 73.7%,63.2% 63.2%,69.2% 68.4%,75.3% 70.2%,83.5% 67.5%,91.8% 58.8%,98.9% 43.9%,100.0% 27.2%","bl"]];
const NXB={"tower":[434,81,703,361],"screens":[252,325,503,543],"games":[553,423,732,684],"pad":[360,528,551,651],"frag":[54,254,258,488]};
const NXOC=[434, 426, 575, 589];

/* NEXUS-01 planet page: Figma frame (1920×945 stage). Elements glow on the planet itself; hover shows a note 30px away */
const NXE={tower:['Signal Tower','Older cultural forms can leave behind signals that are later rediscovered.'],screens:['Screens','Older technologies can remain culturally meaningful even after newer alternatives appear.'],games:['Games','Retro games show how past media can still be experienced, replayed, and reinterpreted today.'],frag:['Pixelated Fragments','Fragmentation represents cultural material being broken apart and reconstructed into new forms.']};
const NXO=['tower','screens','games','frag'];
const NXP={x:19,y:9,s:874};/* planet box on the stage; art is 900 units */
R.nexus=()=>{if(!S.id){go('register');return ''}const p=P.nexus;setAcc(p.acc,PCOL.nexus[1]);
 const u=v=>(v/9).toFixed(3)+'%';
 return `<div class="cstage fade" id="cstage"><div class="console nxp" id="console">
 <div class="stars nstars" aria-hidden="true">${[[427,65,21],[55,215,20],[763,819,14],[1415,873,15]].map(a=>`<i class="sp" style="--x:${a[0]-a[2]/2};--y:${a[1]-a[2]*37/64};width:${a[2]}px"></i>`).join('')}${[[1498,33],[1025,59],[1356,70],[1847,72],[774,93],[857,175],[208,202],[903,292],[1893,331],[76,571],[852,615],[893,754],[29,799],[1875,799],[285,860],[923,886],[69,894],[1125,910],[1789,935]].map(a=>`<i class="dt" style="--x:${a[0]-2.5};--y:${a[1]-2.5};width:5px"></i>`).join('')}</div>
 <h1 class="nh1 ngr">${p.id}</h1><p class="nsub">${p.name}</p>
 <div class="npl" id="npl" style="left:${NXP.x}px;top:${NXP.y}px;width:${NXP.s}px;height:${NXP.s}px"><div class="nfl">
  <img class="nbase" src="a/nx/planet.webp" alt="${p.name} key visual" draggable="false">
  ${Object.keys(NXB).map(l=>{const b=NXB[l],g=l==="pad"?"games":l;return `<img class="nel" data-g="${g}" data-l="${l}" src="a/nx/el-${l}.webp" alt="" draggable="false" style="left:${u(b[0])};top:${u(b[1])};width:${u(b[2]-b[0])}">`+(l==="games"?`<img class="nocc" src="a/nx/occ-screens.webp" alt="" draggable="false" style="left:${u(NXOC[0])};top:${u(NXOC[1])};width:${u(NXOC[2]-NXOC[0])}">`:"")}).join('')}
  ${NXH.map((h,i)=>`<button class="nhit" data-h="${i}" aria-label="${NXE[h[0]][0]}" style="left:${u(h[1])};top:${u(h[2])};width:${u(h[3])};height:${u(h[4])};clip-path:polygon(${h[5]})"></button>`).join('')}
 </div></div>
 <div class="ntip" id="ntip" role="status" aria-live="polite"></div>
 <p class="nhint">${touch?'Tap':'Hover over'} the glowing elements to investigate.</p>
 <button class="npill" onclick="location.hash='hub'"><small>◀</small> Orbit Hub</button>
 <section class="ncard" aria-label="Planet file">
  <span class="nl" style="top:34px">Planet ID</span><span class="nl r" style="top:34px">World name</span>
  <b class="nv1 ngr" style="top:78px">${p.id}</b><b class="nv1 r" style="top:78px">${p.name}</b><i class="nhr" style="top:140px"></i>
  <span class="nl" style="top:166px">Learning theme</span><b class="nv" style="top:205px">${p.theme}</b><i class="nhr" style="top:259px"></i>
  <span class="nl" style="top:285px">World law</span><p class="nv" style="top:321px">${p.law}</p><i class="nhr" style="top:418px"></i>
  <span class="nl" style="top:444px">Description</span><p class="nv" style="top:479px">${p.desc}</p><i class="nhr" style="top:576px"></i>
  <b class="nv" style="top:601px">Elements investigated</b><b class="nv r ngr" style="top:601px"><span id="fc">0</span> / 4</b>
  <div class="nseg" id="fseg">${NXO.map(()=>'<i></i>').join('')}</div>
 </section>
 <button class="nstart" disabled title="Investigate all the glowing elements to unlock" onclick="location.hash='nexus-play'">Start Activity <small>▶</small></button>
 </div></div>`};
R.nexus.on=()=>{fitConsole();const seen=new Set(),tip=$('#ntip'),pl=$('#npl');let cur=null,ht=0;
 /* every glow and the planet's dim share one 3.6s clock, so they always pulse together */
 const sync=e=>requestAnimationFrame(()=>e.getAnimations().forEach(a=>{a.startTime=0}));/* every glow and dim shares one clock, so all pulse together */$$('.nxp .nbase,.nxp .nel,.nxp .nocc').forEach(sync);
 const k=NXP.s/900;
 const show=i=>{const h=NXH[i],g=h[0];clearTimeout(ht);
  $$('.nxp .nel').forEach(e=>{const was=e.classList.contains('on'),on=e.dataset.g===g;e.classList.toggle('on',on);if(was&&!on)sync(e)});
  if(!seen.has(g)){seen.add(g);$('#fc').textContent=seen.size;$$('#fseg i').forEach((e,j)=>e.classList.toggle('on',j<seen.size));sfx('select');if(seen.size>=NXO.length){const b=$('.nxp .nstart');if(b.disabled){b.disabled=false;b.title='';b.classList.add('unlock')}}}
  /* anchor: the hovered screen on its own; games uses gameboy+controller together so its box never moves */
  const gb=NXH.filter(q=>q[0]==='games'),b=g==='screens'?[h[1],h[2],h[1]+h[3],h[2]+h[4]]:g==='games'?[Math.min(...gb.map(q=>q[1])),Math.min(...gb.map(q=>q[2])),Math.max(...gb.map(q=>q[1]+q[3])),Math.max(...gb.map(q=>q[2]+q[4]))]:NXB[g],L=NXP.x+b[0]*k,T=NXP.y+b[1]*k,Rr=NXP.x+b[2]*k,B=NXP.y+b[3]*k,M=30;
  tip.innerHTML=`<b>${NXE[g][0]}</b><span>${NXE[g][1]}</span>`;tip.className='ntip on';
  const w=tip.offsetWidth,ht2=tip.offsetHeight,pos=h[6];let x,y;
  if(pos==='r'){x=Rr+M;y=T+(B-T)/2-ht2/2}else if(pos==='t'){x=L;y=T-M-ht2}else if(pos==='bl'){x=Rr-w;y=B+M}else{x=L;y=B+M}
  /* keep every tooltip left of the info card (card starts at x 970) */
  tip.style.left=Math.max(20,Math.min(940-w,x))+'px';tip.style.top=Math.max(20,Math.min(925-ht2,y))+'px';cur=g};
 const hide=()=>{ht=setTimeout(()=>{tip.className='ntip';$$('.nxp .nel').forEach(e=>{if(e.classList.contains('on')){e.classList.remove('on');sync(e)}});cur=null},60)};
 $$('.nhit').forEach(b=>{const i=+b.dataset.h;b.onpointerenter=()=>show(i);b.onpointerleave=e=>{if(e.pointerType==='mouse')hide()};b.onfocus=()=>show(i);b.onblur=hide;b.onclick=e=>{e.stopPropagation();show(i)}});
 pl.onclick=()=>hide();
};

/* ARK-02 planet page: same layout as NEXUS-01, warm colours. Elements glow on the planet; hover shows a note 30px away */
const AKH=[["vinyl", 97, 118, 429, 412, "96.7% 10.2%,92.1% 9.0%,90.4% 8.0%,59.0% 0.0%,55.9% 0.5%,50.1% 3.4%,50.1% 8.7%,48.7% 10.0%,35.4% 6.8%,27.7% 6.1%,19.6% 6.6%,13.8% 9.0%,12.6% 10.7%,13.1% 14.1%,15.2% 16.7%,20.3% 20.4%,26.3% 23.3%,34.5% 26.0%,42.2% 27.7%,51.0% 28.4%,43.1% 33.5%,35.9% 40.0%,33.3% 43.4%,31.7% 46.8%,31.2% 49.3%,12.6% 55.8%,11.9% 59.0%,12.4% 59.0%,12.4% 62.6%,11.0% 63.3%,11.2% 62.9%,10.3% 63.1%,4.4% 60.9%,0.0% 62.4%,0.0% 87.9%,34.5% 100.0%,38.7% 98.3%,38.9% 72.8%,39.2% 74.8%,55.0% 80.3%,56.2% 80.3%,61.5% 78.2%,61.5% 74.5%,62.0% 74.0%,72.7% 70.4%,73.2% 68.9%,73.0% 66.5%,95.1% 58.7%,94.9% 57.0%,89.7% 55.3%,88.6% 54.4%,90.2% 54.4%,95.6% 56.3%,96.0% 55.8%,96.0% 48.1%,100.0% 46.6%", "b", 1], ["photos", 581, 222, 267, 404, "27.7% 0.0%,26.2% 3.2%,23.6% 5.4%,21.3% 5.7%,11.2% 4.2%,0.0% 30.4%,29.6% 35.9%,36.0% 21.3%,37.5% 20.5%,39.0% 22.3%,39.3% 39.4%,57.7% 39.6%,58.1% 40.1%,61.8% 39.6%,62.2% 40.8%,61.0% 43.3%,61.8% 45.0%,71.2% 45.8%,71.2% 49.5%,70.0% 50.5%,70.8% 51.5%,68.9% 52.7%,71.2% 54.0%,80.9% 55.2%,82.4% 55.9%,73.0% 58.9%,71.5% 58.7%,71.9% 57.9%,69.3% 57.4%,70.8% 58.4%,70.4% 58.9%,69.7% 58.7%,69.7% 59.7%,71.5% 59.7%,77.9% 64.6%,77.2% 66.3%,70.8% 69.3%,67.0% 69.6%,62.9% 73.5%,44.2% 80.4%,41.2% 82.2%,45.3% 83.2%,45.3% 93.3%,47.2% 94.6%,49.4% 94.8%,50.2% 98.0%,51.7% 94.8%,54.7% 92.3%,57.7% 93.8%,60.3% 92.1%,62.9% 92.6%,64.8% 91.8%,64.4% 94.3%,65.5% 94.8%,65.2% 96.5%,67.8% 97.5%,66.7% 100.0%,78.3% 95.5%,86.9% 91.1%,94.4% 85.6%,100.0% 79.7%,100.0% 47.3%,96.6% 43.1%,89.9% 38.1%,83.5% 35.1%,73.8% 32.4%,71.2% 30.9%,70.0% 29.2%,69.7% 12.1%,63.7% 11.6%,59.6% 10.4%,57.7% 8.9%,56.2% 8.7%,56.9% 7.7%,55.8% 5.4%,52.8% 5.4%,51.7% 7.9%,52.4% 8.4%,50.9% 8.7%,48.7% 10.4%,43.8% 10.4%,38.6% 8.4%,33.0% 7.9%,30.0% 6.4%,29.2% 5.0%,30.7% 0.7%", "l", 1], ["photos", 134, 629, 390, 232, "7.7% 0.0%,8.5% 6.9%,6.9% 16.4%,2.3% 24.1%,0.0% 25.4%,2.1% 34.5%,4.4% 39.2%,7.2% 42.7%,30.8% 57.8%,33.3% 60.8%,40.0% 73.3%,44.9% 80.6%,52.8% 89.2%,59.2% 94.0%,65.9% 97.4%,76.9% 100.0%,86.4% 99.6%,96.9% 95.7%,94.6% 91.8%,93.1% 84.1%,93.6% 72.0%,95.9% 66.4%,96.7% 66.4%,100.0% 61.6%,93.1% 61.6%,94.6% 61.6%,94.6% 62.5%,85.4% 62.1%,80.3% 59.9%,78.5% 60.3%,69.2% 55.2%,61.3% 48.3%,45.1% 26.7%,39.0% 19.8%,28.2% 12.9%,15.1% 7.3%,11.0% 4.3%", "l", 0], ["camera", 473, 544, 235, 209, "97.0% 6.7%,79.6% 0.0%,71.5% 3.3%,64.7% 4.3%,62.6% 6.7%,60.0% 7.7%,41.3% 1.4%,27.7% 6.7%,23.4% 21.5%,17.4% 23.9%,13.2% 23.9%,10.6% 24.9%,8.9% 27.3%,0.4% 30.1%,0.0% 51.2%,0.0% 45.9%,0.9% 45.0%,0.0% 44.5%,0.0% 41.6%,6.0% 39.7%,6.8% 42.1%,2.6% 70.8%,1.3% 73.2%,0.0% 72.7%,0.0% 75.1%,1.7% 75.6%,1.3% 77.5%,9.4% 95.2%,8.9% 96.7%,17.9% 100.0%,56.2% 85.2%,75.7% 92.3%,84.3% 91.4%,92.3% 86.1%,97.4% 78.5%,100.0% 69.4%,100.0% 59.8%,97.0% 50.7%", "bl", 1], ["locket", 575, 404, 176, 155, "88.6% 21.3%,79.0% 12.3%,67.6% 8.4%,67.6% 2.6%,64.8% 0.0%,60.2% 1.9%,60.2% 9.0%,54.0% 11.6%,46.0% 19.4%,40.3% 30.3%,38.1% 38.7%,34.1% 38.1%,29.5% 27.7%,22.7% 20.0%,19.9% 18.7%,10.8% 20.0%,4.0% 31.0%,0.0% 48.4%,1.1% 74.8%,8.0% 94.2%,9.7% 96.1%,19.9% 100.0%,25.6% 98.7%,30.1% 94.8%,36.4% 94.2%,39.2% 80.0%,42.6% 78.7%,50.6% 91.0%,65.3% 96.8%,71.0% 91.0%,97.7% 74.2%,100.0% 67.1%,99.4% 47.7%,96.0% 34.8%", "l", 1]];
const AKL=[["photos", "photos", [124, 214, 859, 871]], ["vinyl-base", "vinyl", [142, 116, 529, 452]], ["vinyl-cas", "vinyl", [95, 367, 267, 533]], ["vinyl-mid", "vinyl", [231, 204, 436, 337]], ["vinyl-top", "vinyl", [149, 141, 376, 238]], ["locket", "locket", [573, 402, 754, 562]], ["photos-front", "photos", [689, 413, 851, 629]], ["camera", "camera", [471, 542, 711, 756]]];const AKC=[97, 118, 857, 869];const AKF=[353, 573, 518, 770];/* [layer, element, bbox] drawn back to front; each piece glows on its own */
const AKE={camera:['Film Camera','Physical moments can be captured and preserved through an analog process.'],photos:['Photographs & Film Strips','Physical images can preserve moments and become connected to people, places and experiences.'],vinyl:['Vinyl & Cassette','Physical media can hold meaning beyond their basic function through sound, memory and personal attachment.'],locket:['Locket','Personal objects can hold emotional meaning through the memories and relationships attached to them.']};
const AKO=['photos','vinyl','locket','camera'];/* draw order: film strip at the back, camera in front */
const AKP={x:60,y:62,s:800};/* a little smaller than NEXUS so it clears the title */
R.ark=()=>{if(!S.id){go('register');return ''}const p=P.ark;setAcc(p.acc,PCOL.ark[1]);
 const u=v=>(v/9).toFixed(3)+'%';
 return `<div class="cstage fade" id="cstage"><div class="console nxp akp" id="console">
 <div class="stars nstars" aria-hidden="true">${[[427,65,21],[55,215,20],[763,819,14],[1415,873,15]].map(a=>`<i class="sp" style="--x:${a[0]-a[2]/2};--y:${a[1]-a[2]*37/64};width:${a[2]}px"></i>`).join('')}${[[1498,33],[1025,59],[1356,70],[1847,72],[774,93],[857,175],[208,202],[903,292],[1893,331],[76,571],[852,615],[893,754],[29,799],[1875,799],[285,860],[923,886],[69,894],[1125,910],[1789,935]].map(a=>`<i class="dt" style="--x:${a[0]-2.5};--y:${a[1]-2.5};width:5px"></i>`).join('')}</div>
 <h1 class="nh1 ngr">${p.id}</h1><p class="nsub">${p.name}</p>
 <div class="npl" id="npl" style="left:${AKP.x}px;top:${AKP.y}px;width:${AKP.s}px;height:${AKP.s}px"><div class="nfl">
  <img class="nbase" src="a/ak/planet.webp" alt="${p.name} key visual" draggable="false">
  ${AKL.map(([l,g,b])=>`<img class="nel" data-g="${g}" data-l="${l}" src="a/ak/el-${l}.webp" alt="" draggable="false" style="left:${u(b[0])};top:${u(b[1])};width:${u(b[2]-b[0])}">`).join('')}
  <img class="nfront" src="a/ak/el-front.webp" alt="" draggable="false" style="left:${u(AKF[0])};top:${u(AKF[1])};width:${u(AKF[2]-AKF[0])}"><!-- photo frame in front of the camera stays clean over the camera's glow -->
  <img class="nfix" src="a/ak/fixgap.webp" alt="" draggable="false" style="left:${u(763.0)};top:${u(473.0)};width:${u(33.0)}"><img class="nfix nfixg" src="a/ak/fixleaf.webp" alt="" draggable="false" style="left:${u(705.0)};top:${u(592.0)};width:${u(73.0)}"><img class="nfix nfixl" src="a/ak/fixleaf.webp" alt="" draggable="false" style="left:${u(705.0)};top:${u(592.0)};width:${u(73.0)}"><img class="nfix nfixl" src="a/ak/fixleaf1.webp" alt="" draggable="false" style="left:${u(722.0)};top:${u(400.0)};width:${u(83.0)}"><!-- the navy gap by the locket and the leaf by the camera stay as drawn while the glows pulse -->
  ${AKH.map((h,i)=>`<button class="nhit" data-h="${i}" aria-label="${AKE[h[0]][0]}" style="left:${u(h[1])};top:${u(h[2])};width:${u(h[3])};height:${u(h[4])};clip-path:polygon(${h[5]})"></button>`).join('')}
 </div></div>
 <div class="ntip" id="ntip" role="status" aria-live="polite"></div>
 <p class="nhint">${touch?'Tap':'Hover over'} the glowing elements to investigate.</p>
 <button class="npill" onclick="location.hash='hub'"><small>◀</small> Orbit Hub</button>
 <section class="ncard" aria-label="Planet file">
  <span class="nl" style="top:34px">Planet ID</span><span class="nl r" style="top:34px">World name</span>
  <b class="nv1 ngr" style="top:78px">${p.id}</b><b class="nv1 r" style="top:78px">${p.name}</b><i class="nhr" style="top:140px"></i>
  <span class="nl" style="top:166px">Learning theme</span><b class="nv" style="top:205px">${p.theme}</b><i class="nhr" style="top:259px"></i>
  <span class="nl" style="top:285px">World law</span><p class="nv" style="top:321px">${p.law}</p><i class="nhr" style="top:418px"></i>
  <span class="nl" style="top:444px">Description</span><p class="nv" style="top:479px">${p.desc}</p><i class="nhr" style="top:576px"></i>
  <b class="nv" style="top:601px">Elements investigated</b><b class="nv r ngr" style="top:601px"><span id="fc">0</span> / 4</b>
  <div class="nseg" id="fseg">${AKO.map(()=>'<i></i>').join('')}</div>
 </section>
 <button class="nstart" disabled title="Investigate all the glowing elements to unlock" onclick="location.hash='ark-play'">Start Activity <small>▶</small></button>
 </div></div>`};
R.ark.on=()=>{fitConsole();const seen=new Set(),tip=$('#ntip'),pl=$('#npl');let ht=0;
 const sync=e=>requestAnimationFrame(()=>e.getAnimations().forEach(a=>{a.startTime=0}));/* every glow and dim shares one clock, so all pulse together */$$('.nxp .nbase,.nxp .nel,.nxp .nfront,.nxp .nfix').forEach(sync);
 const k=AKP.s/900;
 /* each element's note has one fixed spot, whichever part of it is hovered */
 const anc=g=>{const a=AKH.filter(q=>q[0]===g&&q[7]);return [Math.min(...a.map(q=>q[1])),Math.min(...a.map(q=>q[2])),Math.max(...a.map(q=>q[1]+q[3])),Math.max(...a.map(q=>q[2]+q[4]))]};
 const show=i=>{const h=AKH[i],g=h[0];clearTimeout(ht);
  $$('.nxp .nel').forEach(e=>{const was=e.classList.contains('on'),on=e.dataset.g===g;e.classList.toggle('on',on);if(was&&!on)sync(e)});
  if(!seen.has(g)){seen.add(g);$('#fc').textContent=seen.size;$$('#fseg i').forEach((e,j)=>e.classList.toggle('on',j<seen.size));sfx('select');if(seen.size>=AKO.length){const b=$('.nxp .nstart');if(b.disabled){b.disabled=false;b.title='';b.classList.add('unlock')}}}
  const b=anc(g),L=AKP.x+b[0]*k,T=AKP.y+b[1]*k,Rr=AKP.x+b[2]*k,B=AKP.y+b[3]*k,M=30;
  tip.innerHTML=`<b>${AKE[g][0]}</b><span>${AKE[g][1]}</span>`;tip.className='ntip on';
  const w=tip.offsetWidth,ht2=tip.offsetHeight,pos=h[6];let x,y;
  if(pos==='l'){x=L-M-w;y=T+(B-T)/2-ht2/2}else if(pos==='tl'){x=Rr-w;y=T-M-ht2}else if(pos==='bl'){x=Rr-w;y=B+M}else{x=L;y=B+M}
  tip.style.left=Math.max(20,Math.min(940-w,x))+'px';tip.style.top=Math.max(20,Math.min(925-ht2,y))+'px'};
 const hide=()=>{ht=setTimeout(()=>{tip.className='ntip';$$('.nxp .nel').forEach(e=>{if(e.classList.contains('on')){e.classList.remove('on');sync(e)}})},60)};
 $$('.nhit').forEach(b=>{const i=+b.dataset.h;b.onpointerenter=()=>show(i);b.onpointerleave=e=>{if(e.pointerType==='mouse')hide()};b.onfocus=()=>show(i);b.onblur=hide;b.onclick=e=>{e.stopPropagation();show(i)}});
 pl.onclick=()=>hide();
};
/* end ARK-02 planet page */

/* TACT-03 planet page: same layout as NEXUS-01, pink colours. Elements glow on the planet; hover shows a note 30px away */
const TCH=[["stickers", 421, 180, 387, 426, "4.7% 3.8%,4.7% 14.6%,1.6% 14.8%,0.0% 16.0%,0.8% 18.8%,4.7% 20.0%,4.7% 27.9%,1.6% 28.2%,0.0% 29.3%,0.8% 32.2%,4.7% 33.3%,4.7% 41.1%,1.6% 41.5%,0.0% 43.0%,0.8% 45.5%,4.7% 46.5%,4.7% 54.7%,1.8% 54.9%,0.0% 56.1%,0.8% 58.9%,4.7% 60.1%,4.7% 68.1%,0.8% 68.8%,0.3% 71.8%,4.7% 73.5%,4.7% 78.2%,9.3% 79.6%,12.1% 82.4%,42.6% 91.5%,42.6% 90.6%,44.7% 89.7%,44.7% 86.4%,42.1% 81.5%,41.9% 77.9%,45.0% 75.4%,49.4% 74.9%,53.2% 78.4%,53.2% 80.8%,50.1% 87.3%,50.9% 90.8%,59.4% 93.2%,62.0% 97.9%,70.3% 100.0%,69.8% 91.8%,70.8% 91.3%,70.8% 85.4%,66.7% 84.3%,65.6% 81.9%,71.8% 79.6%,86.8% 79.1%,86.8% 69.0%,90.7% 67.8%,93.3% 71.1%,95.1% 71.1%,95.3% 66.7%,100.0% 64.8%,100.0% 63.6%,95.3% 62.0%,95.1% 57.5%,93.8% 57.5%,91.0% 60.8%,86.8% 59.4%,86.8% 41.1%,89.7% 41.3%,89.9% 36.6%,86.8% 35.2%,86.6% 21.1%,18.3% 0.0%,12.1% 0.7%", "bl", 1], ["craft", 602, 512, 229, 236, "80.8% 3.4%,68.1% 0.4%,50.2% 0.0%,36.2% 1.7%,30.1% 4.7%,30.1% 10.6%,38.4% 14.0%,36.2% 33.5%,38.4% 40.3%,38.4% 48.7%,31.0% 51.3%,29.7% 56.8%,33.6% 59.7%,41.0% 61.4%,62.4% 62.3%,75.5% 60.6%,82.1% 57.6%,85.2% 60.6%,90.0% 60.6%,95.2% 56.4%,95.2% 62.3%,90.8% 69.9%,82.5% 75.4%,68.6% 72.5%,56.8% 73.3%,48.9% 79.2%,42.4% 91.1%,38.0% 95.3%,32.8% 94.1%,22.7% 85.6%,16.2% 82.6%,5.7% 83.9%,0.0% 88.6%,0.4% 92.4%,3.5% 92.4%,10.0% 87.3%,13.5% 86.9%,18.8% 89.0%,29.3% 97.9%,38.9% 100.0%,45.4% 95.8%,52.4% 83.1%,59.4% 77.5%,65.5% 76.7%,82.5% 80.1%,90.0% 77.5%,95.2% 72.9%,100.0% 63.1%,99.1% 52.5%,96.1% 50.0%,93.9% 44.5%,88.2% 39.8%,73.8% 37.3%,76.0% 13.6%,82.5% 9.7%,82.5% 5.1%", "at", 1], ["hand", 182, 283, 163, 279, "7.4% 0.0%,1.8% 14.0%,9.2% 21.1%,16.0% 45.2%,5.5% 48.0%,0.0% 52.0%,6.7% 92.5%,11.7% 96.4%,17.2% 98.2%,35.6% 100.0%,29.4% 92.8%,29.4% 87.1%,32.5% 83.2%,41.1% 79.9%,48.5% 79.9%,57.7% 82.8%,63.2% 86.7%,67.5% 93.5%,74.8% 52.0%,70.6% 48.0%,81.0% 40.1%,87.1% 39.1%,92.6% 35.8%,100.0% 21.9%,95.7% 24.4%,80.4% 27.6%,74.2% 32.3%,73.6% 36.2%,57.7% 45.2%,56.4% 44.1%,68.1% 30.5%,76.1% 28.0%,80.4% 24.4%,81.6% 14.7%,84.7% 11.5%,69.9% 16.1%,61.3% 21.1%,60.1% 27.2%,44.2% 43.7%,49.1% 14.0%,46.6% 12.2%,37.4% 12.2%,33.1% 24.7%,30.7% 43.4%,27.0% 44.1%,18.4% 19.7%,21.5% 16.5%,20.9% 12.2%,16.0% 6.1%", "b", 1], ["craft", 313, 491, 155, 141, "98.1% 21.3%,69.0% 3.5%,57.4% 0.0%,36.1% 0.0%,19.4% 6.4%,12.9% 14.9%,13.5% 44.7%,5.2% 49.6%,0.0% 58.2%,1.9% 87.9%,13.5% 96.5%,31.0% 100.0%,47.7% 98.6%,60.0% 93.6%,67.1% 85.8%,68.4% 68.1%,88.4% 64.5%,98.7% 56.0%,100.0% 25.5%", "at", 1], ["stamps", 542, 496, 130, 161, "44.6% 0.0%,36.2% 2.5%,28.5% 13.0%,36.2% 37.3%,13.1% 45.3%,0.0% 60.9%,13.8% 66.5%,15.4% 74.5%,33.1% 81.4%,35.4% 83.9%,34.6% 95.7%,56.9% 100.0%,95.4% 89.4%,100.0% 85.1%,100.0% 78.9%,92.3% 68.3%,85.4% 50.9%,65.4% 42.9%,59.2% 37.3%,66.9% 17.4%,65.4% 8.1%,56.2% 1.2%", "at", 1], ["stamps", 350, 384, 79, 108, "84.8% 0.0%,78.5% 0.9%,75.9% 6.5%,62.0% 4.6%,54.4% 11.1%,41.8% 9.3%,34.2% 15.7%,22.8% 13.9%,13.9% 20.4%,0.0% 19.4%,5.1% 26.9%,0.0% 34.3%,5.1% 41.7%,0.0% 49.1%,5.1% 56.5%,0.0% 63.0%,5.1% 70.4%,1.3% 77.8%,5.1% 89.8%,0.0% 92.6%,0.0% 99.1%,7.6% 98.1%,10.1% 92.6%,26.6% 93.5%,31.6% 87.0%,45.6% 89.8%,49.4% 100.0%,91.1% 92.6%,89.9% 87.0%,100.0% 77.8%,97.5% 51.9%,86.1% 50.9%,79.7% 42.6%,84.8% 35.2%,79.7% 23.1%,84.8% 21.3%,79.7% 13.9%", "at", 0], ["stamps", 270, 706, 68, 109, "0.0% 0.0%,0.0% 6.4%,7.4% 10.1%,0.0% 16.5%,0.0% 21.1%,7.4% 23.9%,0.0% 31.2%,0.0% 35.8%,7.4% 38.5%,0.0% 45.0%,7.4% 53.2%,0.0% 59.6%,0.0% 64.2%,7.4% 67.0%,0.0% 79.8%,13.2% 78.0%,25.0% 85.3%,38.2% 82.6%,48.5% 89.9%,61.8% 87.2%,67.6% 93.6%,76.5% 95.4%,86.8% 91.7%,98.5% 100.0%,100.0% 91.7%,92.6% 86.2%,100.0% 78.0%,92.6% 71.6%,100.0% 63.3%,92.6% 56.9%,100.0% 48.6%,92.6% 42.2%,100.0% 33.9%,92.6% 28.4%,100.0% 20.2%,83.8% 20.2%,73.5% 13.8%,58.8% 15.6%,50.0% 9.2%,35.3% 11.0%,23.5% 3.7%,14.7% 7.3%", "at", 0], ["stickers", 350, 257, 59, 61, "32.2% 0.0%,32.2% 36.1%,0.0% 50.8%,0.0% 55.7%,35.6% 65.6%,42.4% 100.0%,62.7% 70.5%,100.0% 72.1%,76.3% 45.9%,93.2% 14.8%,57.6% 26.2%", "bl", 1], ["stickers", 753, 426, 52, 55, "1.9% 16.4%,21.2% 49.1%,0.0% 78.2%,36.5% 70.9%,61.5% 100.0%,65.4% 65.5%,98.1% 54.5%,100.0% 47.3%,65.4% 34.5%,65.4% 0.0%,38.5% 25.5%", "bl", 1]];
const TCB={"stamps": [268, 381, 682, 818], "hand": [180, 279, 348, 565], "craft": [313, 490, 833, 749], "stickers": [342, 180, 814, 607]};
const TCE={stamps:['Stamps','Each stamped mark records a physical action and shows a visible trace of the making process.'],hand:['Handwritten Marks','Handwriting reflects direct human input and makes each outcome feel personal and unique.'],craft:['Craft Materials','Physical materials require touching, choosing, arranging, and transforming, making the process part of the experience.'],stickers:['Stickers','Stickers represent personal choice and customisation, where each placement changes the final outcome.']};
const TCO=['stamps','hand','craft','stickers'];
const TCP={x:-21,y:9,s:874};
R.tact=()=>{if(!S.id){go('register');return ''}const p=P.tact;setAcc(p.acc,PCOL.tact[1]);
 const u=v=>(v/9).toFixed(3)+'%';
 return `<div class="cstage fade" id="cstage"><div class="console nxp tcp" id="console">
 <div class="stars nstars" aria-hidden="true">${[[427,65,21],[55,215,20],[763,819,14],[1415,873,15]].map(a=>`<i class="sp" style="--x:${a[0]-a[2]/2};--y:${a[1]-a[2]*37/64};width:${a[2]}px"></i>`).join('')}${[[1498,33],[1025,59],[1356,70],[1847,72],[774,93],[857,175],[208,202],[903,292],[1893,331],[76,571],[852,615],[893,754],[29,799],[1875,799],[285,860],[923,886],[69,894],[1125,910],[1789,935]].map(a=>`<i class="dt" style="--x:${a[0]-2.5};--y:${a[1]-2.5};width:5px"></i>`).join('')}</div>
 <h1 class="nh1 ngr">${p.id}</h1><p class="nsub">${p.name}</p>
 <div class="npl" id="npl" style="left:${TCP.x}px;top:${TCP.y}px;width:${TCP.s}px;height:${TCP.s}px"><div class="nfl">
  <img class="nbase" src="a/tc/planet.webp" alt="${p.name} key visual" draggable="false">
  ${TCO.map(g=>{const b=TCB[g];return `<img class="nel" data-g="${g}" data-l="${g}" src="a/tc/el-${g}.webp" alt="" draggable="false" style="left:${u(b[0])};top:${u(b[1])};width:${u(b[2]-b[0])}">`}).join('')}
  <img class="nel" data-g="stamps" data-l="pstamp" src="a/tc/el-pstamp.webp" alt="" draggable="false" style="left:${u(269)};top:${u(704)};width:${u(71)}"><!-- postage stamp sits over the dark sky, so its glow is softer -->
  <img class="nfront tfr" src="a/tc/front-scis.webp" alt="" draggable="false" style="left:${u(167)};top:${u(504)};width:${u(184)}"><!-- scissors stay in front of the brush pot glow -->
  <img class="nfront tfr" src="a/tc/front-clip.webp" alt="" draggable="false" style="left:${u(482)};top:${u(593)};width:${u(98)}"><!-- binder clip stays in front of the stamp glow -->
  ${TCH.map((h,i)=>`<button class="nhit" data-h="${i}" aria-label="${TCE[h[0]][0]}" style="left:${u(h[1])};top:${u(h[2])};width:${u(h[3])};height:${u(h[4])};clip-path:polygon(${h[5]})"></button>`).join('')}
 </div></div>
 <div class="ntip" id="ntip" role="status" aria-live="polite"></div>
 <p class="nhint">${touch?'Tap':'Hover over'} the glowing elements to investigate.</p>
 <button class="npill" onclick="location.hash='hub'"><small>◀</small> Orbit Hub</button>
 <section class="ncard" aria-label="Planet file">
  <span class="nl" style="top:34px">Planet ID</span><span class="nl r" style="top:34px">World name</span>
  <b class="nv1 ngr" style="top:78px">${p.id}</b><b class="nv1 r" style="top:78px">${p.name}</b><i class="nhr" style="top:140px"></i>
  <span class="nl" style="top:166px">Learning theme</span><b class="nv" style="top:205px">${p.theme}</b><i class="nhr" style="top:259px"></i>
  <span class="nl" style="top:285px">World law</span><p class="nv" style="top:321px">${p.law}</p><i class="nhr" style="top:418px"></i>
  <span class="nl" style="top:444px">Description</span><p class="nv" style="top:479px">${p.desc}</p><i class="nhr" style="top:576px"></i>
  <b class="nv" style="top:601px">Elements investigated</b><b class="nv r ngr" style="top:601px"><span id="fc">0</span> / 4</b>
  <div class="nseg" id="fseg">${TCO.map(()=>'<i></i>').join('')}</div>
 </section>
 <button class="nstart" disabled title="Investigate all the glowing elements to unlock" onclick="location.hash='tact-play'">Start Activity <small>▶</small></button>
 </div></div>`};
R.tact.on=()=>{fitConsole();const seen=new Set(),tip=$('#ntip'),pl=$('#npl');let ht=0;
 const sync=e=>requestAnimationFrame(()=>e.getAnimations().forEach(a=>{a.startTime=0}));/* every glow and dim shares one clock, so all pulse together */$$('.nxp .nbase,.nxp .nel,.nxp .nfront').forEach(sync);
 const k=TCP.s/900;
 /* each element's note has one fixed spot, whichever part of it is hovered */
 const anc=g=>{const a=TCH.filter(q=>q[0]===g&&q[7]);return [Math.min(...a.map(q=>q[1])),Math.min(...a.map(q=>q[2])),Math.max(...a.map(q=>q[1]+q[3])),Math.max(...a.map(q=>q[2]+q[4]))]};
 const show=i=>{const h=TCH[i],g=h[0];clearTimeout(ht);
  $$('.nxp .nel').forEach(e=>{const was=e.classList.contains('on'),on=e.dataset.g===g;e.classList.toggle('on',on);if(was&&!on)sync(e)});
  if(!seen.has(g)){seen.add(g);$('#fc').textContent=seen.size;$$('#fseg i').forEach((e,j)=>e.classList.toggle('on',j<seen.size));sfx('select');if(seen.size>=TCO.length){const b=$('.nxp .nstart');if(b.disabled){b.disabled=false;b.title='';b.classList.add('unlock')}}}
  const b=anc(g),L=TCP.x+b[0]*k,T=TCP.y+b[1]*k,Rr=TCP.x+b[2]*k,B=TCP.y+b[3]*k,M=30;
  tip.innerHTML=`<b>${TCE[g][0]}</b><span>${TCE[g][1]}</span>`;tip.className='ntip on';
  const w=tip.offsetWidth,ht2=tip.offsetHeight,pos=h[6];let x,y;
  if(pos==='at'){x=TCP.x+430*k;y=TCP.y+255*k}/* stamps: note sits over the scrapbook */else if(pos==='l'){x=L-M-w;y=T+(B-T)/2-ht2/2}else if(pos==='tl'){x=Rr-w;y=T-M-ht2}else if(pos==='bl'){x=Rr-w;y=B+M}else{x=L;y=B+M}
  tip.style.left=Math.max(20,Math.min(940-w,x))+'px';tip.style.top=Math.max(20,Math.min(925-ht2,y))+'px'};
 const hide=()=>{ht=setTimeout(()=>{tip.className='ntip';$$('.nxp .nel').forEach(e=>{if(e.classList.contains('on')){e.classList.remove('on');sync(e)}})},60)};
 $$('.nhit').forEach(b=>{const i=+b.dataset.h;b.onpointerenter=()=>show(i);b.onpointerleave=e=>{if(e.pointerType==='mouse')hide()};b.onfocus=()=>show(i);b.onblur=hide;b.onclick=e=>{e.stopPropagation();show(i)}});
 pl.onclick=()=>hide();
};
/* end TACT-03 planet page */

/* floating window: (compare) -> reflection -> learning reveal -> takeaway -> achievement */
function closeSeq(k){
 const p=P[k];const steps=(k==='tact'?['wall']:[]).concat(p.q?['q']:[],['rev','take']);let i=0;
 const draw=()=>{const s=steps[i],sel=(S.planets[k]||{}).reflection;let body='';
  if(s==='wall')body=traceWall(k);
  if(s==='q')body=`<span class="tag">REFLECTION QUESTION</span><h3>${p.q}</h3>${p.opts.map((o,j)=>`<button class="opt ${sel===j?'sel':''}" data-r="${j}"><span class="k">${'ABC'[j]}</span>${o[0]}</button>`).join('')}${sel!=null?`<div class="card2 fade"><b>${p.opts[sel][0]}</b><br>${p.opts[sel][1]}</div><button class="btn wide" id="nx" style="margin-top:12px">Learning Reveal ▶</button>`:''}`;
  if(s==='rev')body=`<span class="tag">LEARNING REVEAL · RESEARCH FINDING ${p.fnum}</span><h3 style="font-size:22px;line-height:1.3">${p.finding}</h3><button class="btn wide" id="nx" style="margin-top:8px">Takeaway ▶</button>`;
  if(s==='take')body=`<p class="sub" style="color:var(--acc)">Takeaway</p><p style="font:700 clamp(26px,6vw,36px)/1.1 var(--h);color:var(--acc);text-shadow:0 0 18px color-mix(in srgb,var(--acc) 50%,transparent)">${p.take}</p><button class="btn ghost wide" id="sv" style="margin-bottom:10px">⬇ Save My ${SAVETITLE[k]}</button><button class="btn wide" id="nx">Continue ▶</button>`;
  $('#dlg').innerHTML=`<div class="dialog" role="dialog" aria-modal="true"><div class="frame corners" style="--acc:${p.acc};--acc2:${PCOL[k][1]}">${tb(p.id+' · '+p.act,`${i+1}/${steps.length}`)}${body}</div></div>`;
  $$('#dlg [data-r]').forEach(b=>b.onclick=()=>{S.planets[k].reflection=+b.dataset.r;save();draw()});
  const sv=$('#sv');if(sv)sv.onclick=()=>saveDialog(k,draw);
  const pb=$('#pinb');if(pb)pb.onclick=()=>{pinTrace();draw()};
  const nb=$('#nx');if(nb){nb.focus();nb.onclick=()=>{if(i<steps.length-1){i++;draw()}else achievement(k)}}};
 draw();
}
function achievement(k){const p=P[k];sfx('unlock');
 const finish=wear=>{S.planets[k]=Object.assign({},S.planets[k],{complete:true});if(!S.ach.includes(k))S.ach.push(k);if(wear)S.equip=k;save();closeDlg();go('hub')};
 if(k==='nexus'||k==='ark'||k==='tact'){/* achievement card from the design (NEXUS cyan, ARK gold) */
  $('#dlg').innerHTML=`<div class="dialog nxr-d" role="dialog" aria-modal="true" aria-labelledby="nxat"><div class="nxa2 ${k==='ark'?'ak2':k==='tact'?'tc2':''}" id="nxa2"><h3 class="nxa2-h">ACHIEVEMENT UNLOCKED</h3><div class="nxa2-p"><img src="a/reg/ach-${S.base?1:0}-${k}.webp" alt="Your character wearing the ${p.item}" draggable="false"></div><p class="nxa2-t" id="nxat">${p.achv}</p><p class="nxa2-s">New clothing item. It’s in your WARDROBE.</p><button class="nxa2-w" id="wear">Wear Now</button><button class="nxa2-r" id="rt">Return to Orbit Hub <small>▶</small></button></div></div>`;
  dlgFit('#nxa2',610,479);$('#wear').onclick=()=>finish(true);$('#rt').onclick=()=>finish(false);$('#rt').focus();return}
 $('#dlg').innerHTML=`<div class="dialog" role="dialog" aria-modal="true"><div class="frame" style="--acc:${p.acc};--acc2:${PCOL[k][1]};text-align:center">${tb('achievement_unlocked','★')}<p class="sub" style="color:var(--acc)">Achievement unlocked</p>
 <div class="rays"><div class="badge">${avatar(S.base,k,108)}</div></div><h3 style="margin-bottom:2px">${p.achv}</h3><p class="note">New clothing item: <b style="color:var(--ink)">${p.item}</b>. It's in your Achievement Wardrobe.</p>
 <div class="row" style="justify-content:center"><button class="btn ghost" id="wear">Wear Now</button><button class="btn" id="rt">Return to Orbit Hub</button></div></div></div>`;
 $('#wear').onclick=()=>finish(true);$('#rt').onclick=()=>finish(false);$('#rt').focus();
}

/* ---------- NEXUS after Submit: reflection pop-up -> learning reveal (+ QR) -> saved image ---------- */
/* descriptions keep the line breaks from the design */
const NXRD=['You preserved most of the original elements while making only\nsmall changes. Reinterpretation can happen even when much of\nthe original form remains recognisable.','You combined familiar elements with new choices.\nThis shows how older cultural material can be\nmodified and given a different meaning.','You transformed the original fragments into a new\ncomposition. This shows how elements from the past can\nbe heavily reworked and reinterpreted in a new context.'];
const NXFIND='Something from the past does not need to\nreturn exactly as it was. It can be reused,\nmodified, recombined, and given new meaning\nin a different context.';
const nxImgs={};const nxImg=src=>nxImgs[src]||(nxImgs[src]=loadImg(src));
/* compact QR payload: 5 bytes per piece, so the QR code stays small enough to scan */
function nxPack(d){const enc=new TextEncoder(),nm=enc.encode((d.n||'').slice(0,40)),id=enc.encode((d.i||'').slice(0,20)),g=(d.g||[]).slice(0,60);
 const b=[1,d.r==null?255:d.r,nm.length,...nm,id.length,...id];
 for(const q of g)b.push(q.f,Math.round(clampN(q.x,0,100)*2.5),Math.round(clampN(q.y,0,100)*2.5),Math.round(clampN(q.s,0,42)*6),Math.round(((q.r%360)+360)%360*256/360)%256);
 return btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function nxUnpack(s){const raw=atob(s.replace(/-/g,'+').replace(/_/g,'/')),b=[...raw].map(c=>c.charCodeAt(0)),dec=new TextDecoder();let i=1;
 const r=b[i++],nl=b[i++],n=dec.decode(new Uint8Array(b.slice(i,i+nl)));i+=nl;const il=b[i++],id=dec.decode(new Uint8Array(b.slice(i,i+il)));i+=il;
 const g=[];for(;i+5<=b.length;i+=5){if(b[i]>=FRAG.length)continue;g.push({f:b[i],x:b[i+1]/2.5,y:b[i+2]/2.5,s:b[i+3]/6,r:b[i+4]*360/256})}
 return {k:'nexus',v2:1,n,i:id,r:r===255?null:r,g}}
const nxData=()=>{const n=S.planets.nexus||{};return {k:'nexus',v2:1,n:S.name||'',i:S.id||'',r:n.reflection??null,g:n.pieces||[]}};
const nxShareURL=d=>location.origin+location.pathname+'?s='+nxPack(d);
async function nxPieces(c,g,ax,ay,aw){const ah=aw/BA;for(const q of g){const im=await nxImg(FRAG[q.f]);if(!im)continue;const pw=aw*q.s/100,ph=pw*im.height/im.width;c.save();c.translate(ax+aw*q.x/100,ay+ah*q.y/100);c.rotate((q.r||0)*Math.PI/180);/* soft white glow around every fragment, like the key visual */c.shadowColor='rgba(255,255,255,.6)';c.shadowBlur=Math.max(4,aw*.012);c.drawImage(im,-pw/2,-ph/2,pw,ph);c.restore()}}
/* the recoded signal card (inside the white frame), design size 583 x 419 */
async function nxCard(c,g,x,y,w){const u=w/583,h=419*u;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 const rg=c.createRadialGradient(x+w/2,y+h/2,0,x+w/2,y+h/2,w*.62);rg.addColorStop(0,'#3e3891');rg.addColorStop(.55,'#352f84');rg.addColorStop(1,'#1b1c4b');c.fillStyle=rg;c.fillRect(x,y,w,h);
 const ax=x+12.5*u,ay=y+17*u,aw=557*u,ah=aw/BA;const pl=await nxImg('a/nxf/planet-bg.webp');/* planet sits where the sphere sits in the original key visual */if(pl){const pr=aw*251.2/1080;c.drawImage(pl,ax+aw*540.9/1080-pr,ay+aw*461.1/1080-pr,pr*2,pr*2)}
 c.strokeStyle='rgba(149,233,255,.28)';c.lineWidth=Math.max(1,u*.8);c.beginPath();c.moveTo(x+172*u,y+12*u);c.lineTo(x+570*u,y+12*u);c.lineTo(x+570*u,y+278*u);c.moveTo(x+12.5*u,y+50*u);c.lineTo(x+12.5*u,y+406*u);c.lineTo(x+455*u,y+406*u);c.stroke();
 await nxPieces(c,g,ax,ay,aw);
 const o=await nxImg('a/nxf/original-art.webp');if(o){const tw=102*u;c.drawImage(o,x+469*u,y+292*u,tw,tw*o.height/o.width)}
 c.fillStyle='#95e9ff';c.textAlign='center';c.font=`500 ${6.6*u}px "Space Grotesk", sans-serif`;c.fillText('Original Pieces',x+521*u,y+405*u);c.textAlign='left';
 c.font=`500 ${6.8*u}px "Space Grotesk", sans-serif`;c.fillText('NEXUS-01',x+12.5*u,y+18*u);c.fillText('CYBER NEXUS',x+51.5*u,y+18*u);
 c.font=`italic 700 ${13.5*u}px "Space Mono", monospace`;if('letterSpacing' in c)c.letterSpacing=(13.5*u*.06)+'px';const tg=c.createLinearGradient(0,y+22*u,0,y+36*u);tg.addColorStop(.2,'#f3eff8');tg.addColorStop(.55,'#d5cae6');tg.addColorStop(.92,'#a797cc');c.fillStyle=tg;c.fillText('RECODE THE SIGNAL',x+12.5*u,y+34*u);if('letterSpacing' in c)c.letterSpacing='0px';
 c.restore()}
/* the whole reveal card. save=true is the downloaded image: no QR, no buttons, name and ID on one line */
async function nxSheet(d,save,K=2){await document.fonts.ready;const W=1268,H=save?516:572,cv=document.createElement('canvas');cv.width=W*K;cv.height=H*K;const c=cv.getContext('2d');c.scale(K,K);
 const bg=c.createLinearGradient(0,0,W,H*1.25);bg.addColorStop(0,'#8fe9ff');bg.addColorStop(.38,'#5d8db0');bg.addColorStop(.7,'#3a4b78');bg.addColorStop(1,'#1c1a4a');c.fillStyle=bg;if(save)c.fillRect(0,0,W,H);else{c.beginPath();c.roundRect(0,0,W,H,10);c.fill()}
 c.fillStyle='#fff';c.shadowColor='#0003';c.shadowBlur=8;c.fillRect(24.5,28.5,591,427);c.shadowBlur=0;await nxCard(c,d.g||[],28.5,32.5,583);
 c.fillStyle='#fff';c.font='400 15px "Space Mono", monospace';
 if(save){c.fillText('Researcher Name: '+(d.n||''),24.5,487);c.fillText('Researcher ID: '+(d.i||''),335.5,487)}
 else{c.fillText('Researcher Name: '+(d.n||''),24.5,487);c.fillText('Researcher ID: '+(d.i||''),24.5,509);c.font='400 11.5px "Space Mono", monospace';c.fillText('Click the QR code and',345,521.5);c.fillText('scan to save your image.',345,539)}
 const X=649.5,lines=(t,y,lh)=>{for(const l of t.split('\n')){c.fillText(l,X,y);y+=lh}return y};
 const r=d.r??0;c.font='400 15px "Space Mono", monospace';c.fillText('Reflection Question',X,45.5);
 c.font='700 17.5px "Space Mono", monospace';c.fillText(P.nexus.opts[r][0],X,78);c.font='400 14px "Space Mono", monospace';lines(NXRD[r],109,22);
 c.fillStyle='#95e9ff';c.fillRect(X,185,591,1);c.fillRect(X,366.5,591,1);c.fillStyle='#fff';
 c.font='400 15px "Space Mono", monospace';c.fillText('Learning Reveal  |  Research Finding '+P.nexus.fnum,X,225.5);c.font='700 18px "Space Mono", monospace';lines(NXFIND,258,26.5);
 c.font='400 15px "Space Mono", monospace';c.fillText('Takeaway',X,408);c.font='700 18px "Space Mono", monospace';c.fillText(P.nexus.take,X,439.5);
 return cv}
function nxReflect(){const p=P.nexus,n=S.planets.nexus||{};
 const draw=()=>{const sel=(S.planets.nexus||{}).reflection;
  $('#dlg').innerHTML=`<div class="dialog nxr-d" role="dialog" aria-modal="true" aria-labelledby="nxrq"><div class="nxr" id="nxr">
  <div class="nxr-fr"><img class="nxr-o" src="a/nxf/original-art.webp" alt="Original signal: the NEXUS key visual"><i class="nxr-dv" aria-hidden="true"></i><canvas class="nxr-c" id="nxrc" width="960" height="862" role="img" aria-label="Your recoded signal"></canvas><button class="nxr-bk" id="nxrbk">Back</button><span class="nxr-l l1">Original Signal</span><span class="nxr-l l2">Recoded Signal</span></div>
  <p class="nxr-t">Reflection Question</p><h3 class="nxr-q" id="nxrq">${p.q}</h3>
  <div class="nxr-opts" role="radiogroup" aria-labelledby="nxrq">${p.opts.map((o,j)=>`<button class="nxr-op ${sel===j?'on':''}" role="radio" aria-checked="${sel===j}" data-r="${j}"><i aria-hidden="true"></i>${o[0]}</button>`).join('')}</div>
  <button class="nxr-go" id="nxrgo" ${sel==null?'disabled':''}>Learning Reveal <small>▶</small></button></div></div>`;
  dlgFit('#nxr',882,804);
  const cv=$('#nxrc'),c=cv.getContext('2d');(async()=>{/* drawn at the same scale and spot as the Original Signal (matched to the key visual), so both read the same size */const K=2,ax=-20.7*K,ay=16.7*K,w=522.1*K,h=w/BA,pl=await nxImg('a/nxf/planet-bg.webp');if(pl)c.drawImage(pl,(240.8-121.5)*K,(239.6-121.5)*K,243*K,243*K);/* planet matches the sphere in the Original Signal */await nxPieces(c,n.pieces||[],ax,ay,w)})();
  /* picking only recolours the buttons; the pop-up itself is not redrawn */
  $$('#nxr [data-r]').forEach(b=>b.onclick=()=>{S.planets.nexus=Object.assign({},S.planets.nexus,{reflection:+b.dataset.r});save();$$('#nxr [data-r]').forEach(o=>{const on=o===b;o.classList.toggle('on',on);o.setAttribute('aria-checked',on)});$('#nxrgo').disabled=false});
  $('#nxrbk').onclick=()=>{closeDlg();const sb=$('#sb');if(sb)sb.focus()};
  $('#nxrgo').onclick=()=>{if((S.planets.nexus||{}).reflection!=null)nxReveal()};
  const f=$('#nxr .nxr-op.on')||$('#nxr .nxr-op');if(f&&!document.activeElement.closest('#nxr'))f.focus()};
 draw()}
async function nxReveal(){const d=nxData(),r=d.r??0,url=nxShareURL(d),fname=`orbit-of-culture-recoded-signal-${(S.id||'researcher').toLowerCase()}.png`;
 $('#dlg').innerHTML=`<div class="dialog nxr-d" role="dialog" aria-modal="true" aria-labelledby="nxvh"><div class="nxv" id="nxv">
  <canvas class="nxv-cv" id="nxvc" aria-hidden="true"></canvas>
  <div class="nxv-sr" id="nxvh"><p>Your recoded signal. Researcher Name: ${esc(d.n)}. Researcher ID: ${esc(d.i)}.</p><p>Reflection Question: ${esc(P.nexus.opts[r][0])}. ${esc(NXRD[r].replace(/\n/g,' '))}</p><p>Learning Reveal, Research Finding ${P.nexus.fnum}: ${esc(P.nexus.finding)}</p><p>Takeaway: ${esc(P.nexus.take)}</p></div>
  <button class="nxv-qr" id="nxvqr" aria-label="Show the QR code bigger to scan"></button>
  <button class="nxv-sv" id="nxvsv">Save My Recoded Signal</button><button class="nxv-go" id="nxvgo">Continue <small>▶</small></button></div></div>`;
 dlgFit('#nxv',1268,572,1.375);/* shown big: about 1744 px wide on a 1920 screen */
 const qrCv=(cell,m=0)=>{try{const q=qrcode(0,'L');q.addData(url,'Byte');q.make();const n=q.getModuleCount(),c=document.createElement('canvas');c.width=c.height=(n+m*2)*cell;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+m)*cell,(r+m)*cell,cell,cell);c.setAttribute('role','img');c.setAttribute('aria-label','QR code to save your recoded signal');return c}catch(e){console.error('QR failed',e);const t=document.createElement('span');t.textContent='QR unavailable';t.style.cssText='font:400 9px/1.2 var(--m);color:#1b1c4b;text-align:center';return t}};
 $('#nxvqr').appendChild(qrCv(4));
 $('#nxvqr').onclick=()=>{const o=document.createElement('div');o.className='nxv-big';o.setAttribute('role','dialog');o.setAttribute('aria-label','QR code');o.innerHTML=`<div class="nxv-bq"><div class="nxv-bqc"></div><p>Scan with your phone camera to save your recoded signal.</p><button class="nxv-bx" aria-label="Close">✕</button></div>`;o.querySelector('.nxv-bqc').appendChild(qrCv(8,2));$('#nxv').appendChild(o);const x=o.querySelector('.nxv-bx');x.focus();o.onclick=e=>{if(e.target===o||e.target===x){o.remove();$('#nxvqr').focus()}}};
 $('#nxvgo').onclick=()=>achievement('nexus');$('#nxvgo').focus();
 const sv=$('#nxvsv');sv.disabled=true;
 const show=await nxSheet(d,false,sheetK('#nxv'));const el=$('#nxvc');if(!el)return;el.width=show.width;el.height=show.height;el.getContext('2d').drawImage(show,0,0);
 const img=await nxSheet(d,true),blob=await new Promise(r=>img.toBlob(r,'image/png'));sv.disabled=false;sv.onclick=async()=>{sv.disabled=true;const ok=await saveImage(img,fname,blob);sv.disabled=false;sv.textContent=ok?'Saved \u2713':'Save My Recoded Signal';if(ok)setTimeout(()=>{if(document.body.contains(sv))sv.textContent='Save My Recoded Signal'},2500)}}

/* NEXUS: Recode the Signal. A free digital collage: no grid, no slots, no snapping, no correct answer.
   A piece is {f: fragment index, x,y: centre in % of the board, s: width in % of board width, r: rotation in degrees}.
   Array order is stacking order (last = on top). The board is always 4:3 so a composition looks the same everywhere. */
const NXHOME=[[27.63, 40.92, 14.25, 0],[30.74, 23.97, 2.56, 0],[36.07, 33.42, 5.61, 0],[33.85, 86.26, 1.77, 0],[41.7, 77.83, 7.75, 0],[70.15, 87.65, 3.69, 0],[49.26, 81.74, 6.72, 0],[28.19, 92.64, 3.37, 0],[50.37, 56.51, 3.98, 0],[29.52, 63.27, 9.23, 0],[57.81, 52.89, 6.98, 0],[25.56, 16.78, 3.22, 0],[66.44, 16.24, 5.55, 0],[63.24, 47.69, 5.26, 0],[50.44, 64.78, 6.0, 69],[64.74, 60.81, 12.13, 0],[70.11, 36.16, 6.76, 0],[47.78, 32.3, 4.06, 0],[67.39, 45.77, 6.96, 0],[60.89, 7.31, 5.21, 0],[52.33, 20.75, 7.31, 0],[72.74, 11.62, 4.84, 0],[44.56, 47.6, 18.43, 0],[22.96, 63.28, 2.5, 0],[57.41, 80.89, 10.93, 0],[42.22, 29.54, 9.17, 0],[45.1, 36.71, 13.79, 0],[91, 79, 7.54, 0],[82, 79, 8.66, 0],[53.99, 42.15, 13.33, 0],[36.67, 61.29, 15.78, 0],[50.1, 55.05, 13.97, 90],[49.6, 61.87, 19.26, 90],[61.11, 29.45, 11.39, 0]];/* where each fragment sits in the original key visual: [x%,y%,size%,rotation] on the canvas; null = not in the original (the researchers) */
const NX_MAX=40;
const NXA=[];/* alpha map per fragment, for picking pieces by their artwork */
function nxAlpha(){FRAG.forEach((src,f)=>{if(NXA[f])return;const im=new Image();im.onload=()=>{const w=Math.max(1,Math.round(im.naturalWidth/6)),h=Math.max(1,Math.round(im.naturalHeight/6))/* pieces are stored at 3x */,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data,a=new Uint8Array(w*h);for(let i=0;i<w*h;i++)a[i]=d[i*4+3];/* a wider hit area (about 8px) so thin pieces like the signal line are easy to press */const R=8,t=new Uint8Array(w*h),b=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=0;for(let k=Math.max(0,x-R);k<=Math.min(w-1,x+R);k++)if(a[y*w+k]>m)m=a[y*w+k];t[y*w+x]=m}for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=0;for(let k=Math.max(0,y-R);k<=Math.min(h-1,y+R);k++)if(t[k*w+x]>m)m=t[k*w+x];b[y*w+x]=m}NXA[f]={w,h,a,b}};im.src=src})}
const BA=1080/745;/* composition canvas is 4:2 (2:1); the original signal reference stays 4:3 */
/* the activity starts with the whole original composition on the canvas, layered back to front like the key visual */
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const NXLAY=[18,13,1,3,5,11,21,23,19,7,12,20,33,25,17,2,29,26,16,10,22,8,0,9,6,24,4,15,32,14,31,30,28,27];
const nxStart=()=>NXLAY.filter(f=>NXHOME[f]).map(f=>{const o=NXHOME[f];return fitPiece({f,x:o[0],y:o[1],s:o[2],r:o[3]})});
const newNx=()=>({ps:[],sel:null});
let nx=newNx(),nd=null;
function fitPiece(p,ba=BA){p.s=clampN(p.s,ba===BA?1:6,ba===BA?40:60);const ra=(p.r||0)*Math.PI/180,co=Math.abs(Math.cos(ra)),si=Math.abs(Math.sin(ra)),ar=FAR[p.f],hw=p.s*(co+ar*si)/2,hh=p.s*ba*(si+ar*co)/2;/* keep the rotated outline inside the canvas */p.x=hw>=50?50:clampN(p.x,hw,100-hw);p.y=hh>=50?50:clampN(p.y,hh,100-hh);p.r=((Math.round(p.r)%360)+360)%360;return p}
const compHTML=(ps,sel)=>ps.map((p,i)=>`<div class="pz ${sel===i?'sel':''}" data-i="${i}" ${sel!==undefined?`tabindex="0" role="button" aria-label="${FN[p.f]}${sel===i?', selected':''}"`:''} style="left:${p.x}%;top:${p.y}%;width:${p.s}%;--r:${p.r}deg;z-index:${i+1}"><img src="${FRAG[p.f]}" alt="" draggable="false">${sel===i?'<span class="h-size" data-h="size" title="Drag to rotate and resize"></span><span class="h-del" data-h="del" title="Remove" role="button" aria-label="Remove piece"></span>':''}</div>`).join('');
R['nexus-play']=()=>{if(!S.id){go('register');return ''}setAcc('#3fd8ff','#a99bff');const p=P.nexus;
 return `<div class="cstage fade" id="cstage"><div class="console nxp nxa" id="console">
 <div class="stars nstars" aria-hidden="true"></div>
 <p class="nxa-id"><span>${p.id}</span><span>${p.name.toUpperCase()}</span></p>
 <h1 class="nxa-h1">Recode the Signal</h1>
 <p class="nxa-desc">Select the recovered fragments of the NEXUS key visual onto it and build your own version: move, rotate, resize, layer and overlap them anywhere. There is no correct answer.</p>
 <button class="npill nxa-rs" id="rs"><small>⟳</small> Reset</button>
 <button class="npill nxa-hub" onclick="location.hash='nexus'"><small>◀</small> Back</button>
 <img class="nxglobe" src="a/nxf/globe.webp" alt="" aria-hidden="true" draggable="false">
 <div class="comp canvas nxa-cv" id="comp" tabindex="0" aria-label="Composition canvas. Select a fragment, then use arrow keys to move, R to rotate, plus or minus to resize, [ and ] to layer, Delete to remove."><div class="empty" id="empt" aria-hidden="true"><span>${touch?'Tap':'Click'} any fragment to add it to your canvas.</span></div><div id="pzs"></div><span class="cnt" id="cnt" hidden></span></div>
 <p class="readout nxa-ro" id="ro" aria-live="polite"></p>
 <div class="nxa-tools" role="toolbar" aria-label="Fragment tools">
  <button class="tbtn" id="rotL" aria-label="Rotate left">⟲</button><button class="tbtn" id="rotR" aria-label="Rotate right">⟳</button>
  <button class="tbtn" id="szD" aria-label="Make smaller">−</button><button class="tbtn" id="szU" aria-label="Make bigger">+</button>
  <button class="tbtn" id="lyB" aria-label="Send backward">⇩</button><button class="tbtn" id="lyF" aria-label="Bring forward">⇧</button><button class="tbtn warn" id="rm" aria-label="Remove">✕</button>
  <button id="cmpb" hidden></button></div>
 <div class="nxa-acts" role="toolbar" aria-label="Canvas actions"><button class="npill" id="nxAll">Place All</button><button class="npill" id="nxUndo"><small>↶</small> Undo</button><button class="npill" id="nxRedo"><small>↷</small> Redo</button><button class="npill" id="nxFront">Bring Forward</button><button class="npill" id="nxBack">Send Backward</button></div>
 <figure class="nxa-orig"><img src="a/nxf/original-art.webp" alt="Original Signal: the NEXUS key visual, for reference" draggable="false"><figcaption>Original Signal</figcaption></figure>
 <aside class="nxa-panel coll" id="coll" aria-label="Fragment pieces"><b class="nxa-pt">Fragment Pieces</b>
  <div class="nxa-sheet" id="cgrid">${NXS.map(([f,x,y,w])=>`<button class="cf" data-f="${f}" aria-label="Add ${FN[f]}" style="left:${x}px;top:${y}px;width:${w}px"><img src="${FRAG[f]}" alt="" draggable="false"><b class="bd" data-bd="${f}"></b></button>`).join('')}</div></aside>
 <button class="nstart nxa-sb" id="sb">SUBMIT SIGNAL <small>▶</small></button>
 </div></div>`};
R['nexus-play'].on=()=>{fitConsole();nxAlpha();
 const board=$('#comp');
 const draw=()=>{nx.ps.forEach(p=>fitPiece(p));$('#pzs').innerHTML=compHTML(nx.ps,nx.sel);
  const p=nx.sel!=null?nx.ps[nx.sel]:null;
  $('#ro').innerHTML=p?`<b>${FN[p.f]}</b> · X ${Math.round(p.x)} · Y ${Math.round(p.y)} · ROT ${p.r}° · SIZE ${Math.round(p.s)}`:`${nx.ps.length?'Select a fragment on the canvas to move, rotate, resize, layer or remove it.':'Your canvas is empty. Drag an element from the collection to begin.'}`;
  $('#cnt').textContent=`FRAGMENTS ${nx.ps.length}/${NX_MAX}`;
  ['rotL','rotR','szD','szU','rm','lyB','lyF'].forEach(id=>$('#'+id).disabled=!p);
  if(p){$('#lyB').disabled=nx.sel===0;$('#lyF').disabled=nx.sel===nx.ps.length-1}
  const tl=$('.nxa-tools');if(tl)tl.classList.toggle('on',!!p);
  $('#empt').hidden=nx.ps.length>0;board.classList.toggle('has',nx.ps.length>0);
  $('#sb').disabled=!nx.ps.length;
  $('#nxUndo').disabled=!(nx.hist&&nx.hist.length);$('#nxRedo').disabled=!(nx.fut&&nx.fut.length);$('#nxFront').disabled=!p||nx.sel===nx.ps.length-1;$('#nxBack').disabled=!p||nx.sel===0;$('#nxAll').disabled=NXHOME.every((o,f)=>nx.ps.some(q=>q.f===f));
  $$('[data-bd]').forEach(b=>{const n=nx.ps.filter(q=>q.f===+b.dataset.bd).length;b.textContent=n?'×'+n:'';b.parentElement.classList.toggle('on',!!n)})};
 nx.draw=draw;
 const snap=()=>{nx.hist=nx.hist||[];nx.hist.push(JSON.stringify(nx.ps));if(nx.hist.length>80)nx.hist.shift();nx.fut=[]};
 const restore=j=>{nx.ps=JSON.parse(j);nx.sel=null;draw()};
 const pt=e=>{const r=board.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100,r]};
 const inside=(e,el)=>{const r=el.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
 const layer=d=>{const i=nx.sel;if(i==null)return;const j=i+d;if(j<0||j>=nx.ps.length)return;snap();[nx.ps[i],nx.ps[j]]=[nx.ps[j],nx.ps[i]];nx.sel=j;draw();$('#ro').innerHTML+=` · LAYER ${j+1}/${nx.ps.length}`};
 const add=(f,x,y,home,quiet)=>{const o=home?NXHOME[f]:null;if(nx.ps.length>=NX_MAX){$('#ro').textContent=`The board holds up to ${NX_MAX} fragments. Remove one to add another.`;return}if(!quiet){snap();sfx('place')}
  const q=NXS.find(a=>a[0]===f),s0=Math.min(q?q[3]*1.4/10.6:11,90/(FAR[f]*BA));nx.ps.push(fitPiece(o?{f,x:o[0],y:o[1],s:o[2],r:o[3]}:{f,x,y,s:s0,r:0}));nx.sel=nx.ps.length-1;draw()};
 /* pick the top piece whose artwork (not its box) is under the pointer, so big see-through pieces like the waves don't block the ones below */
 const cvHits=e=>{const els=[...document.querySelectorAll('#pzs .pz')].reverse(),br=board.getBoundingClientRect(),k=br.width/board.offsetWidth,A=[],B=[],C=[];for(const el of els){const i=+el.dataset.i,q=nx.ps[i],m=q&&NXA[q.f];const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,w=el.offsetWidth*k,h=el.offsetHeight*k,a=-((q&&q.r)||0)*Math.PI/180,dx=e.clientX-cx,dy=e.clientY-cy,lx=dx*Math.cos(a)-dy*Math.sin(a)+w/2,ly=dx*Math.sin(a)+dy*Math.cos(a)+h/2,pad=e.pointerType==='touch'?14:6;if(lx<-pad||ly<-pad||lx>=w+pad||ly>=h+pad)continue;if(!m){C.push(el);continue}const px=Math.min(m.w-1,Math.max(0,Math.floor(lx/w*m.w))),py=Math.min(m.h-1,Math.max(0,Math.floor(ly/h*m.h))),inb=lx>=0&&ly>=0&&lx<w&&ly<h;if(inb&&m.a[py*m.w+px]>30)A.push(el);else if(m.b[py*m.w+px]>30)B.push(el);else if(inb)C.push(el)}
  /* artwork hits first (top to bottom), then near misses on thin pieces, then plain boxes, smallest first */
  C.sort((x,y)=>x.offsetWidth*x.offsetHeight-y.offsetWidth*y.offsetHeight);return [...A,...B,...C]};
 const cvPick=e=>{const hs=cvHits(e);return hs.find(el=>+el.dataset.i===nx.sel)||hs[0]||null};/* the selected piece stays grabbable even under others */
 board.onpointerdown=e=>{const h=e.target.closest('[data-h]'),pz=h?e.target.closest('.pz'):cvPick(e);
  if(!pz){nx.sel=null;draw();return}
  e.preventDefault();let i=+pz.dataset.i;
  if(h&&h.dataset.h==='del'){snap();nx.ps.splice(i,1);nx.sel=null;draw();board.focus();return}
  if(h){const p=nx.ps[i],[px,py,r]=pt(e);nd={pre:JSON.stringify(nx.ps),t:h.dataset.h,i,s0:p.s,r0:p.r,a0:Math.atan2((py-p.y)*r.height,(px-p.x)*r.width),d0:Math.hypot((px-p.x)*r.width,(py-p.y)*r.height)||1};return}
  const was=nx.sel===i,hs=cvHits(e).map(el=>+el.dataset.i);if(nx.sel!==i){nx.sel=i;draw()}
  try{board.setPointerCapture(e.pointerId)}catch(_){}
  const p=nx.ps[i],[px,py]=pt(e);nd={pre:JSON.stringify(nx.ps),t:'move',i,dx:px-p.x,dy:py-p.y,moved:false,x0:e.clientX,y0:e.clientY,was,hs}};
 const pick=e=>{let hit=null,near=null,nd2=1e9;$$('#cgrid .cf').forEach(b=>{const f=+b.dataset.f,m=NXA[f],r=b.getBoundingClientRect(),pad=8*r.width/m.w;if(!m||e.clientX<r.left-pad||e.clientX>=r.right+pad||e.clientY<r.top-pad||e.clientY>=r.bottom+pad)return;const px=Math.min(m.w-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*m.w))),py=Math.min(m.h-1,Math.max(0,Math.floor((e.clientY-r.top)/r.height*m.h))),inb=e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom;if(inb&&m.a[py*m.w+px]>40)hit=b;else if(m.b[py*m.w+px]>40){const dd=r.width*r.height;if(dd<nd2){nd2=dd;near=b}}});return hit||near};
 $('#cgrid').onpointermove=e=>{const h=pick(e);$$('#cgrid .cf').forEach(b=>b.classList.toggle('hov',b===h));$('#cgrid').style.cursor=h?'pointer':''};
 $('#cgrid').onpointerleave=()=>$$('#cgrid .cf').forEach(b=>b.classList.remove('hov'));
 $('#cgrid').onclick=e=>{if(e.detail===0){const b=e.target.closest('.cf');if(b)add(+b.dataset.f,50,50,true)}};
 $('#cgrid').onpointerdown=e=>{const b=pick(e);if(!b)return;e.preventDefault();nd={t:'new',f:+b.dataset.f,x0:e.clientX,y0:e.clientY,moved:false}};
 nx.move=e=>{if(!nd)return;
  if(nd.t==='new'){if(!nd.moved){if(Math.hypot(e.clientX-nd.x0,e.clientY-nd.y0)<8)return;nd.moved=true;nd.g=document.createElement('img');nd.g.src=FRAG[nd.f];nd.g.className='dragghost';document.body.appendChild(nd.g)}
   nd.g.style.left=e.clientX+'px';nd.g.style.top=e.clientY+'px';board.classList.toggle('over',inside(e,board));return}
  const p=nx.ps[nd.i],el=$(`#pzs .pz[data-i="${nd.i}"]`);if(!p||!el)return;const [px,py,r]=pt(e);
  if(nd.t==='move'){nd.moved=true;p.x=px-nd.dx;p.y=py-nd.dy;$('#coll').classList.toggle('drop',inside(e,$('#coll')))}
  if(nd.t==='rot'){p.r=Math.atan2((py-p.y)*r.height,(px-p.x)*r.width)*180/Math.PI+90}
  if(nd.t==='size'){/* one corner handle: drag out/in to resize, around to rotate */p.s=nd.s0*Math.hypot((px-p.x)*r.width,(py-p.y)*r.height)/nd.d0;p.r=nd.r0+(Math.atan2((py-p.y)*r.height,(px-p.x)*r.width)-nd.a0)*180/Math.PI}
  fitPiece(p);el.style.left=p.x+'%';el.style.top=p.y+'%';el.style.width=p.s+'%';el.style.setProperty('--r',p.r+'deg');
  $('#ro').innerHTML=`<b>${FN[p.f]}</b> · X ${Math.round(p.x)} · Y ${Math.round(p.y)} · ROT ${p.r}° · SIZE ${Math.round(p.s)}`};
 nx.up=e=>{if(!nd)return;const d=nd;nd=null;board.classList.remove('over');$('#coll').classList.remove('drop');if(d.t==='move'&&d.moved)sfx(inside(e,$('#coll'))&&!inside(e,board)?'pop':'place');
  if(d.t==='new'){if(d.g)d.g.remove();if(!d.moved){add(d.f,50+(Math.random()*30-15),50+(Math.random()*30-15),true);return}
   if(inside(e,board)){const [px,py]=pt(e);add(d.f,px,py)}return}
  if(d.pre&&d.pre!==JSON.stringify(nx.ps)){nx.hist=nx.hist||[];nx.hist.push(d.pre);nx.fut=[]}
  /* tapping the selected piece again without dragging picks the next piece underneath it, so covered pieces can still be reached */
  if(d.t==='move'&&d.was&&d.hs&&d.hs.length>1&&Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<6){const k=d.hs.indexOf(d.i);nx.ps[d.i]&&Object.assign(nx.ps[d.i],JSON.parse(d.pre)[d.i]);nx.sel=d.hs[(k+1)%d.hs.length];draw();return}
  if(d.t==='move'&&d.moved&&inside(e,$('#coll'))&&!inside(e,board)){if(!d.pre||d.pre===JSON.stringify(nx.ps))snap();nx.ps.splice(d.i,1);nx.sel=null}
  draw()};
 const nudge=fn=>{if(nx.sel==null)return;snap();fn(nx.ps[nx.sel]);draw()};
 $('#rotL').onclick=()=>nudge(p=>p.r-=15);$('#rotR').onclick=()=>nudge(p=>p.r+=15);
 $('#szD').onclick=()=>nudge(p=>p.s/=1.15);$('#szU').onclick=()=>nudge(p=>p.s*=1.15);
 $('#lyB').onclick=()=>layer(-1);$('#lyF').onclick=()=>layer(1);
 $('#rm').onclick=()=>{if(nx.sel==null)return;snap();nx.ps.splice(nx.sel,1);nx.sel=null;draw();board.focus()};
 $('#nxUndo').onclick=()=>{if(!(nx.hist&&nx.hist.length))return;nx.fut=nx.fut||[];nx.fut.push(JSON.stringify(nx.ps));restore(nx.hist.pop())};
 $('#nxRedo').onclick=()=>{if(!(nx.fut&&nx.fut.length))return;nx.hist=nx.hist||[];nx.hist.push(JSON.stringify(nx.ps));restore(nx.fut.pop())};
 $('#nxFront').onclick=()=>layer(1);
 $('#nxBack').onclick=()=>layer(-1);
 /* Place All: every fragment not yet on the canvas goes to its original spot, layered back to front like the key visual */
 $('#nxAll').onclick=()=>{const miss=NXLAY.filter(f=>!nx.ps.some(q=>q.f===f));if(!miss.length)return;snap();miss.forEach(f=>add(f,50,50,true,true));nx.sel=null;draw()};
 $('#rs').onclick=()=>{if(nx.ps.length)snap();nx.ps=newNx().ps;nx.sel=null;draw()};
 $('#cmpb').onclick=()=>nxCompare(false);
 $('#sb').onclick=()=>{S.planets.nexus=Object.assign({},S.planets.nexus,{pieces:JSON.parse(JSON.stringify(nx.ps))});delete S.planets.nexus.grid;save();nxReflect()};
 board.onkeydown=e=>{const k=e.key;
  if(k==='Tab')return;
  if(nx.sel==null){if(['Enter',' '].includes(k)&&e.target.closest('.pz')){nx.sel=+e.target.closest('.pz').dataset.i;draw();e.preventDefault()}return}
  const st=e.shiftKey?5:1,m={ArrowLeft:p=>p.x-=st,ArrowRight:p=>p.x+=st,ArrowUp:p=>p.y-=st,ArrowDown:p=>p.y+=st,r:p=>p.r+=15,R:p=>p.r-=15,'+':p=>p.s*=1.1,'=':p=>p.s*=1.1,'-':p=>p.s/=1.1};
  if(k==='['||k===']'){e.preventDefault();layer(k===']'?1:-1);return}
  if(m[k]){e.preventDefault();nudge(m[k]);const el=$(`#pzs .pz[data-i="${nx.sel}"]`);if(el)el.focus()}
  else if(k==='Delete'||k==='Backspace'){e.preventDefault();$('#rm').click()}
  else if(k==='Escape'){nx.sel=null;draw()}};
 board.addEventListener('focusin',e=>{const pz=e.target.closest('.pz');if(pz&&+pz.dataset.i!==nx.sel&&!nd){nx.sel=+pz.dataset.i;draw();const el=$(`#pzs .pz[data-i="${nx.sel}"]`);if(el)el.focus()}});
 draw();
};
function nxCompare(){
 $('#dlg').innerHTML=`<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="cmt"><div class="frame corners" style="--acc:#3fd8ff;max-width:860px">${tb('compare_signal.exe','NEXUS-01')}<h3 id="cmt">Compare your signal</h3>
 <div class="cmp"><div><span class="lbl">Original signal</span><div class="comp mini k43">${compHTML(ORIGINAL.map(p=>fitPiece({...p},4/3)))}</div></div><div><span class="lbl" style="color:#ff9ad5">Your recoded signal</span><div class="comp mini">${compHTML(nx.ps)}</div></div></div>
 <p class="note" style="margin-top:10px">Original: ${ORIGINAL.length} fragments · Yours: ${nx.ps.length} fragments.</p>
 <div class="row" style="justify-content:flex-end"><button class="btn ghost" id="cke">◀ Keep editing</button><button class="btn" id="csb" ${nx.ps.length?'':'disabled'}>Submit Signal ▶</button></div></div></div>`;
 $('#cke').focus();$('#cke').onclick=closeDlg;$('#csb').onclick=()=>{closeDlg();$('#sb').click()};
}
addEventListener('pointermove',e=>{if(nd&&nx.move)nx.move(e)},{passive:true});
addEventListener('pointerup',e=>{if(nd&&nx.up)nx.up(e)});
addEventListener('pointercancel',()=>{if(nd&&nd.g)nd.g.remove();nd=null;if(nx.draw&&$('#comp'))nx.draw()});

/* ARK: Memory Imprint. One screen (object, reasons, memory trace), then the imprint pop-up, the learning reveal and the achievement */
const newAk=()=>({o:null,c:[],t:''});
let ak=newAk();
/* memory depth glow, from the depth table: colour by connection, rings and particles grow with depth */
function glow(t,conn){
 const cols=conn.map(n=>CONN[n][0]);
 const aura=t===4?'<div class="aura gold"></div>':`<div class="aura ${t>=1?'pulse':''}" style="background:${cols.length>1?`conic-gradient(${cols.concat(cols[0]).join(',')})`:(cols[0]||'#ecebf5')};opacity:${t===0?.35:t===3?.95:.75}"></div>`;
 const rings=(t>=2?`<div class="ring" style="--rc:${t===4?'#ffd56b':cols[0]}"></div>`:'')+(t>=3?`<div class="ring r2" style="--rc:${t===4?'#ff9ad5':cols[1]}"></div>`:'')+(t===4?`<div class="ring r3" style="--rc:#8fe9ff"></div>`:'');
 const n=[0,6,8,12,16][t];let pts='';
 for(let i=0;i<n;i++){const nm=conn[i%conn.length];pts+=`<span class="pt" style="--sc:${t===4?['#ffd56b','#ff9ad5','#8fe9ff'][i%3]:CONN[nm][0]};left:${6+((i*37)%88)}%;top:${4+((i*53)%88)}%;animation-delay:${-i*.37}s">${t===4?'✦':CONN[nm][2]}</span>`}
 return aura+rings+pts}
const meaning=(t,conn)=>t===1?CONN[conn[0]][1]:TIERS[t][2];
const tierCol=(t,conn)=>t===1?CONN[conn[0]][0]:TIERS[t][1];
/* glow colours used when the sticker is drawn on the card */
const akGlowCols=(t,conn)=>t===0?['rgba(255,255,255,.75)']:t===4?['#ffd56b','#ff9ad5','#8fe9ff']:conn.map(n=>CONN[n][0]);
const AKST=[[82,259,417],[527,265,430],[984,248,393],[1406,241,431]];/* sticker left, top, width on the 1920 stage */
R['ark-play']=()=>{if(!S.id){go('register');return ''}setAcc('#ffb534','#ff8a4c');const p=P.ark;
 return `<div class="cstage fade" id="cstage"><div class="console nxp nxa akp aka" id="console">
 <div class="stars nstars" aria-hidden="true"></div>
 <p class="nxa-id"><span>${p.id}</span><span>${p.name.toUpperCase()}</span></p>
 <h1 class="nxa-h1">Memory Imprint</h1>
 <button class="npill nxa-hub" onclick="location.hash='ark'"><small>◀</small> Back</button>
 <p class="aka-q q1" id="akq1">01 Choose one physical object you would preserve.</p>
 <div class="aka-objs" role="radiogroup" aria-labelledby="akq1">${OBJ.map((o,i)=>`<button class="aka-o ${ak.o===i?'on':''}" data-o="${i}" role="radio" aria-checked="${ak.o===i}" aria-label="${o[0]}" style="left:${AKST[i][0]}px;top:${AKST[i][1]}px;width:${AKST[i][2]}px"><img src="${o[1]}" alt="" draggable="false"></button>`).join('')}</div>
 <p class="aka-q q2" id="akq2">02 Why do you want to preserve this object?</p><p class="aka-n n2">(can select more than one)</p>
 <div class="aka-cs" role="group" aria-labelledby="akq2">${Object.keys(CONN).map((n,j)=>`<button class="npill aka-c ${ak.c.includes(n)?'on':''}" data-n="${n}" aria-pressed="${ak.c.includes(n)}" style="left:${j%2?352:50}px;top:${j<2?751:841}px;--c:${CONN[n][0]}">${n}</button>`).join('')}</div>
 <p class="aka-q q3"><label for="tr">03 Add one memory trace</label></p><p class="aka-n n3">What makes this object worth preserving to you?</p>
 <div class="aka-in"><input type="text" id="tr" maxlength="40" placeholder="Exp: Family, Favorite Song, Birthday, First Trip..." value="${esc(ak.t)}" autocomplete="off"></div>
 <p class="aka-max">Maximum 40 characters</p>
 <button class="nstart aka-nx" id="nxt" ${ak.o==null?'disabled':''}>NEXT <small>▶</small></button>
 </div></div>`};
R['ark-play'].on=()=>{fitConsole();
 const ok=()=>{$('#nxt').disabled=ak.o==null};
 $$('#app [data-o]').forEach(b=>b.onclick=()=>{ak.o=+b.dataset.o;$$('#app [data-o]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)});ok()});
 $$('#app [data-n]').forEach(b=>b.onclick=()=>{const n=b.dataset.n;ak.c=ak.c.includes(n)?ak.c.filter(x=>x!==n):ak.c.concat(n);b.classList.toggle('on',ak.c.includes(n));b.setAttribute('aria-pressed',ak.c.includes(n))});
 const tr=$('#tr');tr.oninput=e=>{ak.t=e.target.value};
 $('#nxt').onclick=()=>{if(ak.o==null)return;S.planets.ark=Object.assign({},S.planets.ark,{object:ak.o,conn:Object.keys(CONN).filter(n=>ak.c.includes(n)),trace:ak.t.trim(),tier:arkTier(ak.c,ak.t)});save();akImprint()};
};
/* pop-up: your object has been imprinted (610 x 670) */
function akImprint(){sfx('open');const a=S.planets.ark||{},o=OBJ[a.object],t=a.tier,c=a.conn||[];
 $('#dlg').innerHTML=`<div class="dialog nxr-d" role="dialog" aria-modal="true" aria-labelledby="akih"><div class="aki" id="aki">
 <h3 class="aki-h" id="akih">Your object has been imprinted</h3>
 <div class="stage aki-st">${glow(t,c)}<img src="${o[1]}" alt="${o[0]}" draggable="false"></div>
 <p class="aki-l">Memory Depth</p><span class="aki-t" style="--tcol:${tierCol(t,c)};box-shadow:${akGlowCols(t,c).map(g=>`0 0 8px color-mix(in srgb,${g} 55%,transparent)`).join(',')};text-shadow:none">${TIERS[t][0]}</span>
 <p class="aki-m" style="font-size:${Math.min(21,530/(meaning(t,c).length*.61)).toFixed(1)}px">${meaning(t,c)}</p>
 <button class="aki-bk" id="akibk">Back</button><button class="aki-go" id="akigo">NEXT <small>▶</small></button></div></div>`;
 dlgFit('#aki',610,670);
 $('#akibk').onclick=()=>{closeDlg();const n=$('#nxt');if(n)n.focus()};
 $('#akigo').onclick=()=>akReveal();$('#akigo').focus()}
const akData=()=>{const a=S.planets.ark||{};return {k:'ark',v2:1,n:S.name||'',i:S.id||'',o:a.object??0,c:a.conn||[],t:a.trace||''}};
/* the learning reveal card, 1268 x 572 like NEXUS. save=true is the downloaded image: no QR, no buttons */
const mixW=(h,f)=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=v=>Math.round(v+(255-v)*f);return `rgb(${m(r)},${m(g)},${m(b)})`};
async function akSheet(d,save,K=2,live=false){/* live: the sticker and its depth glow are shown as page elements on top, the same as the imprint pop-up */await document.fonts.ready;const W=1268,H=572,cv=document.createElement('canvas');cv.width=W*K;cv.height=H*K;const c=cv.getContext('2d');c.scale(K,K);
 const o=OBJ[d.o]||OBJ[0],conn=(d.c||[]).filter(n=>CONN[n]),t=arkTier(conn,d.t||''),cols=akGlowCols(t,conn),INK='#2b2147',SUB='#4a3a52',M='"Space Mono", monospace';
 const bg=c.createLinearGradient(0,0,W,H*1.25);bg.addColorStop(0,'#ffe1b3');bg.addColorStop(.3,'#c9b29b');bg.addColorStop(.52,'#8e8080');bg.addColorStop(.76,'#4e4862');bg.addColorStop(1,'#1b1c4b');c.fillStyle=bg;if(save)c.fillRect(0,0,W,H);else{c.beginPath();c.roundRect(0,0,W,H,10);c.fill()}
 const pill=(x,y,w,h,txt,o2)=>{c.save();c.beginPath();c.roundRect(x,y,w,h,h/2);if(o2.fill){const g=c.createRadialGradient(x+w/2,y+h/2,0,x+w/2,y+h/2,w/2);g.addColorStop(0,o2.fill[0]);g.addColorStop(1,o2.fill[1]);c.fillStyle=g;c.fill()}if(o2.glow)for(const col of o2.glow){c.shadowColor=col;c.shadowBlur=10;c.strokeStyle=o2.line;c.lineWidth=1.5;c.stroke()}c.shadowBlur=0;c.strokeStyle=o2.line;c.lineWidth=1.5;c.stroke();c.fillStyle=o2.ink;c.font=`700 ${o2.fs||17}px ${M}`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,x+w/2,y+h/2+1);c.restore()};
 /* left: object */
 c.fillStyle='#1b1c4b';c.font='500 15px "Space Grotesk", sans-serif';c.fillText(P.ark.id,24.5,44);c.fillText(P.ark.name.toUpperCase(),116.5,44);
 c.font=`italic 700 36px ${M}`;if('letterSpacing' in c)c.letterSpacing='2px';const tg=c.createLinearGradient(0,52,0,84);tg.addColorStop(0,'#fff3d6');tg.addColorStop(1,'#ffe29b');c.fillStyle=tg;c.save();c.shadowColor='rgba(90,60,20,.35)';c.shadowBlur=6;c.fillText('MEMORY IMPRINT',24.5,83);c.restore();if('letterSpacing' in c)c.letterSpacing='0px';
 c.fillStyle='#fff';c.save();c.shadowColor='rgba(90,60,20,.35)';c.shadowBlur=5;c.font=`700 17.5px ${M}`;c.fillText(`You have preserved ${o[0].toLowerCase()}.`,24.5,115.5);c.restore();
 c.fillStyle=SUB;c.font=`400 15px ${M}`;c.fillText('Connected to',24.5,153);
 Object.keys(CONN).forEach((n,j)=>{const on=conn.includes(n),y=[172.5,220.5,268.5,316][j];c.save();c.globalAlpha=on?1:.2;pill(24.5,y,148,36,n,on?{fill:[mixW(CONN[n][0],.55),CONN[n][0]],line:CONN[n][0],ink:INK,glow:[CONN[n][0]]}:{line:INK,ink:INK});c.restore()});
 const im=live?null:await nxImg(o[1]);if(im){const bw=285,bh=240,sc=Math.min(bw/im.width,bh/im.height),w=im.width*sc,h=im.height*sc,x=411-w/2,y=252-h/2;
  for(const col of cols){c.save();c.shadowColor=col;c.shadowBlur=t===4?30:t===0?14:22;c.drawImage(im,x,y,w,h);c.restore()}c.drawImage(im,x,y,w,h)}
 c.fillStyle=SUB;c.font=`400 15px ${M}`;c.fillText('Memory Trace',29.5,410);c.fillText('Memory Depth',318.5,410);
 c.fillStyle=INK;c.font=`700 17.5px ${M}`;{const tr=d.t||'—';let y=438.5;const ws=tr.split(' ');let line='',n=0;for(const wd of ws){const tt=line?line+' '+wd:wd;if(c.measureText(tt).width>262&&line){if(n===1){line+='…';break}c.fillText(line,29.5,y);y+=27;n++;line=wd}else line=tt}if(line)c.fillText(line,29.5,y)}
 c.save();c.font=`700 18px ${M}`;const dw=Math.max(136,c.measureText(TIERS[t][0]).width+40);c.restore();pill(318.5,426.5,dw,36,TIERS[t][0],{line:'#fff',ink:'#fff',glow:cols,fs:18});
 c.fillStyle=INK;c.fillRect(28.5,496,591,1);
 c.font=`700 17.5px ${M}`;c.textAlign='center';c.fillText(meaning(t,conn),324,531);c.textAlign='left';
 /* right: before, learning reveal, takeaway, researcher */
 const X=649.5;c.fillStyle='#fff';c.font=`700 17.5px ${M}`;c.fillText(o[0],X,48);c.font=`400 15px ${M}`;c.fillText('Before',X,76);c.fillText('Function: '+o[2],X,98.5);
 c.fillStyle='#ffd879';c.fillRect(X,132,591,1);c.fillRect(X,313.5,591,1);c.fillStyle='#fff';
 c.font=`400 15px ${M}`;c.fillText('Learning Reveal  |  Research Finding '+P.ark.fnum,X,172);c.font=`700 18px ${M}`;wrap(c,P.ark.finding,X,204.5,595,26.5);
 c.font=`400 15px ${M}`;c.fillText('Takeaway',X,353.5);c.font=`700 18px ${M}`;c.fillText(P.ark.take,X,386.5);
 c.font=`400 15px ${M}`;c.fillText('Researcher Name: '+(d.n||''),X,426);c.fillText('Researcher ID: '+(d.i||''),X,448);
 if(!save){c.font=`400 11.5px ${M}`;c.fillText('Click the QR code and',973,460.5);c.fillText('scan to save your image.',973,478.5)}
 return cv}
async function akReveal(){const d=akData(),url=shareURL(d),fname=`orbit-of-culture-memory-imprint-${(S.id||'researcher').toLowerCase()}.png`,o=OBJ[d.o],t=arkTier(d.c,d.t);
 $('#dlg').innerHTML=`<div class="dialog nxr-d" role="dialog" aria-modal="true" aria-labelledby="akvh"><div class="nxv akv" id="akv">
  <canvas class="nxv-cv" id="akvc" aria-hidden="true"></canvas><div class="stage aki-st akv-st" aria-hidden="true">${glow(t,d.c)}<img src="${o[1]}" alt="" draggable="false"></div>
  <div class="nxv-sr" id="akvh"><p>Memory Imprint. You have preserved your ${esc(o[0].toLowerCase())}. Before: function, ${esc(o[2])}. After: connected to ${esc(d.c.join(', ')||'function only')}. Memory trace: ${esc(d.t||'none')}. Memory Depth: ${TIERS[t][0]}. Researcher Name: ${esc(d.n)}. Researcher ID: ${esc(d.i)}.</p><p>Learning Reveal, Research Finding ${P.ark.fnum}: ${esc(P.ark.finding)}</p><p>Takeaway: ${esc(P.ark.take)}</p></div>
  <button class="nxv-qr" id="akvqr" aria-label="Show the QR code bigger to scan"></button>
  <button class="nxv-sv" id="akvsv">Save My Memory Imprint</button><button class="nxv-go" id="akvgo">Continue <small>▶</small></button></div></div>`;
 dlgFit('#akv',1268,572,1.375);
 const qrCv=(cell,m=0)=>{try{const q=qrcode(0,'L');q.addData(url,'Byte');q.make();const n=q.getModuleCount(),c=document.createElement('canvas');c.width=c.height=(n+m*2)*cell;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+m)*cell,(r+m)*cell,cell,cell);c.setAttribute('role','img');c.setAttribute('aria-label','QR code to save your memory imprint');return c}catch(e){const s=document.createElement('span');s.textContent='QR unavailable';s.style.cssText='font:400 9px/1.2 var(--m);color:#1b1c4b;text-align:center';return s}};
 $('#akvqr').appendChild(qrCv(4));
 $('#akvqr').onclick=()=>{const b=document.createElement('div');b.className='nxv-big akv-big';b.setAttribute('role','dialog');b.setAttribute('aria-label','QR code');b.innerHTML=`<div class="nxv-bq"><div class="nxv-bqc"></div><p>Scan with your phone camera to save your memory imprint.</p><button class="nxv-bx" aria-label="Close">✕</button></div>`;b.querySelector('.nxv-bqc').appendChild(qrCv(8,2));$('#akv').appendChild(b);const x=b.querySelector('.nxv-bx');x.focus();b.onclick=e=>{if(e.target===b||e.target===x){b.remove();$('#akvqr').focus()}}};
 $('#akvgo').onclick=()=>achievement('ark');$('#akvgo').focus();
 const sv=$('#akvsv');sv.disabled=true;
 const show=await akSheet(d,false,sheetK('#akv'),true);const el=$('#akvc');if(!el)return;el.width=show.width;el.height=show.height;el.getContext('2d').drawImage(show,0,0);
 const img=await akSheet(d,true),blob=await new Promise(r=>img.toBlob(r,'image/png'));sv.disabled=false;sv.onclick=async()=>{sv.disabled=true;const ok=await saveImage(img,fname,blob);sv.disabled=false;sv.textContent=ok?'Saved \u2713':'Save My Memory Imprint';if(ok)setTimeout(()=>{if(document.body.contains(sv))sv.textContent='Save My Memory Imprint'},2500)}}

/* TACT: Leave Your Trace. Pick 3 of the 11 stamps, stamp the postcard front, choose a postage stamp and write a note on the back */
const TC_MAX=40,MW=19.9;/* max marks on one postcard · base mark width in % of postcard width */
const WKEY='orbit-of-culture:wall';
const wallGet=()=>{try{return JSON.parse(localStorage.getItem(WKEY))||[]}catch(e){return []}};
const wallPut=w=>{try{localStorage.setItem(WKEY,JSON.stringify(w.slice(0,24)))}catch(e){}};
let tc={pick:[],act:null,marks:[],ms:null,ps:null,note:''},td=null;
const newTc=()=>({pick:[],act:null,marks:[],ms:null,ps:null,note:'',rot:0,bmarks:[],hist:[],pend:null});
const TPS=['a/tc2/ps0.webp','a/tc2/ps1.webp','a/tc2/ps2.webp'],TPSN=['NEXUS-01','ARK-02','TACT-03'];/* postage stamps for the back */
/* panel spots on the 1920 stage: centre x, centre y */
const TSP=[[1157.8,97],[1249.2,97],[1340.8,97],[1432.2,97],[1523.8,97],[1615.2,97],[1166.9,166],[1276.7,166],[1386.5,166],[1496.3,166],[1606.1,166]],TSBW=[52.1,68,68,68,68,68,68,60.8,68,68,61.5];
const tw=s=>MW*(TSW[s]||150)/150;/* mark width in %, keeping the stamps' sizes relative to each other */
const marksHTML=(ms,sel)=>ms.map((m,i)=>`<div class="mark ${sel===i?'sel':''}" data-i="${i}" style="left:${m.x}%;top:${m.y}%;width:${tw(m.s)}%;--r:${m.r}deg;z-index:${i+1}" ${sel!==undefined?`role="button" tabindex="-1" aria-label="${STN[m.s]} stamp${sel===i?', selected':''}"`:''}><img src="${STAMPS[m.s]}" alt="" draggable="false"></div>`).join('');
const tactMini=(m,w)=>`<div class="pmini" style="width:${w}"><img src="a/tc2/front.webp?v=3" alt=""><div class="mz">${marksHTML((m||[]).map(z=>Array.isArray(z)?{s:z[0],x:z[1],y:z[2],r:z[3]}:z))}</div></div>`;
R['tact-play']=()=>{if(!S.id){go('register');return ''}setAcc('#ff5cb8','#d94bd6');tc=newTc();const p=P.tact;
 return `<div class="cstage fade" id="cstage"><div class="console nxp nxa tcp tca" id="console">
 <div class="stars nstars" aria-hidden="true"></div>
 <p class="nxa-id"><span>${p.id}</span><span>${p.name.toUpperCase()}</span></p>
 <h1 class="nxa-h1">Leave Your Trace</h1>
 <p class="nxa-desc">Choose your three stamps design. Create your own postcard using only the three stamps you selected.</p>
 <button class="npill nxa-hub" onclick="location.hash='tact'"><small>◀</small> Back</button>
 <p class="tca-sl" id="tcsl">Stamps:</p>
 <div class="tca-panel" aria-hidden="true"></div>
 <div class="tca-st" id="stl" role="group" aria-labelledby="tcsl">${STAMPS.map((s,j)=>`<button class="stp" data-s="${j}" aria-pressed="false" aria-label="${STN[j]}" style="left:${TSP[j][0]}px;top:${TSP[j][1]}px;width:${TSBW[j]}px"><img src="${s}" alt="" draggable="false"><span class="pk"></span></button>`).join('')}</div>
 <div class="tca-f"><img src="a/tc2/front.webp?v=3" alt="Postcard front" draggable="false"><div class="zone full" id="zone" tabindex="0" aria-label="Postcard front. Choose a stamp, then click to stamp. R rotates, Enter stamps."><div id="mks"></div></div></div>
 <div class="tca-b"><img src="a/tc2/back.webp?v=3" alt="Postcard back" draggable="false">
  <div class="zone zb" id="zoneb" tabindex="0" aria-label="Postcard back. Choose a stamp, then click to stamp. R rotates."></div><div class="bmk" id="bmks" aria-hidden="true"></div>
  <button class="tca-ps" id="tcps" aria-label="Pick a postage stamp"><span>Click to<br>pick stamp</span></button>
  <div class="tca-pk" id="tcpk" hidden role="dialog" aria-label="Pick a postage stamp">${TPS.map((s,k)=>`<button data-ps="${k}" aria-label="${TPSN[k]} postage stamp"><img src="${s}" alt="" draggable="false"></button>`).join('')}</div>
  <textarea class="tca-nt" id="tcnt" maxlength="110" rows="5" placeholder="Write something for yourself" aria-label="Write something for yourself"></textarea></div>
 <p class="tca-ct" id="ct" aria-live="polite">Stamps Selected: 0/3</p><p class="tca-tip" id="tn" aria-live="polite"></p>
 <button class="nstart tca-fin" id="dn" disabled>FINISH <small>▶</small></button>
 </div></div>`};
R['tact-play'].on=()=>{fitConsole();
 const zone=$('#zone');
 const tip=t=>{$('#tn').textContent=t};
 const draw=()=>{const n=tc.pick.length;
  $('#ct').textContent=`Stamps Selected: ${n}/3`;
  $$('#stl .stp').forEach(b=>{const s=+b.dataset.s,k=tc.pick.indexOf(s);b.classList.toggle('sel',k>=0);b.classList.toggle('act',tc.act===s);b.setAttribute('aria-pressed',k>=0);b.querySelector('.pk').textContent=k>=0?k+1:'';b.classList.toggle('off',k<0&&n>=3)});
  $('#mks').innerHTML=marksHTML(tc.marks);$('#bmks').innerHTML=marksHTML(tc.bmarks);
  $('#dn').disabled=!tc.marks.length&&!tc.bmarks.length;$('#zoneb').classList.toggle('ready',tc.act!=null);if(tc.ghost)tc.ghost();
  zone.classList.toggle('ready',tc.act!=null);
  if(!$('#tn').dataset.keep)tip(tc.act==null?(n<3?`Pick ${3-n} more stamp${3-n>1?'s':''} from the Stamps box.`:'Pick one of your three stamps to keep stamping.'):`${STN[tc.act]} is ready. ${touch?'Tap':'Click'} the front or back of the postcard to place it.${n<3?` You can pick ${3-n} more.`:''}`);
  delete $('#tn').dataset.keep};
 tc.draw=draw;
 const say=t=>{$('#tn').dataset.keep=1;tip(t)};
 $('#stl').onclick=e=>{const b=e.target.closest('.stp');if(!b)return;const s=+b.dataset.s,k=tc.pick.indexOf(s);
  if(k>=0){if(tc.act!==s){tc.act=s;draw();return}if(tc.marks.some(m=>m.s===s)||tc.bmarks.some(m=>m.s===s)){say(`${STN[s]} is already on your postcard, so it stays in your three.`);draw();return}tc.pick.splice(k,1);tc.act=tc.pick[tc.pick.length-1]??null;draw();return}
  if(tc.pick.length>=3){say('You already have three stamps. Click one of them again to swap it out.');draw();return}tc.pick.push(s);tc.act=s;draw()};
 /* a real rubber stamp: its outline follows the pointer, it can be turned before stamping, and once stamped it stays (fixed size, newer ink covers older ink). Works on the front and on the back. */
 const sides={f:{zone,arr:'marks'},b:{zone:$('#zoneb'),arr:'bmarks'}};
 const ghs=[];
 /* step 1: click the postcard to place the stamp (it waits there as an outline with a rotate handle)
    step 2: drag the handle (or scroll / press R) to turn it; click somewhere else to move it
    step 3: click the waiting stamp again to press it down */
 for(const [k,sd] of Object.entries(sides)){const z=sd.zone,gh=document.createElement('div');gh.className='ghost';gh.hidden=true;(k==='b'?$('#bmks').parentNode:z).appendChild(gh);
  const pt=e=>{const r=z.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
  const ghost=()=>{const p=tc.pend&&tc.pend.k===k?tc.pend:null;if(tc.act==null||!p){gh.hidden=true;return}gh.hidden=false;gh.style.left=p.x+'%';gh.style.top=p.y+'%';gh.style.width=tw(tc.act)+'%';gh.style.setProperty('--r',tc.rot+'deg');
   if(gh.dataset.s!=String(tc.act)){gh.dataset.s=tc.act;gh.innerHTML=`<img src="${STAMPS[tc.act]}" alt="" draggable="false"><span class="g-rot" title="Drag to rotate" aria-hidden="true"><em>Rotate</em></span><span class="g-del" title="Cancel this stamp" aria-hidden="true"></span>`;gh.setAttribute('role','button');gh.setAttribute('aria-label',`${STN[tc.act]} stamp, placed. Click to stamp it.`)}};
  ghs.push(ghost);
  const hv=document.createElement('div');hv.className='hov';hv.hidden=true;hv.setAttribute('aria-hidden','true');(k==='b'?$('#bmks').parentNode:z).appendChild(hv);
  const hover=e=>{if(tc.act==null||tc.pend||e.pointerType==='touch'||e.target.closest('textarea,button,.tca-pk,.ghost')||tc[sd.arr].length>=TC_MAX){hv.hidden=true;return}
   if(hv.dataset.s!=String(tc.act)){hv.dataset.s=tc.act;hv.innerHTML=`<img src="${STAMPS[tc.act]}" alt="" draggable="false">`}
   const [x,y]=pt(e);hv.style.left=clampN(x,0,100)+'%';hv.style.top=clampN(y,0,100)+'%';hv.style.width=tw(tc.act)+'%';hv.hidden=false};
  z.addEventListener('pointermove',hover);z.addEventListener('pointerleave',()=>{hv.hidden=true});
  const need=()=>{if(tc.act==null){say(tc.pick.length<3?'Pick three stamps from the Stamps box first.':'Pick one of your three stamps first.');draw();return false}
   if(tc[sd.arr].length>=TC_MAX){say(`This side holds up to ${TC_MAX} stamps.`);draw();return false}return true};
  const place=(x,y)=>{if(!need())return;hv.hidden=true;sfx('place');tc.pend={k,x:clampN(x,0,100),y:clampN(y,0,100)};say(`Placed. Drag the arrow to rotate, click × to cancel, or click the stamp again to stamp it.`);draw()};
  const stamp=()=>{const p=tc.pend;if(!p||p.k!==k||!need())return;sfx('stamp');tc[sd.arr].push({s:tc.act,x:p.x,y:p.y,r:tc.rot});tc.hist.push(k);tc.pend=null;tc.rot=0;say('Stamped! Click the postcard to place the next one.');draw();
   const el=$(`#${k==='b'?'bmks':'mks'} .mark[data-i="${tc[sd.arr].length-1}"]`);if(el)el.classList.add('thunk')};
  let rd=null;
  gh.onpointerdown=e=>{e.preventDefault();e.stopPropagation();
   if(e.target.closest('.g-del')){sfx('pop');tc.pend=null;tc.rot=0;say('Cancelled. Click the postcard to place a stamp.');draw();return}
   if(e.target.closest('.g-rot')){const r=gh.getBoundingClientRect();rd={cx:r.left+r.width/2,cy:r.top+r.height/2,id:e.pointerId};gh.setPointerCapture(e.pointerId);gh.classList.add('turning');return}
   stamp()};
  gh.onpointermove=e=>{if(!rd||e.pointerId!==rd.id)return;const ang=Math.atan2(e.clientY-rd.cy,e.clientX-rd.cx)*180/Math.PI+90;tc.rot=((Math.round(ang)%360)+360)%360;ghost()};
  gh.onpointerup=gh.onpointercancel=e=>{if(!rd)return;rd=null;gh.classList.remove('turning');say(`Turned to ${tc.rot}°. Click the stamp to stamp it.`);draw()};
  z.onwheel=e=>{if(!tc.pend||tc.pend.k!==k)return;e.preventDefault();turn(e.deltaY>0?15:-15)};
  z.onpointerdown=e=>{if(e.target.closest('textarea,button,.tca-pk,.ghost'))return;e.preventDefault();const [x,y]=pt(e);place(x,y)};
  z.onkeydown=e=>{if(e.target!==z)return;const q=e.key;if(q==='r'||q==='ArrowRight'){e.preventDefault();turn(15)}else if(q==='R'||q==='ArrowLeft'){e.preventDefault();turn(-15)}else if(q==='Enter'||q===' '){e.preventDefault();if(tc.pend&&tc.pend.k===k)stamp();else place(50,50)}else if(q==='Escape'||q==='Delete'||q==='Backspace'){if(tc.pend){e.preventDefault();tc.pend=null;tc.rot=0;say('Cancelled.');draw()}}}}
 tc.ghost=()=>ghs.forEach(f=>f());
 const turn=d=>{if(tc.act==null||!tc.pend){say('Click the postcard to place a stamp first, then turn it.');draw();return}tc.rot=((tc.rot+d)%360+360)%360;tc.ghost();say(`Turned to ${tc.rot}°. Click the stamp to stamp it.`);draw()};
  tc.undo=()=>{const k=tc.hist.pop();if(!k)return;sfx('pop');tc[sides[k].arr].pop();say('Last stamp removed.');draw()};
 addEventListener('keydown',function u(e){if(!document.body.contains(zone)){removeEventListener('keydown',u);return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.target.closest('textarea')){e.preventDefault();tc.undo&&tc.undo()}else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.key==='r'||e.key==='R')&&!e.target.closest('textarea,input,.zone,.zb')&&tc.pend){e.preventDefault();turn(e.key==='R'?-15:15)}});
 /* back: postage stamp and note */
 const pk=$('#tcpk'),psb=$('#tcps');
 const showPs=()=>{psb.innerHTML=tc.ps==null?'<span>Click to<br>pick stamp</span>':`<img src="${TPS[tc.ps]}" alt="" draggable="false">`;psb.classList.toggle('on',tc.ps!=null);psb.setAttribute('aria-label',tc.ps==null?'Pick a postage stamp':`Postage stamp: ${TPSN[tc.ps]}. Click to change`)};
 psb.onclick=()=>{pk.hidden=!pk.hidden;if(!pk.hidden)pk.querySelector('button').focus()};
 pk.onclick=e=>{const b=e.target.closest('[data-ps]');if(!b)return;tc.ps=+b.dataset.ps;pk.hidden=true;showPs();psb.focus()};
 $('#tcnt').oninput=e=>{tc.note=e.target.value};
 $('#dn').onclick=()=>{if(!tc.marks.length&&!tc.bmarks.length)return;S.planets.tact=Object.assign({},S.planets.tact,{picks:tc.pick.slice(),marks:tc.marks.map(m=>({...m})),bmarks:tc.bmarks.map(m=>({...m})),ps:tc.ps,note:tc.note.trim()});delete S.planets.tact.pinned;save();tcReflect()};
 draw();
};
/* postcards drawn on a canvas (pop-up, reveal and saved image) */
async function tcFront(c,x,y,w,marks){const h=w*1144/1716,im=await nxImg('a/tc2/front.webp?v=3');if(im)c.drawImage(im,x,y,w,h);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(const m of marks||[]){const s=await nxImg(STAMPS[m.s]);if(!s)continue;const mw=w*tw(m.s)/100,mh=mw*s.height/s.width;c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.92;c.translate(x+w*m.x/100,y+h*m.y/100);c.rotate((m.r||0)*Math.PI/180);c.drawImage(s,-mw/2,-mh/2,mw,mh);c.restore()}c.restore();return h}
async function tcBack(c,x,y,w,ps,note,bm){const u=w/858,h=570*u,im=await nxImg('a/tc2/back.webp?v=3');if(im)c.drawImage(im,x,y,w,h);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(const m of bm||[]){const s=await nxImg(STAMPS[m.s]);if(!s)continue;const mw=w*tw(m.s)/100,mh=mw*s.height/s.width;c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.92;c.translate(x+w*m.x/100,y+h*m.y/100);c.rotate((m.r||0)*Math.PI/180);c.drawImage(s,-mw/2,-mh/2,mw,mh);c.restore()}c.restore();
 if(ps!=null){const s=await nxImg(TPS[ps]);if(s)c.drawImage(s,x+676*u,y+85*u,124.4*u,141.6*u)}
 if(note){c.save();c.fillStyle='#6b4a7a';c.font=`italic 400 ${17*u}px "Space Mono", monospace`;const ws=String(note).split(/\s+/);let line='',ly=y+(273.5-12)*u,n=0;const mx=331*u;
  for(const wd of ws){const t=line?line+' '+wd:wd;if(c.measureText(t).width>mx&&line){c.fillText(line,x+478*u,ly);ly+=46.2*u;line=wd;if(++n>=5){line='';break}}else line=t}if(line&&n<5)c.fillText(line,x+478*u,ly);c.restore()}
 return h}
const TRD=['The limitation made you think before acting and\ngive more attention to each decision.','The limitation encouraged you to explore different\npossibilities within a restricted set of actions.','Even when a limitation feels small, each physical\naction still becomes part of the final result.'];
const TRO=['I planned each mark carefully','I experimented with the limited choices','The limitation did not affect me much'];
const TFIND='Limitations, manual actions, and physical\ndecisions can shape how we make and\nexperience the final outcome.';
/* reflection pop-up, 882 x 636 */
function tcReflect(){const n=S.planets.tact||{},sel=n.reflection;
 $('#dlg').innerHTML=`<div class="dialog nxr-d" role="dialog" aria-modal="true" aria-labelledby="tcrq"><div class="tcr" id="tcr">
 <button class="tcr-bk" id="tcrbk">Back</button>
 <canvas class="tcr-cv" id="tcrc" width="1624" height="528" role="img" aria-label="Your postcard, front and back"></canvas>
 <p class="tcr-t">Reflection Question</p><h3 class="tcr-q" id="tcrq">How did the three-mark limit affect the way you created?</h3>
 <div class="tcr-opts" role="radiogroup" aria-labelledby="tcrq">${TRO.map((o,j)=>`<button class="tcr-op ${sel===j?'on':''}" role="radio" aria-checked="${sel===j}" data-r="${j}"><i aria-hidden="true"></i>${o}</button>`).join('')}</div>
 <button class="tcr-go" id="tcrgo" ${sel==null?'disabled':''}>Learning Reveal <small>▶</small></button></div></div>`;
 dlgFit('#tcr',882,636);
 (async()=>{const c=$('#tcrc').getContext('2d'),K=2;c.scale(K,K);c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=8;c.fillStyle='#fff';c.fillRect(0,0,396,263.7);c.fillRect(415.4,0,396,263.7);c.restore();
  await tcFront(c,3.5,3.5,389,n.marks);await tcBack(c,415.4,0,396,n.ps,n.note,n.bmarks)})();
 $$('#tcr [data-r]').forEach(b=>b.onclick=()=>{S.planets.tact=Object.assign({},S.planets.tact,{reflection:+b.dataset.r});save();$$('#tcr [data-r]').forEach(o=>{const on=o===b;o.classList.toggle('on',on);o.setAttribute('aria-checked',on)});$('#tcrgo').disabled=false});
 $('#tcrbk').onclick=()=>{closeDlg();const d=$('#dn');if(d)d.focus()};
 $('#tcrgo').onclick=()=>{if((S.planets.tact||{}).reflection!=null)tcReveal()};
 const f=$('#tcr .tcr-op.on')||$('#tcr .tcr-op');if(f)f.focus()}
const tcData=()=>{const a=S.planets.tact||{};return {k:'tact',v2:1,n:S.name||'',i:S.id||'',r:a.reflection??0,ps:a.ps??null,t:a.note||'',m:(a.marks||[]).map(m=>[m.s,Math.round(m.x*10)/10,Math.round(m.y*10)/10,Math.round(m.r)]),b:(a.bmarks||[]).map(m=>[m.s,Math.round(m.x*10)/10,Math.round(m.y*10)/10,Math.round(m.r)])}};
/* learning reveal card, 1054 x 572 */
async function tcSheet(d,save,K=2){await document.fonts.ready;const W=1054,H=572,cv=document.createElement('canvas');cv.width=W*K;cv.height=H*K;const c=cv.getContext('2d');c.scale(K,K);const M='"Space Mono", monospace';
 const bg=c.createLinearGradient(0,0,W,H*1.25);bg.addColorStop(0,'#ffd2f0');bg.addColorStop(.3,'#c9a8cc');bg.addColorStop(.55,'#8a7499');bg.addColorStop(.8,'#4f4672');bg.addColorStop(1,'#1b1c4b');c.fillStyle=bg;if(save)c.fillRect(0,0,W,H);else{c.beginPath();c.roundRect(0,0,W,H,10);c.fill()}
 const marks=(d.m||[]).map(z=>({s:z[0],x:z[1],y:z[2],r:z[3]})).filter(m=>STAMPS[m.s]);
 c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=8;c.fillStyle='#fff';c.fillRect(28.9,28.9,374.8,249.6);c.fillRect(28.9,295.2,374.8,249.6);c.restore();
 await tcFront(c,32.4,32.4,367.8,marks);await tcBack(c,28.9,295.2,374.8,d.ps,d.t,(d.b||[]).map(z=>({s:z[0],x:z[1],y:z[2],r:z[3]})).filter(m=>STAMPS[m.s]));
 const X=434.2,r=d.r??0,lines=(t,y,lh)=>{for(const l of t.split('\n')){c.fillText(l,X,y);y+=lh}};c.fillStyle='#fff';
 c.font=`400 15px ${M}`;c.fillText('Reflection Question',X,45.5);c.font=`700 17.5px ${M}`;c.fillText(TRO[r],X,78);c.font=`400 14px ${M}`;lines(TRD[r],109,22.4);
 c.fillStyle='#f3b3d8';c.fillRect(X,161,592,1);c.fillRect(X,321,592,1);c.fillStyle='#fff';
 c.font=`400 15px ${M}`;c.fillText('Learning Reveal  |  Research Finding '+P.tact.fnum,X,201);c.font=`700 18px ${M}`;lines(TFIND,234,26.8);
 c.font=`400 15px ${M}`;c.fillText('Takeaway',X,362);c.font=`700 18px ${M}`;c.fillText(P.tact.take,X,394);
 c.font=`400 15px ${M}`;c.fillText('Researcher Name: '+(d.n||''),X,434);c.fillText('Researcher ID: '+(d.i||''),X,456.5);
 if(!save){c.font=`400 11.5px ${M}`;c.fillText('Click the QR code and',758.3,469.5);c.fillText('scan to save your image.',758.3,487.5)}
 return cv}
async function tcReveal(){const d=tcData(),url=shareURL(d),fname=`orbit-of-culture-trace-postcard-${(S.id||'researcher').toLowerCase()}.png`,r=d.r;
 $('#dlg').innerHTML=`<div class="dialog nxr-d" role="dialog" aria-modal="true" aria-labelledby="tcvh"><div class="nxv tcv" id="tcv">
  <canvas class="nxv-cv" id="tcvc" aria-hidden="true"></canvas>
  <div class="nxv-sr" id="tcvh"><p>Your trace postcard. Researcher Name: ${esc(d.n)}. Researcher ID: ${esc(d.i)}.</p><p>Reflection Question: ${esc(TRO[r])}. ${esc(TRD[r].replace(/\n/g,' '))}</p><p>Learning Reveal, Research Finding ${P.tact.fnum}: ${esc(P.tact.finding)}</p><p>Takeaway: ${esc(P.tact.take)}</p></div>
  <button class="nxv-qr" id="tcvqr" aria-label="Show the QR code bigger to scan"></button>
  <button class="nxv-sv" id="tcvsv">Save My Trace Postcard</button><button class="nxv-go" id="tcvgo">Continue <small>▶</small></button></div></div>`;
 dlgFit('#tcv',1054,572,1.375);
 const qrCv=(cell,m=0)=>{try{const q=qrcode(0,'L');q.addData(url,'Byte');q.make();const n=q.getModuleCount(),c=document.createElement('canvas');c.width=c.height=(n+m*2)*cell;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';for(let a=0;a<n;a++)for(let k=0;k<n;k++)if(q.isDark(a,k))x.fillRect((k+m)*cell,(a+m)*cell,cell,cell);c.setAttribute('role','img');c.setAttribute('aria-label','QR code to save your trace postcard');return c}catch(e){const s=document.createElement('span');s.textContent='QR unavailable';s.style.cssText='font:400 9px/1.2 var(--m);color:#1b1c4b;text-align:center';return s}};
 $('#tcvqr').appendChild(qrCv(3));
 $('#tcvqr').onclick=()=>{const b=document.createElement('div');b.className='nxv-big tcv-big';b.setAttribute('role','dialog');b.setAttribute('aria-label','QR code');b.innerHTML=`<div class="nxv-bq"><div class="nxv-bqc"></div><p>Scan with your phone camera to save your trace postcard.</p><button class="nxv-bx" aria-label="Close">✕</button></div>`;b.querySelector('.nxv-bqc').appendChild(qrCv(6,2));$('#tcv').appendChild(b);const x=b.querySelector('.nxv-bx');x.focus();b.onclick=e=>{if(e.target===b||e.target===x){b.remove();$('#tcvqr').focus()}}};
 $('#tcvgo').onclick=()=>achievement('tact');$('#tcvgo').focus();
 const sv=$('#tcvsv');sv.disabled=true;
 const show=await tcSheet(d,false,sheetK('#tcv'));const el=$('#tcvc');if(!el)return;el.width=show.width;el.height=show.height;el.getContext('2d').drawImage(show,0,0);
 const img=await tcSheet(d,true),blob=await new Promise(q=>img.toBlob(q,'image/png'));sv.disabled=false;sv.onclick=async()=>{sv.disabled=true;const ok=await saveImage(img,fname,blob);sv.disabled=false;sv.textContent=ok?'Saved \u2713':'Save My Trace Postcard';if(ok)setTimeout(()=>{if(document.body.contains(sv))sv.textContent='Save My Trace Postcard'},2500)}}
addEventListener('pointermove',e=>{if(td&&tc.move)tc.move(e)},{passive:true});
addEventListener('pointerup',()=>{if(td&&tc.up)tc.up()});
addEventListener('pointercancel',()=>{if(td&&tc.up)tc.up()});
function traceWall(k,next){const d=S.planets.tact||{},mine=(d.marks||[]).map(m=>[m.s,Math.round(m.x),Math.round(m.y),m.r]);
 const others=wallGet().filter(w=>w.id!==d.wid);const slots=Math.max(0,5-others.length);
 return `<span class="tag">TRACE WALL</span><h3>Pin your postcard to the collective Trace Wall</h3>
 <div class="wall">${`<figure class="wc mine ${d.pinned?'pinned':''}"><span class="pin"></span>${tactMini(mine,'100%')}<figcaption>${d.pinned?'Your trace · pinned':'Your trace'}</figcaption></figure>`}${others.slice(0,11).map((w,i)=>`<figure class="wc" style="--rt:${[-3,2,-1.5,3,-2,1][i%6]}deg"><span class="pin"></span>${tactMini(w.m,'100%')}<figcaption>Trace ${String(others.length-i).padStart(2,'0')}</figcaption></figure>`).join('')}${Array.from({length:slots},()=>`<figure class="wc empty"><span>Waiting for the next researcher's trace</span></figure>`).join('')}</div>
 <p class="note" style="margin:8px 0 10px">The wall shows postcards pinned on this device. Pinned postcards keep only the stamps, never your name or ID.</p>
 <div class="row"><button class="btn ghost" id="pinb" ${d.pinned?'disabled':''}>${d.pinned?'📌 Pinned to the wall':'📌 Pin to Trace Wall'}</button><button class="btn ghost" id="sv">⬇ Save My Trace Postcard</button><button class="btn" id="nx">Reflection ▶</button></div>`}
function pinTrace(){const d=S.planets.tact||{};if(d.pinned)return;const wid='w'+Date.now().toString(36);
 wallPut([{id:wid,m:(d.marks||[]).map(m=>[m.s,Math.round(m.x),Math.round(m.y),m.r])}].concat(wallGet()));
 S.planets.tact=Object.assign({},d,{pinned:true,wid});save()}

/* Final Report */
function thumb(k){const d=S.planets[k]||{};
 if(k==='nexus'&&d.pieces&&d.pieces.length)return `<div class="comp mini" style="width:76px">${compHTML(d.pieces)}</div>`;
 if(k==='ark'&&d.object!=null)return `<img src="${OBJ[d.object][1]}" alt="" style="filter:drop-shadow(0 0 6px ${TIERS[d.tier||0][1]})">`;
 if(k==='tact'&&d.marks)return tactMini(d.marks,'76px');
 return `<img src="${P[k].img}" alt="">`}
const RF2='Physical objects can remain meaningful because memories, people, places, and experiences become attached to them, giving them value beyond their practical function.';
const mePor=()=>`<img src="a/reg/${S.equip?`ach-${S.base?1:0}-${S.equip}`:`portrait-${S.base?1:0}`}.webp" alt="Your researcher" draggable="false">`;
const meFull=()=>`<img src="a/reg/wdl-${S.base?1:0}-${S.equip||'base'}.webp" alt="Your researcher" draggable="false">`;
R.report=()=>{if(!allDone()){go('hub');return ''}setAcc('#ffd56b','#ffb534');
 const RC={nexus:['#9be8ff','#c9f3ff'],ark:['#ffd27a','#ffdd99'],tact:['#ff9fd2','#ffd3ee']};
 const ans=k=>{const d=S.planets[k]||{};
  if(k==='nexus')return d.reflection!=null&&P.nexus.opts&&P.nexus.opts[d.reflection]?P.nexus.opts[d.reflection][0]:'';
  if(k==='ark'){const t=d.tier||0,c=d.conn||[];return t===1&&!c.length?'':meaning(t,c)}
  return d.reflection!=null?TRO[d.reflection]:''};
 const art=k=>{const d=S.planets[k]||{};
  if(k==='nexus'&&d.pieces&&d.pieces.length)return `<div class="comp mini">${compHTML(d.pieces)}</div>`;
  if(k==='ark'&&d.object!=null)return `<img src="${OBJ[d.object][1]}" alt="">`;
  if(k==='tact'&&d.marks)return tactMini(d.marks,'100%');
  return `<img src="${P[k].img}" alt="">`};
 return `<div class="cstage fade" id="cstage"><div class="console nxp rpp rp2" id="console">
 <h1 class="r2-h1">Final Report</h1>
 <p class="r2-desc">Your journey across three planets,<br>in one official record.</p>
 <section class="r2-me" aria-label="Researcher">
  <span class="r2-tag">RESEARCHER</span>
  <div class="r2-por">${mePor()}</div>
  <div class="r2-id"><span>Researcher Name</span><b>${esc(S.name||'—')}</b><span>Researcher ID</span><b class="pk">${esc(S.id||'—')}</b><span>Mission Status</span><b class="ok"><i></i>Complete</b></div>
  <div class="r2-ach"><h2>Collected Achievements</h2>
   <div class="r2-ag">${ORDER.map(k=>`<figure style="--c:${RC[k][0]}"><img src="a/reg/ach-${S.base?1:0}-${k}.webp" alt="" draggable="false"><figcaption><b>${P[k].id}</b>${P[k].achv}</figcaption></figure>`).join('')}</div>
   <button class="r2-wb" id="wb">${I.shirt||'👕'} Wardrobe</button></div>
 </section>
 <section class="r2-doc" aria-label="Research findings">
  ${ORDER.map((k,i)=>`<article class="r2-col" style="--c:${RC[k][0]};--f:${RC[k][1]};left:${40+i*427}px">
   <button class="r2-th" data-save="${k}" title="Save My ${SAVETITLE[k]}" aria-label="Save my ${SAVETITLE[k]}">${art(k)}<span class="r2-dl">⬇ Save</span></button>
   <p class="r2-pn">${P[k].id}<br>${P[k].name}</p>
   <p class="r2-ans">${ans(k)}</p>
   <p class="r2-fl">Research Finding ${P[k].fnum}</p>
   <p class="r2-fb">${k==='ark'?RF2:P[k].finding}</p>
   <p class="r2-tk">${P[k].take.replace(/\.$/,'')}</p>
  </article>`).join('')}
  <i class="r2-vl" style="left:433px"></i><i class="r2-vl" style="left:864px"></i>
  <i class="r2-hl"></i>
  <p class="r2-ol">Overall Finding</p>
  <p class="r2-ov">${OVERALL}</p>
 </section>
 <button class="npill r2-save" id="sr">Save Report</button>
 <button class="nstart r2-go" onclick="location.hash='quiz'">QUIZ &amp; REFLECTION <small>▶</small></button>
 </div></div>`};
R.report.on=()=>{fitConsole();$('#wb').onclick=wardrobe;$('#sr').onclick=reportSave;$$('[data-save]').forEach(b=>b.onclick=()=>reportReveal(b.dataset.save,b))};
/* Save Report pop-up (wq's design, 2x mockup: x/2, y/2): QR on the top left, the researcher card and the
   findings exactly as on the report page, Back on the bottom right. Scanning the QR saves the report image. */
function reportSave(){const c=$('#console');if(!c)return;
 const me=c.querySelector('.r2-me').cloneNode(true),doc=c.querySelector('.r2-doc').cloneNode(true);
 [me,doc].forEach(n=>{n.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));n.querySelectorAll('.r2-dl').forEach(e=>e.remove());
  n.querySelectorAll('button').forEach(b=>{b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.removeAttribute('data-save')})});
 const url=shareURL(Object.assign(payload('report',true),{v3:1,n:S.name,i:S.id,nr:(S.planets.nexus||{}).reflection??null,tr:(S.planets.tact||{}).reflection??null}));
 $('#dlg').innerHTML=`<div class="dialog rpv-d" role="dialog" aria-modal="true" aria-label="Save your final report"><div class="rpv nxp rpp rp2" id="rpv">
  <button class="rpv-qr" id="rpvqr" aria-label="Show the QR code bigger to scan"></button>
  <p class="rpv-tip">Click the QR code and<br>scan to save your image.</p>
  <div class="rpv-in" id="rpvin"></div>
  <button class="rpv-bk" id="rpvbk">Back <small aria-hidden="true">▶</small></button></div></div>`;
 $('#rpvin').append(me,doc);
 dlgFit('#rpv',1815,860,1);
 const qrCv=(cell,m=0)=>{try{const q=qrcode(0,'L');q.addData(url,'Byte');q.make();const n=q.getModuleCount(),cv=document.createElement('canvas');cv.width=cv.height=(n+m*2)*cell;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#000';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+m)*cell,(r+m)*cell,cell,cell);cv.setAttribute('role','img');cv.setAttribute('aria-label','QR code to save your final report');return cv}catch(e){const t=document.createElement('span');t.textContent='QR unavailable';t.style.cssText='font:400 11px/1.2 var(--m);color:#1b1c4b;text-align:center';return t}};
 $('#rpvqr').appendChild(qrCv(4));
 $('#rpvqr').onclick=()=>{const o=document.createElement('div');o.className='nxv-big';o.setAttribute('role','dialog');o.setAttribute('aria-label','QR code');o.innerHTML=`<div class="nxv-bq"><div class="nxv-bqc"></div><p>Scan with your phone camera to save your final report.</p><button class="nxv-bx" aria-label="Close">✕</button></div>`;o.querySelector('.nxv-bqc').appendChild(qrCv(8,2));$('#rpv').appendChild(o);const x=o.querySelector('.nxv-bx');x.focus();o.onclick=e=>{if(e.target===o||e.target===x){o.remove();$('#rpvqr').focus()}}};
 $('#rpvbk').onclick=()=>{closeDlg();const b=$('#sr');if(b)b.focus()};$('#rpvbk').focus()}
/* from the report, a thumbnail opens that activity's Learning Reveal (with its save button and QR);
   its Continue button becomes Back, which closes it and returns to the report */
function reportReveal(k,from){const f={nexus:nxReveal,ark:akReveal,tact:tcReveal}[k];if(!f)return;
 const pr=f();const go=$({nexus:'#nxvgo',ark:'#akvgo',tact:'#tcvgo'}[k]);
 if(go){go.innerHTML='<small aria-hidden="true">◀</small> Back';go.classList.add('rv-back');go.onclick=()=>{closeDlg();if(from&&document.body.contains(from))from.focus()};go.focus()}
 return pr}

/* Quiz & Reflection */
let qi=0,ans=null;const QSTEPS=QUIZ.length+2;
R.quiz=()=>{if(!allDone()){go('hub');return ''}setAcc('#3fd8ff','#a99bff');
 const T=QSTEPS,ck='<svg viewBox="0 0 28 24" aria-hidden="true"><path d="M1.5 12.5c2.6-.6 4.6 1.6 6.3 5.2C12.3 10 18.6 3.6 27 .8c-6.6 4.6-12 11.6-15.6 21.4-1.5 1.2-3.1 1.3-4.1 0C5.7 18.5 3.8 15.3 1.5 12.5z" fill="currentColor"/></svg>',xx='<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 3.5C9.5 9 16 15.5 25.5 25M25 2.5C18 9.5 10 17 3 25.5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
 let body,left,top,opts,ok;
 const opt=(cls,data,role,chk,k,x,dis)=>`<button class="q2-o ${cls}" ${data} role="${role}" aria-checked="${chk}" ${dis?'disabled':''}><span class="k">${k}</span><span>${x}</span></button>`;
 if(qi<QUIZ.length){const [q,o,c]=QUIZ[qi];left='Question '+(qi+1);top=`Question ${qi+1} of ${T}`;
  body=`<h2 class="q2-q">${qi===0?'Why can analog practices remain<br>meaningful in a digital society?':q}</h2><div class="q2-os" role="radiogroup">${o.map((x,i)=>opt(ans!=null?(i===c?'right':i===ans?'wrong':''):'',`data-q="${i}"`,'radio',ans===i,'ABC'[i],x,ans!=null)).join('')}${ans!=null?`<p class="q2-fb ${ans===c?'ok':'no'}" role="status">${ans===c?ck+'Correct':xx+'Not quite. The answer is '+'ABC'[c]+'.'}</p>`:''}</div>`;ok=ans!=null}
 else if(qi===QUIZ.length){left='Reflection '+(qi+1);top=`Reflection ${qi+1} of ${T}`;
  body=`<h2 class="q2-q">Why do people still choose physical, slower, or more deliberate practices when digital alternatives are easier?</h2><div class="q2-os" aria-label="Choose all that apply">${FINALR.map((x,i)=>opt(S.finalR.includes(i)?'sel':'',`data-f="${i}"`,'checkbox',S.finalR.includes(i),'',x)).join('')}</div>
  <label for="nt" class="q2-nl">What is your biggest takeaway from this journey?<small>In one or two sentences (optional)</small></label><textarea id="nt" class="q2-nt" maxlength="280" placeholder="Type your reflection here...">${esc(S.note||'')}</textarea>`;ok=S.finalR.length>0}
 else{left='Reflection '+(qi+1);top=`Reflection ${qi+1} of ${T}`;
  body=`<h2 class="q2-q">After completing your research, how do you see analog culture now?</h2><div class="q2-os" role="radiogroup">${AFTER.map((x,i)=>opt(S.after===i?'sel':'',`data-a="${i}"`,'radio',S.after===i,'',x)).join('')}</div>`;ok=S.after!=null}
 const fd=document.querySelector('.qz2')?'':'fade';
 return `<div class="cstage ${fd}" id="cstage"><div class="console nxp rpp rp2 qz2" id="console">
 <h1 class="r2-h1">Quiz &amp; Reflection</h1>
 <section class="r2-me q2-pr" aria-label="Progress">
  <span class="q2-pl">Progress</span><p class="q2-n">${left}</p>
  <div class="q2-seg" aria-hidden="true">${Array.from({length:T},(_,i)=>`<i class="${i<qi?'on':i===qi?'cur':''}"></i>`).join('')}</div>
  <i class="q2-hr"></i>
  <span class="r2-tag">RESEARCHER</span><div class="r2-por">${mePor()}</div>
  <p class="q2-tip">Take your time. You'll<br>get feedback after<br>each quiz answer.</p>
 </section>
 <section class="q2-win" aria-live="polite"><span class="q2-of">${top}</span>${body}</section>
 <button class="q2-back" id="qb"><small aria-hidden="true">◀</small>Back</button>
 <button class="q2-next" id="qn" ${ok?'':'disabled'}>${qi===T-1?'SUBMIT':'NEXT'} <small aria-hidden="true">▶</small></button>
 </div></div>`};
R.quiz.on=()=>{fitConsole();
 $$('[data-q]').forEach(b=>b.onclick=()=>{ans=+b.dataset.q;S.quiz[qi]=ans;save();sfx(ans===QUIZ[qi][2]?'correct':'wrong');render()});
 $$('[data-f]').forEach(b=>b.onclick=()=>{const i=+b.dataset.f;S.finalR=S.finalR.includes(i)?S.finalR.filter(x=>x!==i):S.finalR.concat(i);save();render()});
 $$('[data-a]').forEach(b=>b.onclick=()=>{S.after=+b.dataset.a;save();render()});
 const nt=$('#nt');if(nt)nt.oninput=e=>{S.note=e.target.value;save()};
 $('#qb').onclick=()=>{if(qi===0)go('report');else{qi--;ans=S.quiz[qi]??null;render()}};
 $('#qn').onclick=()=>{if(qi===QSTEPS-1){go('complete');return}qi++;ans=null;if(qi===QUIZ.length)S.finalR=[];if(qi===QUIZ.length+1)S.after=null;save();render()};
};
R.complete=()=>{if(!allDone()){go('hub');return ''}setAcc('#ffd56b','#ffb534');const score=QUIZ.filter((q,i)=>S.quiz[i]===q[2]).length;
 const nt=S.note&&S.note.trim();
 return `<div class="cstage fade" id="cstage"><div class="console nxp rpp rp2 cp2" id="console">
 <section class="c2-card" aria-labelledby="c2h">
  <h1 class="r2-h1 c2-h1" id="c2h">Mission Complete</h1>
  <div class="c2-av">${meFull()}</div>
  <dl class="c2-txt">
   <dt>BEFORE</dt><dd>${S.before!=null?BEFORE[S.before]:'—'}</dd>
   <dt>AFTER</dt><dd>${S.after!=null?AFTER[S.after]:'—'}</dd>
   ${nt?`<dt>YOUR REFLECTION</dt><dd class="c2-note">${esc(S.note)}</dd>`:''}
  </dl>
  <p class="c2-id">${esc((S.name||'—').toUpperCase())} | ${esc(S.id||'—')}</p>
  <div class="c2-stats"><span><b>${score}/${QUIZ.length}</b>Quiz Score</span><span><b>${S.ach.length}/3</b>Achievements</span><span><b>3/3</b>Planets Explored</span></div>
 </section>
 <button class="npill r2-save c2-hm" id="hm">Return Home</button>
 <button class="nstart r2-go c2-re" id="re">RESTART JOURNEY <small>▶</small></button>
 </div></div>`};
R.complete.on=()=>{fitConsole();setTimeout(()=>sfx('complete'),250);$('#re').onclick=startOver;$('#hm').onclick=()=>go('home')};

/* ---------- save + QR download ---------- */
const SAVENAME={nexus:'recoded signal',ark:'memory imprint',tact:'trace postcard',report:'final report'};
const SAVETITLE={nexus:'Recoded Signal',ark:'Memory Imprint',tact:'Trace Postcard',report:'Report'};
const TITLES={nexus:'My Recoded Signal',ark:'My Memory Imprint',tact:'My Trace Postcard',report:'Final Report'};
const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const CN=Object.keys(CONN);
/* anon=true: the QR copy. It never carries name, Research ID, the free-text memory note or quiz answers. */
function payload(kind,anon){
 const n=S.planets.nexus||{},a=S.planets.ark||{},t=S.planets.tact||{};
 const g=(n.pieces||[]).map(q=>[q.f,Math.round(q.x),Math.round(q.y),Math.round(q.s),Math.round(q.r)]);
 const ac=(a.conn||[]).map(x=>CN.indexOf(x)),m=(t.marks||[]).map(z=>[z.s,Math.round(z.x),Math.round(z.y),z.r]);
 const base=anon?{}:{n:S.name,i:S.id},tr=anon?{l:a.tier??0}:{t:a.trace||''};
 if(kind==='nexus')return {k:'nexus',...base,g};
 if(kind==='ark')return {k:'ark',...base,o:a.object??0,c:ac,...tr};
 if(kind==='tact')return {k:'tact',...base,m};
 return {k:'report',...base,b:S.base,e:S.equip,g,o:a.object??0,c:ac,...tr,m};
}
let SHARED=null;try{const qs=new URLSearchParams(location.search),v=qs.get('v'),sv=qs.get('s');if(sv)SHARED=nxUnpack(sv);else if(v)SHARED=b64d(v)}catch(e){SHARED=null}
const shareURL=d=>location.origin+location.pathname+'?v='+b64e(d);
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
function wrap(c,text,x,y,w,lh){const words=String(text).split(' ');let line='';for(const wd of words){const t=line?line+' '+wd:wd;if(c.measureText(t).width>w&&line){c.fillText(line,x,y);y+=lh;line=wd}else line=t}if(line){c.fillText(line,x,y);y+=lh}return y}
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
async function drawNexus(c,g,x,y,w){const h=w/BA;c.save();const gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#0b0f3a');gr.addColorStop(1,'#1d2470');c.fillStyle=gr;rr(c,x,y,w,h,Math.max(8,w*.03));c.fill();c.clip();
 c.fillStyle='#ffffff99';for(let i=0;i<40;i++){c.beginPath();c.arc(x+((i*97)%100)/100*w,y+((i*61)%100)/100*h,i%5?1.2:2.2,0,7);c.fill()}
 const rg=c.createRadialGradient(x+w/2,y+h/2,0,x+w/2,y+h/2,w*.55);rg.addColorStop(0,'#5b8cff40');rg.addColorStop(1,'#5b8cff00');c.fillStyle=rg;c.fillRect(x,y,w,h);
 for(const [f,px,py,ps,r] of g){const im=await loadImg(FRAG[f]);if(!im)continue;const pw=w*ps/100,ph=pw*im.height/im.width;c.save();c.translate(x+w*px/100,y+h*py/100);c.rotate(r*Math.PI/180);c.drawImage(im,-pw/2,-ph/2,pw,ph);c.restore()}
 c.restore();c.strokeStyle='#3fd8ff';c.lineWidth=Math.max(2,w*.005);rr(c,x,y,w,h,Math.max(8,w*.03));c.stroke()}
async function drawArk(c,o,conn,trace,cx,cy,size,lvl){const t=lvl??arkTier(conn,trace||''),cols=conn.map(n=>CONN[n][0]);const R=size/2;
 const layers=t===4?['#ffd56b','#ff9ad5','#8fe9ff','#c7a6ff']:cols.length?cols:['#ecebf5'];
 layers.forEach((col,i)=>{const a=(i/layers.length)*Math.PI*2,ox=Math.cos(a)*R*.18*(layers.length>1),oy=Math.sin(a)*R*.18*(layers.length>1);const gr=c.createRadialGradient(cx+ox,cy+oy,R*.1,cx+ox,cy+oy,R*1.05);gr.addColorStop(0,col+(t===0?'55':'cc'));gr.addColorStop(1,col+'00');c.fillStyle=gr;c.beginPath();c.arc(cx+ox,cy+oy,R*1.05,0,7);c.fill()});
 const rings=t>=4?3:t>=3?2:t>=2?1:0;for(let i=0;i<rings;i++){c.strokeStyle=t===4?'#ffd56b':(cols[i]||'#fff');c.lineWidth=4;c.setLineDash(i===2?[14,10]:[]);c.beginPath();c.ellipse(cx,cy,R*(.95-i*.12),R*(.38-i*.05),-.35+i*.5,0,7);c.stroke()}c.setLineDash([]);
 const n=[0,6,8,12,16][t];c.font='28px sans-serif';c.textAlign='center';for(let i=0;i<n;i++){const nm=conn[i%conn.length];c.fillStyle=t===4?['#ffd56b','#ff9ad5','#8fe9ff'][i%3]:CONN[nm][0];c.fillText(t===4?'✦':CONN[nm][2],cx-R+((i*37)%84)/84*R*2,cy-R+((i*53)%86)/86*R*2)}
 const im=await loadImg(OBJ[o][1]);if(im){const s=size*.62,k=Math.min(s/im.width,s/im.height);c.drawImage(im,cx-im.width*k/2,cy-im.height*k/2,im.width*k,im.height*k)}c.textAlign='left';return t}
async function drawTact(c,m,x,y,w){const pc=await loadImg('a/postcard.webp');const h=w*0.721;if(pc){c.save();c.shadowColor='#0006';c.shadowBlur=30;c.drawImage(pc,x,y,w,h);c.restore()}
 for(const [st,mx,my,r] of m){const im=await loadImg(STAMPS[st]);if(!im)continue;const sw=w*MW/100;c.save();c.globalAlpha=.9;c.globalCompositeOperation='multiply';c.translate(x+w*mx/100,y+h*my/100);c.rotate(r*Math.PI/180);c.drawImage(im,-sw/2,-sw/2,sw,sw);c.restore()}}
async function makeImage(d){
 await document.fonts.ready;const rep=d.k==='report';const W=1080,H=rep?2200:1350;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 const pal={nexus:['#1d2160','#4f4fc0','#f4f2ff'],ark:['#fbe6d4','#f3c2a8','#3a2533'],tact:['#efe8ff','#d9c8ff','#22204a'],report:['#fbf7ff','#e9e2ff','#22204a']}[d.k];
 const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,pal[0]);gr.addColorStop(1,pal[1]);c.fillStyle=gr;c.fillRect(0,0,W,H);
 const ink=pal[2],acc=d.k==='report'?'#6a3fc0':P[d.k].acc;
 c.fillStyle=ink;c.font='700 30px "Space Mono", monospace';c.fillText('ORBIT OF CULTURE',72,96);
 c.fillStyle=d.k==='nexus'?acc:'#e2477f';c.font='700 30px "Space Mono", monospace';c.fillText(rep?'RESEARCH REPORT':P[d.k].id+' · '+P[d.k].act.toUpperCase(),72,146);
 c.fillStyle=ink;c.font='700 84px "Space Grotesk", sans-serif';c.fillText(TITLES[d.k],72,248);
 const foot=()=>{c.fillStyle=ink;c.font='400 30px "Space Mono", monospace';c.fillText(d.n?`${d.n} · ${d.i||''} · ${new Date().toLocaleDateString('en-GB')}`:`Cultural Researcher · shared copy · ${new Date().toLocaleDateString('en-GB')}`,72,H-70)};
 if(d.k==='nexus'){await drawNexus(c,d.g,90,450,900);c.font='700 44px "Space Grotesk", sans-serif';c.fillStyle=acc;c.fillText(P.nexus.take,72,1080);c.fillStyle=ink;c.font='400 30px "DM Sans", sans-serif';wrap(c,P.nexus.finding,72,1140,936,42);foot()}
 if(d.k==='ark'){const conn=d.c.map(i=>CN[i]);const t=await drawArk(c,d.o,conn,d.t,540,640,640,d.l);
  c.fillStyle=ink;c.textAlign='center';c.font='700 56px "Space Grotesk", sans-serif';c.fillText(TIERS[t][0],540,1010);c.font='400 32px "DM Sans", sans-serif';c.fillText(meaning(t,conn),540,1060);c.textAlign='left';
  c.font='700 28px "Space Mono", monospace';c.fillStyle='#b0584a';c.fillText('BEFORE',72,1140);c.fillText('AFTER',560,1140);c.fillStyle=ink;c.font='400 30px "DM Sans", sans-serif';
  c.fillText(OBJ[d.o][0],72,1186);c.fillText('Function: '+OBJ[d.o][2],72,1226);c.fillText(OBJ[d.o][0],560,1186);wrap(c,'Connected to: '+(conn.join(', ')||'—'),560,1226,460,40);c.fillText(d.t!=null?'Memory: '+(d.t||'—'):'Memory trace: kept private',560,1306);foot()}
 if(d.k==='tact'){await drawTact(c,d.m,60,320,960);c.font='700 44px "Space Grotesk", sans-serif';c.fillStyle=acc;c.fillText(P.tact.take,72,1110);c.fillStyle=ink;c.font='400 30px "DM Sans", sans-serif';wrap(c,P.tact.finding,72,1170,936,42);foot()}
 if(rep){const av=await loadImg('data:image/svg+xml,'+encodeURIComponent(avatar(d.b||0,d.e||null,200).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')));c.fillStyle='#22204a';rr(c,72,300,240,260,24);c.fill();if(av)c.drawImage(av,92,320,200,217);
  c.fillStyle=ink;c.font='400 34px "Space Mono", monospace';(d.n?['Researcher Name: '+d.n,'Researcher ID: '+(d.i||'—'),'Role: Cultural Researcher','Mission Status: Complete']:['Role: Cultural Researcher','Mission Status: Complete','Shared copy: personal','details are not included']).forEach((l,i)=>c.fillText(l,350,350+i*56));
  let y=640;const conn=d.c.map(i=>CN[i]);
  for(const k of ORDER){c.strokeStyle='#c9c0e8';c.setLineDash([8,8]);c.beginPath();c.moveTo(72,y-30);c.lineTo(1008,y-30);c.stroke();c.setLineDash([]);
   if(k==='nexus')await drawNexus(c,d.g,72,y+20,220);if(k==='ark')await drawArk(c,d.o,conn,d.t,180,y+90,200,d.l);if(k==='tact')await drawTact(c,d.m,72,y+10,220);
   c.fillStyle=ink;c.font='700 32px "Space Grotesk", sans-serif';c.fillText(`${P[k].id} · Research Finding ${P[k].fnum}`,330,y+20);c.font='400 27px "DM Sans", sans-serif';let yy=wrap(c,k==='ark'?RF2:P[k].finding,330,y+62,680,36);
   c.fillStyle='#6a3fc0';c.font='700 28px "DM Sans", sans-serif';c.fillText('Takeaway: '+P[k].take,330,yy+6);y=Math.max(yy+80,y+260)}
  c.fillStyle='#22204a';rr(c,60,y,960,520,24);c.fill();c.fillStyle='#ffd56b';c.font='700 28px "Space Mono", monospace';c.fillText('OVERALL FINDING',96,y+60);c.fillStyle='#f4f2ff';c.font='400 30px "DM Sans", sans-serif';wrap(c,OVERALL,96,y+112,890,42);
  c.save();c.translate(830,H-170);c.rotate(-.2);c.strokeStyle='#e2477f';c.lineWidth=6;c.strokeRect(-150,-60,300,120);c.fillStyle='#e2477f';c.textAlign='center';c.font='700 40px "Space Grotesk", sans-serif';c.fillText('MISSION',0,-8);c.fillText('COMPLETE',0,38);c.restore();c.textAlign='left';foot()}
 return cv}
/* inside the Claude preview, downloads go through the platform's downloads capability; on the hosted site the normal share / download is used */
let DLS=null;try{if(window.claude&&window.claude.use)window.claude.use('downloads').then(d=>{DLS=d}).catch(()=>{})}catch(e){}
async function saveImage(cv,name,blob){blob=blob||await new Promise(r=>cv.toBlob(r,'image/png'));
 if(DLS){try{await DLS.save({filename:name,data:blob});return true}catch(e){if(e&&e.code==='declined')return false}}
 const file=new File([blob],name,{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Orbit of Culture'});return true}}catch(e){}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();return true}catch(e){return false}}
/* Save Report: a picture of the report exactly as it is drawn on screen (stage at full 1920 px size, x2),
   without the page buttons. Uses html-to-image (MIT, a/html-to-image.js). */
async function reportShot(){const c=$('#console');if(!c||!window.htmlToImage)return makeImage(payload('report',false));
 await document.fonts.ready;const W=1920,H=830;
 const cv=await htmlToImage.toCanvas(c,{width:W,height:H,pixelRatio:2,cacheBust:false,
  style:{transform:'none',left:'0',top:'0',marginLeft:'0',background:'linear-gradient(180deg,#b19ccb 0%,#4f3a79 16%,#4f3a79 90%,#6a5590 100%)'},
  filter:n=>!(n.classList&&(n.classList.contains('r2-save')||n.classList.contains('r2-go')||n.classList.contains('r2-dl')||n.classList.contains('r2-wb')))});
 return cv}
async function saveDialog(kind,back){
 const d=payload(kind,false),url=shareURL(payload(kind,true)),fname=`orbit-of-culture-${kind}-${(S.id||'researcher').toLowerCase()}.png`;
 $('#dlg').innerHTML=`<div class="dialog" role="dialog" aria-modal="true"><div class="frame" style="--acc:#a99bff">${tb('save_'+kind+'.png')}<div class="row" style="justify-content:space-between"><h3 style="margin:0;flex:1">Save My ${SAVETITLE[kind]}</h3><button class="btn ghost sm" id="sx" style="white-space:nowrap">◀ Back</button></div>
 <div id="shotw" style="margin:12px 0"><p class="note">Preparing your image…</p></div>
 <button class="btn wide" id="sdl" disabled>⬇ Save Image</button><p class="note" style="margin:6px 0 12px">On a phone, this opens Save Image / Photos. If nothing happens, press and hold the picture to save it.</p>
 <p class="sub" style="text-align:center">Scan to open an anonymised copy on your phone</p><div class="qr" id="qr"></div>
 <p class="note" style="text-align:center;margin-top:8px">The QR copy leaves out your name, Research ID, memory note and quiz answers. It opens the published site, so the phone needs internet.</p></div></div>`;
 $('#sx').onclick=back;
 try{const q=qrcode(0,'L');q.addData(url,'Byte');q.make();$('#qr').innerHTML=q.createImgTag(6,12,'QR code to download');const im=$('#qr img');im.style.width='min(240px,70vw)';im.style.height='auto'}catch(e){$('#qr').innerHTML='<p class="note" style="color:#22204a;width:150px">QR unavailable offline.</p>'}
 const cv=kind==='report'?await reportShot():await makeImage(d);const w=$('#shotw');if(!w)return;w.innerHTML=`<img class="shot" src="${cv.toDataURL('image/png')}" alt="${TITLES[kind]} image">`;
 const b=$('#sdl');b.disabled=false;b.onclick=()=>saveImage(cv,fname);
}
/* scan page (opened from a QR code on a phone): works upright, no rotate screen; the same picture as the Learning Reveal and the same buttons */
const SHC={nexus:'nx',ark:'ak',tact:'tc',report:'rp'};
function shareView(){const d=SHARED,k=TITLES[d.k]?d.k:'nexus',home=location.origin+location.pathname;
 return `<div class="sh sh-${SHC[k]}"><a class="sh-logo" href="${home}"><img src="a/oc-logo-sm.webp" alt="Orbit of Culture" width="186" height="83"></a>
 <p class="sh-k">${k==='report'?'Research Report':esc(P[k].id+' · '+P[k].act)}</p><h1 class="sh-h">${esc(TITLES[k])}</h1>
 <div class="sh-pic" id="shotw"><p class="sh-wait">Preparing your picture…</p></div>
 <button class="sh-sv" id="sdl" disabled>Save ${esc(SAVETITLE[k]==='Report'?'My Report':'My '+SAVETITLE[k])}</button>
 <p class="sh-note">If nothing happens, press and hold the picture and choose Save Image / Add to Photos.</p>
 <a class="sh-go" href="${home}">Explore Orbit of Culture <small>▶</small></a></div>`}
/* report from a QR: build the report page from the QR data (not saved anywhere), off screen at full size, and capture it like Save Report */
async function sharedReport(d){const keep=S;
 S=Object.assign(fresh(),{name:d.n||'',id:d.i||'',base:d.b||0,equip:d.e||null,planets:{
  nexus:{started:true,complete:true,reflection:d.nr??null,pieces:(d.g||[]).map(q=>({f:q[0],x:q[1],y:q[2],s:q[3],r:q[4]}))},
  ark:{started:true,complete:true,object:d.o??0,conn:(d.c||[]).map(i=>CN[i]),tier:d.l??0},
  tact:{started:true,complete:true,reflection:d.tr??null,marks:(d.m||[]).map(z=>({s:z[0],x:z[1],y:z[2],r:z[3]}))}}});
 let html='';try{html=R.report()}finally{S=keep}
 const box=document.createElement('div');box.style.cssText='position:fixed;left:-30000px;top:0;width:1920px;pointer-events:none';box.setAttribute('aria-hidden','true');box.innerHTML=html;document.body.appendChild(box);
 const c=box.querySelector('#console');c.style.setProperty('--k','1');c.removeAttribute('id');box.querySelector('.cstage').classList.remove('fade');box.querySelector('.cstage').removeAttribute('id');
 await document.fonts.ready;await Promise.all([...box.querySelectorAll('img')].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));
 let cv;try{cv=await htmlToImage.toCanvas(c,{width:1920,height:830,pixelRatio:2,cacheBust:false,
  style:{transform:'none',left:'0',top:'0',marginLeft:'0',background:'linear-gradient(180deg,#b19ccb 0%,#4f3a79 16%,#4f3a79 90%,#6a5590 100%)'},
  filter:n=>!(n.classList&&(n.classList.contains('r2-save')||n.classList.contains('r2-go')||n.classList.contains('r2-dl')||n.classList.contains('r2-wb')))})}
 catch(e){cv=await makeImage(d)}finally{box.remove()}
 return cv}
async function shareOn(){const d=SHARED;if(!d.k||!TITLES[d.k])return;document.body.classList.add('shpg');
 const cv=d.k==='report'&&d.v3?await sharedReport(d):d.v2?(d.k==='ark'?await akSheet(d,true):d.k==='tact'?await tcSheet(d,true):await nxSheet(d,true)):await makeImage(d);
 const w=$('#shotw');if(!w)return;w.innerHTML=`<img src="${cv.toDataURL('image/png')}" alt="${esc(TITLES[d.k])}">`;
 const blob=await new Promise(r=>cv.toBlob(r,'image/png')),b=$('#sdl'),lab=b.textContent;b.disabled=false;
 b.onclick=async()=>{b.disabled=true;const ok=await saveImage(cv,`orbit-of-culture-${d.k}.png`,blob);b.disabled=false;b.textContent=ok?'Saved ✓':lab;if(ok)setTimeout(()=>{b.textContent=lab},2500)}}

/* router */
function fitVars(){const c=($('#hd').offsetHeight||0)+($('#steps').offsetHeight||0);document.documentElement.style.setProperty('--chrome',c+'px')}
addEventListener('resize',fitVars);
function render(){
 if(SHARED){$('#hd').innerHTML='';$('#hd').hidden=true;$('#steps').innerHTML='';$('#app').innerHTML=shareView();shareOn();return}
 const h=(location.hash||'#home').slice(1);const key=R[h]?h:'home';
 if(!hubOK()&&!['home','register','briefing'].includes(key)){go(regOK()?'briefing':'register');return}
 const f=R[key];
 if(key!=='hub')cancelAnimationFrame(raf);
 const html=f();if(!html)return;
 if(!S.visited.includes(key)){S.visited.push(key);save()}
 const pk=key.replace('-play','');if(ORDER.includes(pk)&&!(S.planets[pk]&&S.planets[pk].started)){S.planets[pk]=Object.assign({},S.planets[pk],{started:true});save()}
 header(key);$('#app').innerHTML=html;if(f.on)f.on();
 const ra=$('.prail');if(ra)ra.remove();if(S.id&&!['home','register','briefing','hub','nexus','ark','tact','nexus-play','ark-play','tact-play','report','quiz','complete'].includes(key))document.body.insertAdjacentHTML('beforeend',railHTML());
 document.body.classList.toggle('nxpg',key==='nexus'||key==='ark'||key==='tact'||key==='nexus-play'||key==='ark-play'||key==='tact-play');document.body.classList.toggle('tcpg',key==='tact');document.body.classList.toggle('nxapg',key==='nexus-play'||key==='ark-play'||key==='tact-play');document.body.classList.toggle('akpg',key==='ark');document.body.classList.toggle('rppg',['report','quiz','complete'].includes(key));document.body.classList.toggle('fit',['home','register','briefing','hub','nexus','ark','tact','nexus-play','ark-play','tact-play','report','quiz','complete'].includes(key));document.body.classList.toggle('home',['home','register','briefing','hub','nexus','ark','tact','nexus-play','ark-play','tact-play','report','quiz','complete'].includes(key));fitVars();if($('#cstage'))fitConsole();
}
addEventListener('hashchange',()=>{const h=location.hash;closeDlg();const m=$('#menu');if(m)m.remove();
 if(h==='#quiz'){qi=0;ans=null}if(h==='#briefing')bs=0;if(h==='#nexus-play')nx=newNx();if(h==='#ark-play')ak=newAk();
 render();scrollTo(0,0)});

window.__orbit={get S(){return S},nxShareURL,nxData,akData,tcData,Music,saveDialog,payload,shareURL,startOver,nx:()=>nx,tc:()=>tc,wall:wallGet};/* test hook */
render();
}
/* once the page fade-in ends, drop the animation so the scaled stage is not kept on a GPU layer (keeps text sharp) */
document.addEventListener('animationend',e=>{const t=e.target;if(t.classList&&t.classList.contains('fade')&&e.animationName==='fade')t.style.animation='none'});
/* rotate-your-device screen for upright phones and tablets (shown by CSS only in portrait) */
document.body.insertAdjacentHTML('beforeend','<div id="rot" role="alert"><img src="a/oc-logo-sm.webp" alt="Orbit of Culture"><i class="ph" aria-hidden="true"></i><b>Please rotate your device</b><p>Orbit of Culture is made for wide screens. Turn your phone or tablet sideways to start the mission.</p></div>');
/* if an image fails to load (slow or dropped connection), try it once more; and fetch the achievement pictures early */
document.addEventListener('error',e=>{const i=e.target;if(!(i instanceof HTMLImageElement)||i.dataset.retry||!i.src||i.src.startsWith('data:'))return;i.dataset.retry=1;setTimeout(()=>{i.src=i.src+(i.src.includes('?')?'&':'?')+'r=1'},400)},true);
addEventListener('load',()=>setTimeout(()=>{['nexus','ark','tact'].forEach(k=>[0,1].forEach(b=>{const im=new Image();im.src=`a/reg/ach-${b}-${k}.webp`}))},1500));
