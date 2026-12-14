{
// 주인 기기 표시: ?owner=암호 로 한 번 열면 이 기기에 저장, AI 요청에 함께 보냄
(()=>{try{const q=new URLSearchParams(location.search),o=q.get('owner');if(o!==null){o?localStorage.setItem('omgini-owner',o):localStorage.removeItem('omgini-owner');q.delete('owner');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash);}
const tk=localStorage.getItem('omgini-owner');if(tk){const f0=window.fetch.bind(window);window.fetch=(u,o={})=>{if(typeof u==='string'&&u.startsWith('/api/')){o={...o,headers:{...(o.headers||{}),'x-omgini-owner':tk}};}return f0(u,o);};}}catch(e){}})();
const $=s=>document.querySelector(s);
const PH=$('#ph'),SC=$('#screen'),OV=$('#ov'),TO=$('#toast');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let U=1;const nid=p=>p+(U++);const INK='#2a2826';
const COARSE=matchMedia('(pointer:coarse)').matches;if(COARSE)PH.classList.add('mob');
const SB='';
const PCOL=['#A1C9EC','#DDABC8','#A9D8B8','#F1D6AB','#B0ABD4','#D4CE92','#BCCC8E','#9F8C86','#B1A28F'];
const P1PCOL=['#EE5A24','#2DBE60','#F0A6D3','#F2B15A','#9A6E86','#1F5A7A'];
const OLDPCOL=['#6f332e','#3dbd62','#e61c83','#deaf24','#94348e','#6a297f'];
// 색감조합 1: 예전 표지색 → 새 표지색
const P1MAP={'#3d5a80':'#1F5A7A','#c9d6c3':'#A9BCAB','#e0a458':'#F2A477','#c9b8e6':'#F0A6D3','#6a8d73':'#5B1B2C','#b5524b':'#9A6E86','#f2e8cf':'#EFE3B2','#e9e5df':'#EFE3B2','#e9d8c4':'#F2A477','#d7d3e8':'#F0A6D3','#f0d9a8':'#EDF09B','#cfe0e8':'#A9BCAB','#2f6b3a':'#2DBE60','#6ec6e8':'#A9BCAB','#c97b84':'#9A6E86','#e2dc0a':'#EDF09B','#f2c14e':'#F2B15A'};
const PSIZE=[[32,38],[63,31],[32,38],[38,31],[32,38],[63,31]];

const S12=[['The bus was late again, so I sat on the curb and watched the rain fold itself into the gutters.','버스가 또 늦어서, 나는 연석에 앉아 빗물이 배수로 속으로 접혀 들어가는 것을 지켜보았다.'],
['My sister said I worried too much, which was only half true.','언니는 내가 걱정이 너무 많다고 했는데, 그건 반만 사실이었다.'],
['I worried exactly the right amount for someone who noticed everything.','나는 모든 것을 알아차리는 사람치고는 딱 적당한 만큼만 걱정했다.'],
['A man across the street nodded off against the bakery window, and nobody woke him.','길 건너편의 한 남자가 빵집 창문에 기대어 꾸벅 졸았고, 아무도 그를 깨우지 않았다.']];
const S13=[['When the bus finally came, the driver glanced at my ticket as if it had told him a secret.','마침내 버스가 왔을 때, 기사는 마치 내 표가 그에게 비밀이라도 말한 것처럼 그것을 힐끗 보았다.'],
['I took the seat by the window.','나는 창가 자리에 앉았다.'],
['I kept imagining what I would say to her, and every version sounded braver than me.','나는 그녀에게 무슨 말을 할지 계속 상상했고, 모든 버전이 나보다 용감하게 들렸다.'],
['Outside, the city slid past like a slow film.','바깥에서는 도시가 느린 영화처럼 미끄러져 지나갔다.']];
const S14=[['She was waiting at the station with two cups of tea.','그녀는 차 두 잔을 들고 역에서 기다리고 있었다.'],
['“You’re late,” she said, but she was smiling.','“늦었네.” 그녀가 말했지만, 웃고 있었다.'],
['I suspected she had been there for an hour.','나는 그녀가 한 시간 동안 거기 있었을 거라고 짐작했다.'],
['We walked without talking for a while, and it was the good kind of quiet.','우리는 한동안 말없이 걸었고, 그건 좋은 종류의 침묵이었다.']];
const S15=[['The tea was too sweet, but I drank all of it.','차는 너무 달았지만, 나는 다 마셨다.'],['She asked about the bus, and I told her about the man who fell asleep against the window.','그녀가 버스에 대해 물었고, 나는 창문에 기대 잠든 남자 이야기를 해 주었다.'],['She laughed and said that some people know how to rest anywhere.','그녀는 웃으며 어떤 사람들은 어디서든 쉬는 법을 안다고 말했다.'],['I wanted to be one of those people.','나는 그런 사람 중 하나가 되고 싶었다.']];
const DEEPL={};[S12,S13,S14,S15].forEach(a=>a.forEach(([e,k])=>DEEPL[e]=k));
const deeplOf=t=>trOf(t);
const OCR=['15','CHAPTER TWO','The tea was too sweet, but I drank','all of it. She asked about the bus, and I','told her about the man who fell asleep','against the window.','She laughed and said','that some people know how to rest anywhere.','I wanted to be one of those people.','THE LATE BUS'];

const DICT={
nod:{ipa:'nɑːd',pos:[{p:'동사',s:[{en:'to move your head down and up, often to agree',ko:'고개를 끄덕이다',syn:['bob','bow']},{en:'to let your head drop while falling asleep',ko:'(꾸벅꾸벅) 졸다',syn:['doze']}]},{p:'명사',s:[{en:'a quick down-and-up movement of the head',ko:'끄덕임',syn:['bow']}]}]},
'lose track':{ipa:'luːz træk',pos:[{p:'동사',s:[{en:'to stop following or knowing the count or progress of something',ko:'(흐름·수를) 놓치다',syn:['forget','lose count']}]}]},
'more or less':{ipa:'mɔːr ɔːr les',pos:[{p:'부사',s:[{en:'almost, approximately',ko:'대체로, 그럭저럭',syn:['roughly','mostly']}]}]},
'fall apart':{ipa:'fɔːl əˈpɑːrt',pos:[{p:'동사',s:[{en:'to break into pieces',ko:'흐트러지다, 부서지다',syn:['crumble','come undone']},{en:'to stop working well',ko:'무너지다',syn:['collapse']}]}]},
'nod off':{ipa:'nɑːd ɔːf',pos:[{p:'동사',s:[{en:'to fall asleep without meaning to',ko:'(깜빡) 잠이 들다',syn:['doze off','drop off']}]}]},
glance:{ipa:'ɡlæns',pos:[{p:'동사',s:[{en:'to look at something quickly',ko:'힐끗 보다',syn:['peek','glimpse']},{en:'to read something very quickly',ko:'대충 훑어보다',syn:['skim','scan']}]},{p:'명사',s:[{en:'a quick look',ko:'흘끗 봄',syn:['peek']}]}]},
suspect:{ipa:'səˈspekt',pos:[{p:'동사',s:[{en:'to think something is probably true',ko:'(~일 거라고) 짐작하다',syn:['guess','suppose']},{en:'to think someone may have done wrong',ko:'의심하다',syn:['distrust']}]}]},
imagine:{ipa:'ɪˈmædʒɪn',pos:[{p:'동사',s:[{en:'to form a picture of something in your mind',ko:'상상하다',syn:['picture','envision']}]}]},
worry:{ipa:'ˈwɜːri',pos:[{p:'동사',s:[{en:'to keep thinking about problems',ko:'걱정하다',syn:['fret']}]}]},
notice:{ipa:'ˈnoʊtɪs',pos:[{p:'동사',s:[{en:'to become aware of something',ko:'알아차리다',syn:['spot','observe']}]}]},
curb:{ipa:'kɜːrb',pos:[{p:'명사',s:[{en:'the raised edge of a pavement',ko:'(인도의) 연석',syn:['kerb']}]}]},
gutter:{ipa:'ˈɡʌtər',pos:[{p:'명사',s:[{en:'a channel at the side of a road for rainwater',ko:'(도로의) 배수로',syn:['drain']}]}]},
brave:{ipa:'breɪv',pos:[{p:'형용사',s:[{en:'willing to do something difficult or frightening',ko:'용감한',syn:['bold','fearless']}]}]},
slide:{ipa:'slaɪd',pos:[{p:'동사',s:[{en:'to move smoothly across a surface',ko:'미끄러지다',syn:['glide','slip']}]}]},
quiet:{ipa:'ˈkwaɪət',pos:[{p:'명사',s:[{en:'a state of calm with little noise',ko:'고요, 침묵',syn:['silence','calm']}]},{p:'형용사',s:[{en:'making very little noise',ko:'조용한',syn:['silent']}]}]}};
const CTX={nodded:'꾸벅 졸았다','nodded off':'꾸벅 졸았다',glanced:'힐끗 보았다',suspected:'짐작했다',imagining:'상상하는',worried:'걱정했다',noticed:'알아차린',braver:'더 용감한',slid:'미끄러져 지나갔다'};
const PHR={'which was only half true':'그건 반만 사실이었다','only half true':'반만 사실인','half true':'반만 사실인','like a slow film':'느린 영화처럼','the good kind of quiet':'좋은 종류의 고요'};
const AI={'My sister said I worried too much, which was only half true.':'화자는 언니 말을 반쯤 인정하면서 살짝 비틀어 받아쳐. ‘반만 맞다’는 건 걱정이 많은 건 맞지만 ‘너무’는 아니라는 자기변호로도, 그냥 담담한 인정으로도 읽혀.',
'A man across the street nodded off against the bakery window, and nobody woke him.':'‘nodded off’는 고개가 꾸벅 떨어지며 잠드는 그림이라 ‘잠들었다’보다 무방비하게 읽혀. 아무도 깨우지 않는다는 말은 도시의 무심함으로도, 오히려 놔두는 다정함으로도 볼 수 있어.'};
const AIF='(AI 해석 예시) 문장의 분위기와 화자의 태도를 여러 갈래로 풀어 주는 자리야. 실제 앱에선 버튼을 누를 때만 만들고 저장해 둬.';
const ALT={'nod off':[{e:'dozed off',k:'깜빡 졸다',n:'의지와 상관없이 스르르 조는 느낌. 고개 떨어지는 그림은 약해져.',ex:'He dozed off on the train.'},{e:'drifted off',k:'스르르 잠들다',n:'부드럽고 몽롱해서 장면이 더 서정적이 돼.',ex:'She drifted off during the film.'},{e:'fell asleep',k:'잠들다',n:'가장 중립적. 꾸벅이는 모습이 사라져.',ex:'The kid fell asleep in the car.'}],
glance:[{e:'peeked',k:'훔쳐보다',n:'몰래 보는 느낌이 강해져서 기사가 수상해 보여.',ex:'She peeked at the gift.'},{e:'looked',k:'보다',n:'중립적이라 ‘순간’의 느낌이 사라져.',ex:'He looked at the map.'},{e:'stared',k:'빤히 보다',n:'오래 응시라서 기사의 반응이 과장돼.',ex:'They stared at the sky.'}],
suspect:[{e:'guessed',k:'추측하다',n:'근거 없는 짐작에 가까워져.',ex:'I guessed the answer.'},{e:'knew',k:'알다',n:'확신이 생겨서 여운이 줄어.',ex:'I knew she was right.'},{e:'feared',k:'걱정하다',n:'미안함·불안이 섞여.',ex:'I feared it was too late.'}],
'which was only half true':[{e:'which was partly true',k:'일부만 맞는 말이었다',n:'담담하고 사실적이라 비트는 맛이 줄어.',ex:'The rumor was partly true.'},{e:'which wasn’t entirely wrong',k:'아주 틀린 말은 아니었다',n:'인정 쪽으로 기울어서 한발 물러서는 느낌.',ex:'His guess wasn’t entirely wrong.'},{e:'which was a half-truth',k:'반쪽짜리 진실이었다',n:'명사로 딱 잘라서 더 단호하고 냉소적이야.',ex:'The story was a half-truth.'}]};
ALT['lose track']=[{e:'forgot the count',k:'셈을 잊다',n:'잊었다는 쪽에 무게가 실려서 스르르 놓치는 느낌이 줄어.',ex:'I forgot the count halfway.'},{e:'lost count',k:'수를 놓치다',n:'거의 같지만 숫자에만 딱 붙어서 더 건조해.',ex:'She lost count of the days.'},{e:'gave up counting',k:'세기를 그만두다',n:'스스로 멈춘 거라 잠드는 듯한 자연스러움이 사라져.',ex:'He gave up counting the stars.'}];
ALT['more or less']=[{e:'mostly',k:'대체로',n:'더 확실하게 들려서 망설임이 줄어.',ex:'It was mostly fine.'},{e:'sort of',k:'뭐랄까',n:'구어체라 말투가 가볍고 어려 보여.',ex:'It sort of worked.'},{e:'barely',k:'간신히',n:'겨우 버틴 느낌이라 훨씬 위태로워져.',ex:'It barely worked.'}];
ALT['fall apart']=[{e:'kept breaking',k:'자꾸 부서졌다',n:'물건이 망가지는 느낌이 강해서 아이의 서툼보다 종이 탓처럼 들려.',ex:'The toy kept breaking.'},{e:'kept coming undone',k:'자꾸 풀렸다',n:'접힌 게 풀리는 그림이라 종이접기에 더 정확해.',ex:'My laces kept coming undone.'},{e:'kept collapsing',k:'자꾸 무너졌다',n:'규모가 커져서 과장스럽게 들려.',ex:'The tent kept collapsing.'}];
const ALTF=[{e:'(AI 대체 표현 자리)',k:'버튼을 누를 때만 생성',n:'다른 단어였다면 달라지는 결을 설명하는 자리야.',ex:'—'},{e:'(예시 2)',k:'—',n:'—',ex:'—'},{e:'(예시 3)',k:'—',n:'—',ex:'—'}];
if(typeof MAGI_ALTS!=='undefined')Object.assign(ALT,MAGI_ALTS);
if(typeof LALT!=='undefined')for(const k in LALT)if(!ALT[k])ALT[k]=LALT[k];
const altsFor=k=>ALT[k]||CACHE.alt[k]||ALT[k.split(' ')[0]]||ALTF;
const SEARCH=[{title:'The Perks of Being a Wallflower',author:'Stephen Chbosky',pub:'MTV Books',color:'#e2dc0a'},{title:'The Fault in Our Stars',author:'John Green',pub:'Dutton',color:'#6ec6e8'},{title:'The Little Prince',author:'Antoine de Saint-Exupéry',pub:'Harcourt',color:'#f2c14e'},{title:'Norwegian Wood',author:'Haruki Murakami',pub:'Vintage',color:'#2f6b3a'},{title:'Little Women',author:'Louisa May Alcott',pub:'Penguin Classics',color:'#c97b84'}];
const IRR={slid:'slide',took:'take',said:'say',came:'come',woke:'wake',sat:'sit',kept:'keep',told:'tell',fell:'fall',drank:'drink',lost:'lose',falling:'fall',was:'be',were:'be',braver:'brave'};
function lemma(w){w=w.toLowerCase().replace(/’/g,"'");if(DICT[w])return w;if(IRR[w])return IRR[w];
 const R=[[/ied$/,'y'],[/ies$/,'y'],[/([a-z])\1ed$/,'$1'],[/ed$/,'e'],[/ed$/,''],[/([a-z])\1ing$/,'$1'],[/ing$/,'e'],[/ing$/,''],[/es$/,''],[/s$/,'']];
 for(const[re,r]of R){const c=w.replace(re,r);if(c!==w&&DICT[c])return c;}return w;}

// ===== 실제 연결: 사전 · 번역 · AI · 저장 =====
const API={deepl:false,ai:false};
const APIP=fetch('/api/status').then(r=>r.ok?r.json():{}).then(j=>{API.deepl=!!j.deepl;API.ai=!!j.ai;API.kr=!!j.kr;}).catch(()=>{});
const CACHE={dict:{},tr:{},ai:{},alt:{}};
const POSKO={noun:'명사',verb:'동사',adjective:'형용사',adverb:'부사',pronoun:'대명사',preposition:'전치사',conjunction:'접속사',interjection:'감탄사',phrase:'구',determiner:'한정사'};
function candidates(w){w=w.toLowerCase().replace(/’/g,"'");const out=[w];if(IRR[w])out.push(IRR[w]);
 for(const[re,r]of[[/ied$/,'y'],[/ies$/,'y'],[/([a-z])\1ed$/,'$1'],[/ed$/,'e'],[/ed$/,''],[/([a-z])\1ing$/,'$1'],[/ing$/,'e'],[/ing$/,''],[/es$/,''],[/s$/,''],[/er$/,''],[/est$/,'']]){const c=w.replace(re,r);if(c!==w&&c.length>1&&!out.includes(c))out.push(c);}return out;}
async function dictFetch(word){const cd=CACHE.dict[word];if(cd===null||(cd&&cd.v===2))return cd;
 try{const r=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(word));if(r.status===404){CACHE.dict[word]=null;return null;}if(!r.ok)return DICT[word]||undefined;const j=await r.json();
  const ipa=(j[0].phonetic||((j[0].phonetics||[]).find(x=>x.text)||{}).text||'').replace(/^\/|\/$/g,'');const pos=[];
  for(const e of j)for(const m of e.meanings){let g=pos.find(x=>x.en===m.partOfSpeech);if(!g){g={p:POSKO[m.partOfSpeech]||m.partOfSpeech,en:m.partOfSpeech,s:[],gs:[]};pos.push(g);}(m.synonyms||[]).forEach(x=>{if(!g.gs.includes(x)&&x!==word)g.gs.push(x);});
   for(const d of m.definitions)g.s.push({en:d.definition,ko:null,ex:d.example||'',syn:(d.synonyms||[]).filter((x,i,a)=>a.indexOf(x)===i&&x!==word).slice(0,5)});}
   pos.forEach(g=>{const own=new Set(g.s.flatMap(x=>x.syn));g.gs=g.gs.filter(x=>!own.has(x)).slice(0,8);});
  const au=j.flatMap(e=>e.phonetics||[]).map(p=>p.audio).filter(Boolean).sort((a,b)=>(/-us\./.test(b)?1:0)-(/-us\./.test(a)?1:0))[0]||'';const ent={ipa,pos,au,src:'api',v:2};CACHE.dict[word]=ent;saveSoon();return ent;}catch(e){return DICT[word]||undefined;}}
async function resolveEntry(sh){if(sh.entry)return;const ws=sh.key.split(' ').filter(Boolean);
 const tries=ws.length>1?[sh.key,...candidates(ws[0]).slice(1).map(c=>[c,...ws.slice(1)].join(' '))]:candidates(sh.key);
 for(const w of tries.slice(0,6)){const e=await dictFetch(w);if(e){sh.entry=e;sh.lem=w;return;}if(e===undefined){sh.offline=true;return;}}
 if(ws.length>1)for(const w of candidates(ws[0]).slice(0,4)){const e=await dictFetch(w);if(e){sh.entry=e;sh.lem=w;sh.head=true;return;}if(e===undefined){sh.offline=true;return;}}
 sh.lem=sh.key;}
const pendingTr=new Set();
async function translate(texts){const need=texts.filter(t=>t&&!DEEPL[t]&&!(t in CACHE.tr)&&!pendingTr.has(t));
 if(need.length&&API.deepl){need.forEach(t=>pendingTr.add(t));try{const r=await fetch('/api/translate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({texts:need})});if(r.ok){const j=await r.json();need.forEach((t,i)=>CACHE.tr[t]=j.translations[i]);saveSoon();}}catch(e){}need.forEach(t=>pendingTr.delete(t));}
 return texts.map(t=>DEEPL[t]||CACHE.tr[t]||null);}
function trOf(t){if(DEEPL[t]||CACHE.tr[t])return DEEPL[t]||CACHE.tr[t];if(API.deepl&&!pendingTr.has(t)){translate([t]).then(refreshSoft);return '번역 중…';}return API.deepl?'번역 중…':'(DeepL 연결 전)';}
let rsT;function refreshSoft(){clearTimeout(rsT);rsT=setTimeout(refreshNow,300);}
function refreshNow(){if(S.touch){rsT=setTimeout(refreshNow,300);return;}if(S.ov==='sheet'||S.ov==='wpop'){const sc=OV.querySelector('.sheet')?.scrollTop;renderOv();const sh=OV.querySelector('.sheet');if(sh&&sc)sh.scrollTop=sc;}else if(S.route.n==='card'){const bd=$('.body'),st=bd&&bd.scrollTop;render();if($('.body'))$('.body').scrollTop=st;}}
async function fillKo(e){if(!e||!API.deepl)return;const list=e.pos.flatMap(p=>p.s).filter(x=>!x.ko).slice(0,15);if(!list.length)return;const out=await translate(list.map(x=>x.en));list.forEach((x,i)=>x.ko=out[i]);}
async function aiCall(task,payload){const key=task+'|'+JSON.stringify(payload);if(CACHE.ai[key])return CACHE.ai[key];await APIP;if(!API.ai)return null;API.err='';
 try{const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({task,...payload})});const j=await r.json().catch(()=>({}));if(!r.ok){API.err=j.error||('HTTP '+r.status);return null;}if(j.result&&(!Array.isArray(j.result)||j.result.length)){CACHE.ai[key]=j.result;saveSoon();}else API.err='빈 응답';return j.result;}catch(e){API.err=String(e.message||e);return null;}}
async function ensureAlts(key,phrase,sentence){if(ALT[key]||CACHE.alt[key])return;const r=await aiCall('alts',{phrase,sentence});if(Array.isArray(r)&&r.length){CACHE.alt[key]=r.slice(0,3);saveSoon();}}
// 저장 (IndexedDB · 이 기기 브라우저 안)
const DB={o:null,open(){return this.o||(this.o=new Promise((res,rej)=>{const r=indexedDB.open('omgini',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}));},
 async get(k){const d=await this.open();return new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(null);});},
 async set(k,v){const d=await this.open();return new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>res();});},
 async setMany(m,del=[]){const d=await this.open();return new Promise(res=>{const t=d.transaction('kv','readwrite'),os=t.objectStore('kv');for(const[k,v]of m)os.put(v,k);for(const k of del)os.delete(k);t.oncomplete=()=>res();t.onerror=()=>res();});}};
let saveT;function saveSoon(){clearTimeout(saveT);saveT=setTimeout(saveNow,700);}

function seedLib(o){const b=mkBook({title:o.title,author:o.author,pub:o.pub,color:o.color,my:o.my});
 o.pages.forEach(([n,sub,paras])=>addParas(b,n,sub,paras));Object.assign(b.ko,o.ko);
 const nz=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
 const find=(ph,from=0)=>{const ws=ph.split(' ').map(nz);for(let i=from;i<=b.toks.length-ws.length;i++){if(ws.every((w,k)=>nz(b.toks[i+k].w)===w))return i;}return -1;};
 o.words.forEach(([ph,lemma,pos,gloss])=>{const i=find(ph);if(i<0)return;const t=i+ph.split(' ').length-1;
  S.cards.push({id:nid('c'),bookId:b.id,lemma,pos,gloss,raw:false,uses:[{sid:b.toks[i].sid,from:i,to:t,form:b.toks.slice(i,t+1).map(x=>x.w).join(' ').replace(/[^A-Za-z’' -]+$/,'').replace(/^[^A-Za-z]+/,'')}]});});
 o.scraps.forEach(([a,z])=>{const i=find(a);if(i<0)return;const j=find(z,i);if(j<0)return;const t=j+z.split(' ').length-1;
  b.scraps.push({id:nid('s'),from:i,to:t,ch:b.toks[i].ch,text:b.toks.slice(i,t+1).map(x=>x.w).join(' '),color:b.scol[b.scraps.length%b.scol.length]});});
 o.notes.forEach(([ph,note])=>{const st=b.sents.find(x=>x.text.includes(ph));if(st)b.notes[st.sid]=note;});
 return b;}
function seedLibAll(){if(typeof LIB==='undefined')return;const isA=b=>/alice/i.test(b.title||'');
 const keep=S.books.filter(isA),gone=new Set(S.books.filter(b=>!isA(b)).map(b=>b.id));
 const hadA=keep.length>0;S.books=keep;S.cards=S.cards.filter(c=>!gone.has(c.bookId));
 LIB.forEach(o=>{if(/alice/i.test(o.title)&&hadA)return;seedLib(o);});
 [...LIB].reverse().forEach(o=>{const b=S.books.find(b=>/alice/i.test(o.title)?/alice/i.test(b.title):b.title===o.title);if(b)b.added=U++;});}

// ===== 표지 사진 범위 고르기: 2:3 틀 안에서 끌어서 옮기고, 두 손가락·슬라이더로 확대 =====
const CFW=240,CFH=360;
function openCrop(u,ok,no,live){const im=new Image();im.onload=()=>{S.crop={u,iw:im.width,ih:im.height,z:1,x:0,y:0,ok,no,live};cropClamp(true);S.ov='crop';renderOv();bindCrop();};im.src=u;}
function cropBase(){const c=S.crop;return Math.max(CFW/c.iw,CFH/c.ih);}
function cropClamp(center){const c=S.crop,k=cropBase()*c.z,w=c.iw*k,h=c.ih*k;if(center){c.x=(CFW-w)/2;c.y=(CFH-h)/2;}c.x=Math.min(0,Math.max(CFW-w,c.x));c.y=Math.min(0,Math.max(CFH-h,c.y));}
function cropPaint(){const c=S.crop,i=$('#cimg');if(!c||!i)return;const k=cropBase()*c.z;i.style.width=c.iw*k+'px';i.style.height=c.ih*k+'px';i.style.transform=`translate(${c.x}px,${c.y}px)`;if(c.live){clearTimeout(S.cropT);S.cropT=setTimeout(()=>{if(S.crop===c&&$('#cimg'))c.live(cropOut());},220);}const z=$('#czoom');if(z&&document.activeElement!==z)z.value=c.z;}
function cropZoom(z,cx=CFW/2,cy=CFH/2){const c=S.crop,k0=cropBase()*c.z;c.z=Math.min(4,Math.max(1,z));const k1=cropBase()*c.z;c.x=cx-(cx-c.x)*k1/k0;c.y=cy-(cy-c.y)*k1/k0;cropClamp();cropPaint();}
function bindCrop(){const fr=$('#cfr');if(!fr)return;cropPaint();const P=new Map();let d0=0,z0=1;
 const pos=e=>{const r=fr.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
 fr.addEventListener('pointerdown',e=>{fr.setPointerCapture(e.pointerId);P.set(e.pointerId,pos(e));if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a.x-b.x,a.y-b.y);z0=S.crop.z;}});
 fr.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=pos(e),o=P.get(e.pointerId);P.set(e.pointerId,p);const c=S.crop;
  if(P.size===1){c.x+=p.x-o.x;c.y+=p.y-o.y;cropClamp();cropPaint();}
  else if(P.size===2){const[a,b]=[...P.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(d0)cropZoom(z0*d/d0,(a.x+b.x)/2,(a.y+b.y)/2);}});
 const up=e=>{P.delete(e.pointerId);if(P.size<2)d0=0;};fr.addEventListener('pointerup',up);fr.addEventListener('pointercancel',up);
 fr.addEventListener('wheel',e=>{e.preventDefault();const p=pos(e);cropZoom(S.crop.z*(e.deltaY<0?1.08:1/1.08),p.x,p.y);},{passive:false});
 const z=$('#czoom');if(z)z.addEventListener('input',()=>cropZoom(+z.value));}
function cropOut(){const c=S.crop,k=cropBase()*c.z,cv=document.createElement('canvas');cv.width=640;cv.height=960;const x=cv.getContext('2d'),im=$('#cimg');x.drawImage(im,-c.x/k,-c.y/k,CFW/k,CFH/k,0,0,640,960);return cv.toDataURL('image/jpeg',.86);}

// ===== PC: 화면 키보드를 눌러서 한글 쓰기 (두벌식 조합) =====
const HC='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',HV='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',HJ=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const HVV={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ'},HJJ={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
const HSH={'ㅂ':'ㅃ','ㅈ':'ㅉ','ㄷ':'ㄸ','ㄱ':'ㄲ','ㅅ':'ㅆ','ㅐ':'ㅒ','ㅔ':'ㅖ'};
const hSyl=(c,v,j)=>String.fromCharCode(0xAC00+(c*21+v)*28+j);
function hAdd(t,ch){const L=t.slice(-1),P=t.slice(0,-1),code=L.charCodeAt(0)-0xAC00,isS=code>=0&&code<11172;
 if(HV.includes(ch)){
  if(isS){const j=code%28,v=(code/28|0)%21,c=code/588|0;
   if(j){const jj=HJ[j],sp=Object.entries(HJJ).find(([k,x])=>x===jj);let keep=0,mv=jj;if(sp){keep=HJ.indexOf(sp[0][0]);mv=sp[0][1];}const ci=HC.indexOf(mv);if(ci<0)return t+ch;return P+hSyl(c,v,keep)+hSyl(ci,HV.indexOf(ch),0);}
   const vv=HVV[HV[v]+ch];if(vv)return P+hSyl(c,HV.indexOf(vv),0);return t+ch;}
  const ci=HC.indexOf(L);if(L&&ci>=0)return P+hSyl(ci,HV.indexOf(ch),0);
  const vv=HVV[L+ch];if(vv)return P+vv;return t+ch;}
 if(isS){const j=code%28,base=code-j;
  if(!j){const ji=HJ.indexOf(ch);if(ji>0)return P+String.fromCharCode(0xAC00+base+ji);return t+ch;}
  const jj=HJJ[HJ[j]+ch];if(jj)return P+String.fromCharCode(0xAC00+base+HJ.indexOf(jj));}
 return t+ch;}
let KSH=false;
PH.addEventListener('pointerdown',e=>{const k=e.target.closest('.kbd .kk');if(!k)return;e.preventDefault();
 const ed=$('#edx')||document.querySelector('#ml .mt'),ta=ed&&ed.tagName==='TEXTAREA';if(!ed)return;
 const get=()=>ta?ed.value:ed.textContent.replace(/ /g,' '),put=v=>{if(ta){ed.value=v;ed.setSelectionRange(v.length,v.length);}else{ed.textContent=v;caretEnd(ed);}ed.dispatchEvent(new Event('input',{bubbles:true}));if(ta&&typeof autoH==='function')autoH(ed);};
 ed.focus();k.classList.add('kp');setTimeout(()=>k.classList.remove('kp'),120);
 const kind=k.dataset.k;
 if(kind==='shift'){KSH=!KSH;k.classList.toggle('on',KSH);return;}
 if(kind==='bs'){put(get().slice(0,-1));return;}
 if(kind==='sp'){put(get()+' ');return;}
 if(kind==='en'){if(ta)put(get()+'\n');else ed.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));return;}
 let ch=k.textContent.trim();if(!(HC.includes(ch)||HV.includes(ch)))return;
 if(KSH){ch=HSH[ch]||ch;KSH=false;const sh=k.parentElement.parentElement.querySelector('[data-k=shift]');if(sh)sh.classList.remove('on');}
 put(hAdd(get(),ch));});

// ===== PC: 폰 화면이 창 높이에 맞게 (스크롤 없이 전체가 보이게) =====
function fitPh(){if(innerWidth<=430){PH.style.zoom='';return;}const z=Math.min(1,(innerHeight-24)/(852+0));PH.style.zoom=z<1?String(z):'';}
addEventListener('resize',fitPh);fitPh();
// ===== 예시 책: 오 헨리 「크리스마스 선물」 (퍼블릭 도메인) + 단어장·스크랩·메모 =====
function seedMagi(){if(typeof MAGI==='undefined')return;const b=mkBook({title:'The Gift of the Magi',author:'O. Henry',pub:'1905',color:'#1F5A7A'});
 MAGI.forEach(([n,sub,paras])=>addParas(b,n,sub,paras));
 const nz=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
 const find=(ph,from=0)=>{const ws=ph.split(' ').map(nz);for(let i=from;i<=b.toks.length-ws.length;i++){if(ws.every((w,k)=>nz(b.toks[i+k].w)===w))return i;}return -1;};
 MAGI_WORDS.forEach(([ph,lemma,pos,gloss])=>{const i=find(ph);if(i<0)return;const len=ph.split(' ').length,t=i+len-1;
  S.cards.push({id:nid('c'),bookId:b.id,lemma,pos,gloss,raw:false,uses:[{sid:b.toks[i].sid,from:i,to:t,form:b.toks.slice(i,t+1).map(x=>x.w).join(' ').replace(/[^A-Za-z’' ]+$/,'')}]});});
 MAGI_SCRAPS.forEach(([a,z])=>{const i=find(a);if(i<0)return;const j=find(z,i);if(j<0)return;const t=j+z.split(' ').length-1;
  b.scraps.push({id:nid('s'),from:i,to:t,ch:b.toks[i].ch,text:b.toks.slice(i,t+1).map(x=>x.w).join(' '),color:b.scol[b.scraps.length%b.scol.length]});});
 MAGI_NOTES.forEach(([ph,note])=>{const st=b.sents.find(x=>x.text.includes(ph));if(st)b.notes[st.sid]=note;});
 return b;}
let BKLOADED=false;// 저장: 책은 한 권씩 따로 · 바뀐 책만 다시 씀 (무게 줄이기)
const SAVED=new Map();let SAVED_IDS=null;
function bookRest(b){const{sents,toks,...rest}=b;return rest;}
function saveNow(){if(BKLOADED)return;try{const m=[],ids=S.books.map(b=>b.id);
 for(const b of S.books){const r=bookRest(b),j=JSON.stringify(r);if(SAVED.get(b.id)!==j){m.push(['bk:'+b.id,r]);SAVED.set(b.id,j);}}
 const del=(SAVED_IDS||[]).filter(id=>!ids.includes(id)).map(id=>'bk:'+id);del.forEach(k=>SAVED.delete(k.slice(3)));SAVED_IDS=ids;
 m.push(['state2',{v:2,U,seeds:S.seeds||[],ids,cards:S.cards,cache:CACHE}]);DB.setMany(m,del);}catch(e){}}
async function loadState(){try{if(location.search.includes('reset')){await new Promise(r=>{const q=indexedDB.deleteDatabase('omgini');q.onsuccess=q.onerror=q.onblocked=()=>r();});DB.o=null;const keep=location.search.includes('sample');history.replaceState(null,'',location.pathname);if(!keep){S.books=[];S.cards=[];}return false;}
 const st=await DB.get('state2');if(st&&st.ids&&!st.books){const bs=await Promise.all(st.ids.map(id=>DB.get('bk:'+id)));st.books=bs.filter(Boolean);st.books.forEach(b=>SAVED.set(b.id,JSON.stringify(b)));SAVED_IDS=st.ids.slice();}
 if(st&&st.books){U=Math.max(U,st.U||0)+1;S.books=st.books;S.books.forEach(build);S.cards=st.cards||[];S.seeds=st.seeds||[];Object.assign(CACHE,st.cache||{});delete CACHE.krs;delete CACHE.krv;return true;}if(!location.search.includes('sample')){S.books=[];S.cards=[];}}catch(e){S.books=[];S.cards=[];}return false;}

// ---------- 데이터 ----------
const S={route:{n:'shelf'},hist:[],books:[],cards:[],sortT:false,ov:null,sheet:null};
const book=id=>S.books.find(b=>b.id===id);
// 새 디자인(B안: 넘기는 책장 + 유리 시트) · 예전 디자인으로 돌아가기 가능
let UI2=true;try{UI2=localStorage.getItem('omgini-ui')!=='a';}catch(e){}
// EN/한: 어디서 바꾸든 하나로, 앱을 다시 열어도 기억
try{const l=localStorage.getItem('omgini-lang');if(l==='ko'||l==='en')S.shelfLang=l;}catch(e){}
function setLang(l){S.shelfLang=l;try{localStorage.setItem('omgini-lang',l);}catch(e){}}
function mixW(hex,t){const m=/^#?([0-9a-f]{6})$/i.exec(String(hex||''));if(!m)return'#F3F2EF';const n=parseInt(m[1],16),f=c=>Math.round(c+(255-c)*t);return`rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`;}
// 표지 사진이 있으면 사진에서 평균 색을 뽑아 배경으로
const AVGQ=new Set();function avgImg(o,key,url){if(o[key]||AVGQ.has(url))return;AVGQ.add(url);const im=new Image();if(!/^data:/.test(url))im.crossOrigin='anonymous';
 im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');x.drawImage(im,0,0,12,12);const d=x.getImageData(0,0,12,12).data;let r=0,g=0,bl=0,n=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];bl+=d[i+2];n++;}
  o[key]='#'+[r,g,bl].map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join('');saveSoon();applyTint();}catch(e){}};im.src=url;}
function tintOf(b,ko){if(ko){if(b.my.custom&&b.my.img){avgImg(b.my,'avg',b.my.img);if(b.my.avg)return mixW(b.my.avg,.6);}return b.my.custom&&b.my.color?mixW(b.my.color,.7):'#F1EEE8';}
 if(b.cover.img){avgImg(b.cover,'avg',b.cover.img);if(b.cover.avg)return mixW(b.cover.avg,.6);}return mixW(b.cover.color||'#e9e6e0',.72);}
// 앱 전체 배경: 책 안에서는 그 책 색, 밖에서는 따뜻한 회색
function applyTint(){const r=S.route,b=r.b?book(r.b):null;PH.classList.toggle('ui2',UI2);if(!UI2){PH.style.removeProperty('--tint');document.documentElement.style.background='';document.body.style.background='';const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content='#ffffff';return;}
 const ko=r.n==='kr'||(r.n==='book'&&r.lang==='ko')||((r.n==='shelf'||r.n==='omShelf')&&S.shelfLang==='ko');
 let t='#F3F2EF';if(b)t=tintOf(b,ko);else if(r.n==='shelf'||r.n==='omShelf'){const bs=sorted(),c=bs[S.cf||0];if(c)t=tintOf(c,ko);}
 PH.style.setProperty('--tint',t);if(r.n==='shelf'||r.n==='omShelf'){try{localStorage.setItem('omgini-bar',t);}catch(e){}}document.documentElement.style.background=t;document.body.style.background=t;const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=t;const w=$('#sfw')||$('.bk2');if(w&&!(w.id==='sfw'&&r.n!=='shelf'&&r.n!=='omShelf'))w.style.setProperty('--tint',t);}
function mkBook(o){const b={id:nid('b'),title:o.title,author:o.author||'',pub:o.pub||'',cover:{color:o.color||'#e9e5df',img:o.img||null},chs:[],ko:{},brk:{},notes:{},scraps:[],my:{title:o.my||'',tr:'쑤',color:'#2a2826',img:null,bg:'#ffffff',custom:false},pos:null,added:U++,sents:[],toks:[],scol:[...PCOL]};S.books.push(b);return b;}
function splitS(t){t=t.replace(/\s+/g,' ').trim();const m=t.match(/[^.!?]+[.!?]+[”"’']?/g)||[];const rest=t.slice(m.join('').length).trim();const o=m.map(s=>s.trim()).filter(Boolean);if(rest)o.push(rest);for(let i=0;i<o.length-1;i++)if(/(^|[\s(“"‘'])(Mr|Mrs|Ms|Dr|St)\.$/.test(o[i])){o[i]+=' '+o[i+1];o.splice(i+1,1);i--;}return o;}
function build(b){b.sents=[];b.toks=[];b.chs.forEach(ch=>ch.paras.forEach((pt,pi)=>splitS(pt).forEach((s,si)=>{const st={sid:`${ch.n}.${pi}.${si}`,ch:ch.n,pi,text:s,from:b.toks.length};s.split(' ').filter(Boolean).forEach(w=>b.toks.push({w,sid:st.sid,ch:ch.n}));st.to=b.toks.length-1;b.sents.push(st);})));}
function addParas(b,n,sub,paras,noBuild){let ch=b.chs.find(c=>c.n===n);if(!ch){ch={n,sub:'',paras:[]};b.chs.push(ch);b.chs.sort((a,c)=>a.n-c.n);}if(sub)ch.sub=sub;ch.paras.push(...paras);if(!noBuild)build(b);}
const chLabel=ch=>`#${ch.n}${ch.sub?' · '+ch.sub:''}`;
const kt=(b,sid)=>(b.ko[sid]||'').trim();
const doneCount=b=>b.sents.filter(s=>kt(b,s.sid)).length;
const sentOf=(b,sid)=>b.sents.find(s=>s.sid===sid);
function curCh(b){const s=b.pos&&sentOf(b,b.pos);return s?s.ch:(b.chs[0]||{}).n;}
function isDark(h){const n=parseInt(h.slice(1),16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000<140;}
function coverHTML(b){if(b.cover.img)return`<div class=cv style="background-image:url(${b.cover.img})"></div>`;return`<div class="cv gen" style="background:${b.cover.color};color:${isDark(b.cover.color)?'#fff':INK}"><span>${esc(b.title)}</span><i class=ga>${esc(String(b.author||'').split(/[,&]/)[0].trim().split(/\s+/).pop()||'')}</i></div>`;}
function myCover(b){if(!b.my.custom)return`<div class="cv my line"><span class=mt>${esc(b.my.title||b.title)}</span><i class=ga>옮긴이</i></div>`;if(b.my.img)return`<div class=cv style="background-image:url(${b.my.img})"></div>`;return`<div class="cv my" style="background:${b.my.color};color:${isDark(b.my.color)?'#fff':INK}"><span class=mt>${esc(b.my.title||'제목 없음')}</span><i class=ga>옮긴이</i></div>`;}
function toast(m){TO.textContent=m;TO.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>TO.classList.remove('on'),1700);}
// 본문 그릴 때: 단어·스크랩 위치를 미리 한 번에 표로 (낱말마다 전체 단어장을 뒤지지 않게)
let UIX=null;function idxFor(b){const u=new Map(),s=new Map();for(const c of S.cards){if(c.bookId!==b.id)continue;c.uses.forEach((x,k)=>{if(x.via)return;for(let i=x.from;i<=x.to;i++)if(!u.has(i))u.set(i,{c,k});});}for(const x of b.scraps)if(!s.has(x.from))s.set(x.from,x);return{b,u,s};}
function useAt(b,i){if(UIX&&UIX.b===b)return UIX.u.get(i)||null;for(const c of S.cards){if(c.bookId!==b.id)continue;for(let k=0;k<c.uses.length;k++){const u=c.uses[k];if(!u.via&&i>=u.from&&i<=u.to)return{c,k};}}return null;}
const cardsIn=(b,sid)=>S.cards.filter(c=>c.bookId===b.id&&c.uses.some(u=>u.sid===sid));

// 샘플 책
const sb=mkBook({title:'The Late Bus (샘플)',author:'샘플 텍스트',pub:'옮긴이 출판',color:'#c9d6c3',my:'늦은 버스'});
addParas(sb,1,'',[S12.map(x=>x[0]).join(' '),S13.map(x=>x[0]).join(' ')]);
addParas(sb,2,'역에서',[S14.map(x=>x[0]).join(' ')]);
sb.my.color='#3d5a80';sb.my.custom=true;
sb.ko['1.0.0']='버스는 또 늦었고, 나는 연석에 앉아 빗물이 배수로로 접혀 드는 걸 바라봤다.';
sb.ko['1.0.1']='언니는 내가 걱정이 너무 많다고 했다. 반쯤만 맞는 말이었다.';
sb.ko['1.1.2']='그녀에게 할 말을 몇 번이고 그려 봤는데, 어느 쪽이든 나보다 용감하게 들렸다.';
sb.notes['1.0.3']='nod off = 구동사. against the window: ~에 기대어';
sb.notes['1.1.0']='as if + 과거완료: 마치 ~했던 것처럼';
(()=>{const s3=sentOf(sb,'1.0.3');let i=s3.from;while(sb.toks[i].w!=='nodded')i++;
 S.cards.push({id:nid('c'),bookId:sb.id,lemma:'nod off',pos:'동사',gloss:'(깜빡) 잠이 들다',raw:false,uses:[{sid:'1.0.3',from:i,to:i+1,form:'nodded off'}]});
 const s1=sentOf(sb,'1.0.1');let j=s1.from;while(sb.toks[j].w!=='which')j++;
 sb.scraps.push({id:nid('s'),from:j,to:s1.to,ch:1,text:'which was only half true.',color:PCOL[0]});})();
// --- 샘플 책 4권 더 (모두 직접 쓴 샘플 글) ---
function seedBook(o){const b=mkBook(o);o.chs.forEach(([n,sub,paras])=>{addParas(b,n,sub,paras.map(p=>p.map(x=>x[0]).join(' ')));paras.forEach(p=>p.forEach(([e,k])=>DEEPL[e]=k));});return b;}
function tokAt(b,sid,word){const s=sentOf(b,sid);for(let i=s.from;i<=s.to;i++)if(b.toks[i].w.replace(/[^A-Za-z’']/g,'')===word)return i;return s.from;}
function seedCard(b,sid,word,len,lemma,pos,gloss){const i=tokAt(b,sid,word);const form=b.toks.slice(i,i+len).map(x=>x.w).join(' ').replace(/[^A-Za-z’' ]+$/,'');let c=S.cards.find(c=>c.bookId===b.id&&c.lemma===lemma);if(!c){c={id:nid('c'),bookId:b.id,lemma,pos,gloss,raw:false,uses:[]};S.cards.push(c);}c.uses.push({sid,from:i,to:i+len-1,form});}
function seedScrap(b,sid,word,toEnd){const i=tokAt(b,sid,word),s=sentOf(b,sid);b.scraps.push({id:nid('s'),from:i,to:s.to,ch:s.ch,text:b.toks.slice(i,s.to+1).map(x=>x.w).join(' '),color:b.scol[b.scraps.length%b.scol.length]});}
const b2=seedBook({title:'Salt and Lanterns (샘플)',author:'샘플 작가 B',pub:'옮긴이 출판',color:'#e0a458',chs:[
 [1,'등대',[[['The lighthouse keeper counted the ships the way other people counted sheep.','등대지기는 다른 사람들이 양을 세듯 배를 셌다.'],['Most nights he lost track somewhere after forty.','대부분의 밤, 그는 마흔쯤 어딘가에서 숫자를 놓쳤다.'],['His daughter said that was the point.','딸은 그게 바로 핵심이라고 했다.'],['She left a lantern in the kitchen window every evening, just in case he forgot the way home.','그녀는 그가 집으로 오는 길을 잊을까 봐, 매일 저녁 부엌 창가에 등불을 하나 놓아두었다.']]]],
 [2,'소금',[[['The sea air left salt on everything they owned.','바닷바람은 그들이 가진 모든 것에 소금을 남겼다.'],['Even the letters in the drawer tasted faintly of it.','서랍 속 편지들에서조차 희미하게 그 맛이 났다.'],['He never threw them away.','그는 그것들을 한 번도 버리지 않았다.']]]]]});
b2.ko['1.0.0']='등대지기는 남들이 양을 세듯 배를 셌다.';b2.ko['1.0.1']='거의 매일 밤, 마흔 언저리에서 셈을 놓쳤다.';
seedCard(b2,'1.0.1','lost',2,'lose track','동사','(흐름·수를) 놓치다');seedScrap(b2,'1.0.3','just');seedScrap(b2,'2.0.1','tasted');
b2.notes['1.0.1']='lose track (of) = 세다가 놓치다. somewhere after forty: 정확하지 않은 수';b2.notes['1.0.3']='just in case + 절: 혹시 ~할까 봐';
const b3=seedBook({title:'The Quiet Year (샘플)',author:'샘플 작가 C',pub:'옮긴이 출판',color:'#c9b8e6',chs:[
 [1,'',[[['Nobody in our family talked about the year my brother stopped speaking.','우리 가족 중 누구도 오빠가 말을 멈춘 그해에 대해 이야기하지 않았다.'],['We filled the silence with radio shows and arguments about dinner.','우리는 라디오 프로그램과 저녁 메뉴 다툼으로 그 침묵을 채웠다.'],['It worked, more or less.','그건 그럭저럭 효과가 있었다.']],[['Then one morning he asked me to pass the butter, as if nothing had happened.','그러다 어느 아침, 오빠는 아무 일도 없었다는 듯 버터를 건네 달라고 했다.']]]]]});
seedCard(b3,'1.0.2','more',3,'more or less','부사','대체로, 그럭저럭');seedScrap(b3,'1.1.0','as');
b3.notes['1.1.0']='as if + 과거완료 — Late Bus #1이랑 같은 구조!';b3.notes['1.0.1']='fill A with B: A를 B로 채우다';
const b4=seedBook({title:'Paper Birds (샘플)',author:'샘플 작가 D',pub:'옮긴이 출판',color:'#6a8d73',chs:[
 [1,'교실',[[['Our teacher taught us to fold paper birds on the last day of school.','선생님은 학기 마지막 날 우리에게 종이 새 접는 법을 가르쳐 주셨다.'],['Mine kept falling apart.','내 것은 자꾸 흐트러졌다.'],['He told me that a crooked bird still counts.','선생님은 비뚤어진 새도 새로 친다고 말씀하셨다.']]]]]});
b4.my.title='종이 새';b4.ko['1.0.0']='마지막 수업 날, 선생님은 종이 새 접는 법을 알려 주셨다.';b4.ko['1.0.1']='내 새는 자꾸만 풀어졌다.';b4.ko['1.0.2']='선생님은 삐뚤어진 새도 새라고 하셨다.';
seedCard(b4,'1.0.1','falling',2,'fall apart','동사','흐트러지다, 부서지다');seedScrap(b4,'1.0.2','a');b4.notes['1.0.2']='count = (자동사) 중요하다, 셈에 들다';
mkBook({title:'Winter Orchard (샘플)',author:'샘플 작가 E',pub:'옮긴이 출판',color:'#1F5A7A'});
// --- 본문 더 채우기 ---
function more(b,n,sub,paras){addParas(b,n,sub,paras.map(p=>p.map(x=>x[0]).join(' ')));paras.forEach(p=>p.forEach(([e,k])=>DEEPL[e]=k));}
more(sb,2,'',[[['The station café was closing, so we sat on the steps instead.','역 카페가 문을 닫고 있어서, 우리는 대신 계단에 앉았다.'],['She told me about her new job, and I pretended not to be jealous.','그녀는 새 직장 이야기를 했고, 나는 질투 나지 않는 척했다.'],['Above us, the departure board flickered through cities neither of us had ever visited.','우리 위에서 출발 안내판이 둘 다 가 본 적 없는 도시들을 깜박이며 넘겼다.']]]);
more(sb,3,'돌아오는 길',[[['On the way home, the bus was nearly empty.','돌아오는 길, 버스는 거의 텅 비어 있었다.'],['I sat in the same seat by the window and watched my reflection instead of the city.','나는 같은 창가 자리에 앉아 도시 대신 창에 비친 내 얼굴을 바라봤다.'],['Somewhere between two stops, I realized I had forgotten to say the brave version of anything.','두 정거장 사이 어딘가에서, 나는 어떤 말도 용감한 버전으로는 하지 못했다는 걸 깨달았다.']],[['It was fine.','괜찮았다.'],['There would be other buses.','다른 버스는 또 올 테니까.']]]);
more(b2,1,'',[[['On stormy nights the lantern shook, but it never went out.','폭풍이 치는 밤이면 등불이 흔들렸지만, 꺼진 적은 없었다.'],['He liked to think it was stubborn, like her mother.','그는 그게 딸의 엄마처럼 고집이 세서라고 생각하고 싶었다.']]]);
more(b2,2,'',[[['Some of the letters were from his wife, and some were never sent.','편지 중 몇 통은 아내에게서 온 것이었고, 몇 통은 끝내 부치지 못한 것이었다.'],['He read one each winter, slowly, as if rationing them.','그는 매년 겨울 한 통씩, 아껴 먹듯 천천히 읽었다.']]]);
more(b2,3,'배',[[['The last ship of the season passed without sounding its horn.','그 계절의 마지막 배는 뱃고동도 울리지 않고 지나갔다.'],['He counted it anyway.','그는 그래도 그 배를 셌다.'],['Forty-one, he whispered, and for once he did not lose track.','마흔하나, 그가 속삭였고, 이번만은 셈을 놓치지 않았다.']]]);
more(b3,1,'',[[['I passed it to him without a word.','나는 아무 말 없이 버터를 건넸다.'],['Our mother put down her spoon very carefully, the way you set down something that might break.','엄마는 깨질지도 모르는 걸 내려놓듯, 아주 조심스럽게 숟가락을 내려놓았다.']]]);
more(b3,2,'라디오',[[['Later he told me he had been listening the whole time.','나중에 오빠는 그동안 내내 듣고 있었다고 말했다.'],['To the radio, to the arguments, to me reading aloud in the next room.','라디오도, 다툼도, 옆방에서 내가 소리 내어 읽던 것도.']],[['I asked why he had stopped.','나는 왜 말을 멈췄었냐고 물었다.'],['He shrugged and said the words had felt too heavy to carry for a while.','오빠는 어깨를 으쓱하며, 한동안 말이 들고 다니기엔 너무 무거웠다고 했다.']]]);
more(b4,1,'',[[['By the end of the hour, the windowsill was crowded with birds of every color.','수업이 끝날 무렵, 창턱은 온갖 색의 새들로 북적였다.'],['Mine was the only one leaning sideways.','옆으로 기운 건 내 새 하나뿐이었다.']]]);
more(b4,2,'여름',[[['I kept it on my desk all summer.','나는 여름 내내 그 새를 책상 위에 두었다.'],['Every time I looked at it, it seemed a little less crooked.','볼 때마다 조금씩 덜 비뚤어져 보였다.'],['Maybe it was learning to stand, or maybe I was learning to look.','새가 서는 법을 배우고 있었는지, 내가 보는 법을 배우고 있었는지는 모르겠다.']]]);
Object.assign(b4.ko,{'1.1.0':'수업이 끝날 즈음 창턱은 알록달록한 새들로 붐볐다.','1.1.1':'옆으로 기운 새는 내 것뿐이었다.','2.0.0':'여름 내내 그 새를 책상에 올려 두었다.','2.0.1':'볼 때마다 조금씩 덜 삐뚤어 보였다.','2.0.2':'새가 서는 법을 익힌 건지, 내가 보는 법을 익힌 건지 모르겠다.'});
const b5=S.books.find(x=>x.title.startsWith('Winter Orchard'));
more(b5,1,'눈 아래',[[['The orchard was asleep under the snow, but my grandfather walked it every morning anyway.','과수원은 눈 아래 잠들어 있었지만, 할아버지는 그래도 매일 아침 그곳을 걸었다.'],['He said trees remember who visits them.','할아버지는 나무들이 누가 찾아오는지 기억한다고 했다.'],['I did not believe him, but I went along.','나는 믿지 않았지만, 따라나섰다.'],['Our boots left two lines of holes, one deep and one shallow.','우리 장화는 두 줄의 구멍을 남겼다. 하나는 깊고, 하나는 얕았다.']]]);
seedScrap(b2,'3.0.2','and');seedScrap(b3,'2.1.1','the');b3.notes['2.1.1']='too ~ to …: …하기엔 너무 ~한';sb.notes['3.0.2']='the brave version of anything — 13번 문장 braver랑 이어짐';
// 기존 샘플 책에도 스크랩 하나 더
(()=>{const s=sentOf(sb,'2.0.3');let i=s.from;while(sb.toks[i].w!=='the')i++;sb.scraps.push({id:nid('s'),from:i,to:s.to,ch:2,text:'the good kind of quiet.',color:PCOL[1]});seedCard(sb,'1.1.0','glanced',1,'glance','동사','힐끗 보다');})();

// ---------- 라우팅 ----------
function tabOf(r){if(r.n==='book')return r.lang==='ko'?'om':'yeom';return({shelf:'yeom',add:'yeom',cap:'yeom',manual:'yeom',read:'yeom',omShelf:'om',omWork:'om',kr:'om',amShelf:'am',amBook:'am',card:'am',allSc:'am'})[r.n];}
const rootOf=t=>({n:t==='yeom'?'shelf':t==='om'?'omShelf':'amShelf'});
function reset(){S.edit=false;S.memo=false;S.medit=null;S.ed=null;closeOv(true);}
function go(r){S.hist.push(S.route);S.route=r;reset();render();}
function back(){S.route=S.hist.pop()||rootOf(S.tab);reset();render();}
// 내 얼굴 (앱 아이콘 캐릭터) — 나중에 꾸미기 설정이 여기로
function FACE(size){return`<button class=meface data-a=me aria-label="나" style="width:${size}px;height:${size}px">${FACESVG(size)}</button>`;}
function FACESVG(size){return`<svg viewBox="78 80 364 360" width="${size}" height="${size}"><path d="M275.85 113.338C352.924 113.338 415.404 175.819 415.404 252.893C415.404 255.078 415.351 257.253 415.252 259.414C416.132 259.297 417.03 259.236 417.942 259.236C429.153 259.236 438.241 268.324 438.241 279.535C438.241 290.746 429.153 299.834 417.942 299.834C414.403 299.834 411.075 298.927 408.178 297.334C389.618 352.619 337.386 392.447 275.85 392.447C198.776 392.447 136.295 329.967 136.295 252.893C136.295 175.819 198.776 113.338 275.85 113.338Z" fill="#FFEBDE"/><path d="M398.442 178.449C399.94 166.928 398.408 155.181 394.023 144.563C389.637 133.945 382.577 124.887 373.655 118.433C364.733 111.978 354.312 108.39 343.592 108.082C332.873 107.773 322.291 110.757 313.066 116.689C307.551 106.437 299.657 97.9319 290.17 92.0211C280.683 86.1103 269.935 83 258.995 83C248.055 83 237.307 86.1103 227.82 92.0211C218.333 97.9319 210.439 106.437 204.924 116.689C193.985 110.674 181.658 108.277 169.475 109.797C157.291 111.317 145.788 116.685 136.391 125.237C126.995 133.788 120.12 145.146 116.62 157.899C113.12 170.653 113.148 184.241 116.703 196.977C106.773 202.105 98.2639 209.98 92.0305 219.81C85.7971 229.64 82.0597 241.078 81.1942 252.974C80.3288 264.869 82.3659 276.801 87.1005 287.571C91.8351 298.341 99.1003 307.567 108.165 314.322C102.932 323.762 99.8931 334.441 99.3102 345.439C98.7273 356.437 100.618 367.424 104.819 377.452C109.02 387.481 115.405 396.251 123.425 403.006C131.444 409.76 140.857 414.298 150.853 416.227C159.241 427.557 171.386 434.872 184.685 436.604C197.983 438.336 211.378 434.346 221.999 425.491C241.92 410.051 236.228 317.41 250.458 255.65C313.066 240.21 364.292 218.593 398.442 178.449Z" fill="#DED3AD"/><path d="M246 273L252.795 299.89L278.055 288.437L261.268 310.515L285.972 323.123L258.244 323.764L263.789 350.94L246 329.661L228.211 350.94L233.756 323.764L206.028 323.123L230.732 310.515L213.945 288.437L239.205 299.89L246 273Z" fill="#18B26B"/></svg>`;}
const TI={book:'<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H17a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 1 2-2h11v2.5H7"/>',arrow:'<path d="M4.5 15.5C6 10 10.5 7.2 17 8.2"/><path d="m13.6 4.8 3.8 3.5-3.6 3.8"/>',note:'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>'};
function tabs(){return`<div class=tabs>${[['yeom','서재','book'],['om','옮기기','arrow'],['am','노트','note']].map(([k,l,ic])=>`<button class="${S.tab===k?'on':''}${ic==='arrow'?' tmid':''}" data-a=tab data-t=${k} aria-label="${l}"><span class=ti><svg viewBox="0 0 24 24" width=24 height=24 fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round>${TI[ic]}</svg></span><span class=tl>${l}</span></button>`).join('')}</div>`;}
let lastRoute=null,keep=null;
function render(){const r=S.route;if(MP&&(MP.b!==r.b||!['read','omWork','kr'].includes(r.n)))MP=null;S.tab=tabOf(r);const b=r.b?book(r.b):null;
 keep=(r===lastRoute&&$('#rb'))?scrollAnchor($('#rb')):null;lastRoute=r;
 const V={shelf:vShelf,add:vAdd,book:()=>vBook(b,r.lang||'en'),cap:vCap,manual:vMan,read:()=>vRead(b),omShelf:vOmShelf,omWork:()=>vOm(b),kr:()=>vKr(b),amShelf:vAm,card:()=>vCard(S.cards.find(c=>c.id===r.c))};
 if(b&&['read','omWork','kr'].includes(r.n)&&r.ch==null)r.ch=viewCh(b,r);
 const nk=r.n+'|'+(r.b||'')+'|'+(r.lang||'')+'|'+(r.ch??''),enter=S._nk!==nk;S._nk=nk;
 const held=UI2?segHold():[];SC.innerHTML=V[r.n]();if(held.length)segKeep(held);after(r,b);if(UI2&&(r.n==='shelf'||r.n==='omShelf')){S.bkFull=false;cfBind();}if(UI2&&r.n==='book')bk2Bind();if(UI2&&r.n==='amShelf'&&AM.seg==='s')deckBind();applyTint();if(UI2)segSync();
 if(enter){const RMODE=['read','omWork','kr'],mo=S._pb===r.b&&RMODE.includes(r.n)&&RMODE.includes(S._pn)&&S._pn!==r.n;const first=!S._shown&&/Shelf$|^shelf$/.test(r.n);if(first)S._shown=true;SC.classList.remove('enter','first','menter');void SC.offsetWidth;SC.classList.add(mo?'menter':'enter');if(first)SC.classList.add('first');clearTimeout(S._enT);S._enT=setTimeout(()=>SC.classList.remove('enter','first','menter'),900);}S._pn=r.n;S._pb=r.b;}

// ---------- 서재 ----------
function sorted(){return[...S.books].sort(S.sortT?(a,c)=>a.title.localeCompare(c.title):(a,c)=>c.added-a.added);}
const GSVG={back:'<svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.9 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>',note:'<svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M6 3.5h9l3 3V20.5H6z"/><path d="M9 10h6M9 13.5h6M9 17h3.5"/></svg>',plus:'<svg width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.9 stroke-linecap=round aria-hidden=true><path d="M12 5v14M5 12h14"/></svg>',more:'<svg width=20 height=20 viewBox="0 0 24 24" fill=currentColor aria-hidden=true><circle cx=6 cy=12 r=1.6 /><circle cx=12 cy=12 r=1.6 /><circle cx=18 cy=12 r=1.6 /></svg>'};
function langSw(ko,act){return`<div class="lt gpill"><button class="${ko?'':'on'}" data-a=${act} data-l=en>EN</button><button class="${ko?'on':''}" data-a=${act} data-l=ko>한</button></div>`;}
function vShelf2(){const bs=sorted(),ko=S.shelfLang==='ko';if(S.cf==null||S.cf>=bs.length)S.cf=0;const cur=bs[S.cf];
 return`${SB}<div class="sfw${S.cfMenu?' mopen':''}${ko?' skr':''}" id=sfw style="--tint:${cur?tintOf(cur,ko):'#F3F2EF'}">
 <div class=sfl>${langSw(ko,'shelfLang')}</div>
 <div class=sfr><button class="gls gme" data-a=me aria-label="나">${FACESVG(34)}</button><button class=gls data-a=goNote aria-label="노트">${GSVG.note}</button></div>
 <div class=sfs id=sfs>${bs.map((b,i)=>`<div class=sfi data-i=${i} data-b=${b.id}><div class="fi${ko?' k':''}"><div class=face>${coverHTML(b)}</div><div class="face b">${myCover(b)}</div></div></div>`).join('')}</div>
 <div class=sft id=sft>${cur?`<div class=t>${esc(ko?(cur.my.title||cur.title):cur.title)}</div><div class=a>${esc(ko?cur.title:cur.author)}</div>`:`<div class=a>${ko?'아직 옮긴 책이 없어요':'아직 책이 없어요'}</div>`}</div>
 ${ko?'':`<button class="gls sfadd" data-a=goAdd aria-label="책 추가">${GSVG.plus}</button>`}
 </div>`;}
function cfLayout(){const w=$('#sfw');if(!w)return;const bs=sorted(),ko=S.shelfLang==='ko',i0=S.cf||0;
 w.querySelectorAll('.sfi').forEach(el=>{const o=+el.dataset.i-i0,a=Math.abs(o),s=Math.sign(o);let tf,op=1;
  if(a===0)tf='none';else if(a===1)tf=`translateX(${s*88}%) translateZ(-160px) rotateY(${-s*38}deg) scale(.8)`;else{tf=`translateX(${s*122}%) translateZ(-300px) rotateY(${-s*58}deg) scale(.66)`;op=0;}
  el.style.transform=tf;el.style.opacity=op;el.style.zIndex=10-a;el.style.pointerEvents=a>1?'none':'';el.classList.toggle('c',a===0);});
 const cur=bs[i0];if(cur){const tt=tintOf(cur,ko);try{localStorage.setItem('omgini-bar',tt);}catch(e){}w.style.setProperty('--tint',tt);PH.style.setProperty('--tint',tt);document.documentElement.style.background=tt;document.body.style.background=tt;const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=tt;const t=$('#sft');if(t)t.innerHTML=`<div class=t>${esc(ko?(cur.my.title||cur.title):cur.title)}</div><div class=a>${esc(ko?cur.title:cur.author)}</div>`;}}
function cfCenter(){const w=$('#sfw'),s=$('#sfs'),t=$('#sft'),c=w&&w.querySelector('.sfi');if(!w||!s||!c)return;const H=w.clientHeight,ch=c.offsetHeight,tot=ch+22+48,top=Math.max(64,(H-tot)/2);s.style.top=top+'px';s.style.height=ch+'px';if(t)t.style.top=(top+ch+22)+'px';}
function cfBind(){const w=$('#sfw');if(!w)return;cfLayout();cfCenter();requestAnimationFrame(cfCenter);let x0=null,sw=0;
 w.addEventListener('pointerdown',e=>{x0=e.clientX;});w.addEventListener('pointercancel',()=>{x0=null;});
 w.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>36){sw=Date.now();const n=sorted().length;S.cf=Math.max(0,Math.min(n-1,(S.cf||0)+(dx<0?1:-1)));cfLayout();}});
 w.addEventListener('click',e=>{if(Date.now()-sw<350){e.stopPropagation();return;}if(e.target.closest('[data-a]'))return;const it=e.target.closest('.sfi');
  if(it){e.stopPropagation();const i=+it.dataset.i;if(i!==S.cf){S.cf=i;cfLayout();return;}
   w.classList.add('opening');w.classList.remove('mopen');S.cfMenu=false;setTimeout(()=>go({n:'book',b:it.dataset.b,lang:S.shelfLang==='ko'?'ko':'en'}),360);return;}
  S.cfMenu=!w.classList.contains('mopen');w.classList.toggle('mopen',S.cfMenu);},true);}
function vShelf(){if(UI2)return vShelf2();const bs=sorted(),ko=S.shelfLang==='ko';
 return`${SB}<div class=shd><div class=lt><button class="${ko?'':'on'}" data-a=shelfLang data-l=en>EN</button><button class="${ko?'on':''}" data-a=shelfLang data-l=ko>한</button></div><div class=logo>${FACE(52)}</div><button class="ib notebtn" data-a=goNote aria-label="노트"><svg viewBox="0 0 24 24" width=24 height=24 fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round><rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/></svg></button></div>
 <div class=row1>${ko?'':'<button class=plus data-a=goAdd>+</button>'}<b>${bs.length}</b><span class=sp></span><button class=sort data-a=sort title="정렬">⇅</button></div>
 <div class=body><div class=grid id=shg>${bs.map((b,i)=>`<div class=bk style="--i:${i}" data-a=openBook data-b=${b.id} data-l=${ko?'ko':'en'}>${ko?myCover(b):coverHTML(b)}<div class=bt>${esc(ko?(b.my.title||b.title):b.title)}</div><div class=ba>${esc(b.author)}</div></div>`).join('')}</div></div>`;}
function vOmShelf(){S.shelfLang='ko';return vShelf();}

// ---------- 새 책 등록 ----------
let F;const resetF=()=>F={tab:'info',gq:'',gres:null,q:'',res:null,mode:'gen',img:null,color:'#e9e5df',title:'',author:'',pub:''};resetF();
function vAdd(){const prev=F.img?`<div class=cv style="background-image:url(${F.img})"></div>`:F.mode==='album'?`<div class="cv dash" data-a=pickCover>앨범에서 선택</div>`:`<div class="cv gen ${F.mode==='gen'?'dash':''}" style="background:${F.mode==='gen'?'#fff':F.color};color:${F.mode!=='gen'&&isDark(F.color)?'#fff':INK}"><span id=cvt>${esc(F.title||'제목을 입력하세요')}</span></div>`;
 const atabs=`<div class="seg addseg"><button class="${F.tab==='info'?'on':''}" data-a=addTab data-t=info>책 정보 검색</button><button class="${F.tab==='classic'?'on':''}" data-a=addTab data-t=classic>고전 원서 불러오기</button></div>`;
 if(F.tab==='classic')return`${SB}<div class=hd><button class=ib data-a=back>‹</button><div class=t>새 책 등록</div><span class=ib></span></div>${atabs}<div class=body>
 
 <div class=srow><input class=in id=gq placeholder="제목이나 작가" value="${esc(F.gq)}" enterkeyhint=search><button class="sbtn on" data-a=gsearch>검색</button></div>
 ${F.gloading?`<div class=oload><span class=spin></span>${esc(F.gloading)}</div>`:''}
 ${F.gres?(F.gres.length?`<div class=res>${F.gres.map((x,i)=>`<div class=ri data-a=gpick data-i=${i}><div class=rc style="background:#e9e5df;${x.img?`background-image:url(${x.img});background-size:cover;background-position:center`:''}"></div><div><div class=rt>${esc(x.title)}</div><div class=ra>${esc(x.author)}</div></div></div>`).join('')}</div>`:'<div class=ri0>찾는 고전이 없어요. 영어 제목으로 다시 찾아보세요.</div>'):''}
 <div style=height:80px></div></div>`;
 return`${SB}<div class=hd><button class=ib data-a=back>‹</button><div class=t>새 책 등록</div><span class=ib></span></div>${atabs}<div class=body>
 <div class=fl>책 검색</div><div class=srow><input class=in id=q placeholder="제목이나 저자로 검색" value="${esc(F.q)}"><button class="sbtn ${F.q?'on':''}" data-a=search>검색</button></div>
 ${F.searching?'<div class=oload><span class=spin></span>찾는 중</div>':''}${F.res?`<div class=res>${F.res.length?F.res.map((x,i)=>`<div class=ri data-a=pick data-i=${i}><div class=rc style="background:${x.color};${x.img?`background-image:url(${x.img});background-size:cover;background-position:center`:''}"></div><div><div class=rt>${esc(x.title)}</div><div class=ra>${esc(x.author)} · ${esc(x.pub)}</div></div></div>`).join(''):'<div class=ri0>검색 결과가 없어요. 닫고 아래에 직접 적어 주세요.</div>'}</div><button class=lnk data-a=closeRes>검색 닫기</button>`:
 `<div class=cvsel><button class="pl ${F.mode==='gen'?'on':''}" data-a=cmode data-m=gen>기본 표지</button><button class="pl ${F.mode==='album'?'on':''}" data-a=cmode data-m=album>앨범에서 선택</button></div><div style="width:140px;margin:0 auto">${prev}</div>
 <div class=fl>제목</div><input class=in data-f=title placeholder="책 제목을 입력하세요" value="${esc(F.title)}">
 <div class=fl>저자</div><input class=in data-f=author placeholder="저자를 입력하세요" value="${esc(F.author)}">
 <div class=fl>출판사</div><input class=in data-f=pub placeholder="출판사를 입력하세요" value="${esc(F.pub)}"><div style="height:100px"></div>`}
 </div><button class="fab txt" data-a=register>등록</button>`;}

// ---------- 책 상세 (EN / 한 뒤집기) ----------
function vBook(b,lang){if(UI2)return vBook2(b,lang);return vBook1(b,lang);}
function bookRows(b,ko){return b.chs.map(ch=>{let prev;if(ko){const s=b.sents.find(x=>x.ch===ch.n&&kt(b,x.sid));prev=s?`<div class="chp k">${esc(kt(b,s.sid))}</div>`:'<div class=chp>아직 안 옮김</div>';}else{const s=b.sents.find(x=>x.ch===ch.n);prev=`<div class=chp>${esc(s?s.text:'')}</div>`;}
  return`<div class=chrow data-a=chOpen data-n=${ch.n}><div class=chn><span>${esc(chLabel(ch))}</span><button class=chedit data-a=chSub data-n=${ch.n} aria-label="소제목 고치기">✎</button></div>${prev}</div>`;}).join('');}
function vBook2(b,lang){const ko=lang==='ko',d=doneCount(b),has=b.chs.length;
 const p=ko?(d?`<button class=bkp data-a=readKo>이어 읽기 · #${curCh(b)}</button><button class="bks gpill" data-a=goOm>옮기기</button>`:`<button class=bkp data-a=goOm>옮기기 시작</button>`):`<button class=bkp data-a=read>${b.pos?`이어 읽기 · #${curCh(b)}`:'읽기 시작'}</button><button class="bks gpill" data-a=goOm>옮기기</button>`;
 return`${SB}<div class=bk2 style="--tint:${tintOf(b,ko)}">
 <div class=bk2top><button class=gls data-a=back aria-label="서재로">${GSVG.back}</button><span class=sp></span><button class=gls data-a=info aria-label="책 정보">${GSVG.more}</button></div>
 <div class=flip2><div class="fi${ko?' k':''}" id=fi><div class=face>${coverHTML(b)}</div><div class="face b">${myCover(b)}</div></div></div>
 <div class=bk2sh><div class=hdl></div>
 <div class=bk2h><div class=bk2t><div class=btit>${esc(ko?(b.my.title||b.title):b.title)}</div><div class=bsub>${ko?esc(b.title):`${esc(b.author)}${b.pub?' · '+esc(b.pub):''}`}</div></div>${langSw(ko,'lang')}</div>
 ${!has?`<div class=empty>${ko?'EN에서 페이지를 먼저 등록해 주세요.':'아직 등록한 페이지가 없어요.'}</div>`:`<div class=bkcta>${p}</div><div class=chlist>${bookRows(b,ko)}${gutMore(b)}</div>`}
 <div style=height:90px></div></div>
 ${ko?'':`<button class="gls bk2add" data-a=fab aria-label="페이지 추가">${GSVG.plus}</button>`}</div>`;}
function bk2Bind(){const w=$('.bk2');if(!w)return;const sh=w.querySelector('.bk2sh');
 w.addEventListener('click',e=>{if(e.target.closest('.bk2sh')||e.target.closest('[data-a]'))return;A.back();});
 if(!sh)return;
 // 사전(.wpop)과 같은 규칙: 높이로 늘고 줄기 · 작게/크게/닫기 3단 스냅 · 위로 당기면 고무줄 · 같은 속도 기준과 곡선
 const fullH=()=>w.getBoundingClientRect().height*0.88;
 if(S.bkFull){sh.style.top='auto';sh.style.height=fullH()+'px';}
 let d=null;
 const st=(y,head)=>{const H=w.getBoundingClientRect().height;d={y0:y,H,head,on:false,pts:[{y,t:Date.now()}]};};
 const mv=(y,ev)=>{if(!d)return;const dy=y-d.y0;
  if(!d.on){if(Math.abs(dy)<6)return;const full=!!S.bkFull;if(!(d.head||(dy<0&&!full)||(dy>0&&sh.scrollTop<=0))){d=null;return;}d.on=true;d.y0=y;d.h0=sh.getBoundingClientRect().height;if(!S.bkFull)S.bkSmall=d.h0;}
  if(ev&&ev.cancelable)ev.preventDefault();const raw=d.h0-(y-d.y0),mx=d.H*0.94,h=Math.max(40,raw>mx?mx+(raw-mx)*0.2:raw);
  sh.style.transition='none';sh.style.top='auto';sh.style.height=h+'px';d.cur=h;d.pts.push({y,t:Date.now()});if(d.pts.length>5)d.pts.shift();};
 const en=()=>{const x=d;d=null;if(!x||!x.on)return;const a=x.pts[0],b=x.pts[x.pts.length-1],v=(b.y-a.y)/Math.max(1,b.t-a.t),h=x.cur||x.h0;
  const small=S.bkSmall||x.H*0.5,full=x.H*0.88;let t;
  if(v<-0.3)t=full;else if(v>0.3)t=h>small+30?small:0;else t=[0,small,full].reduce((p,c)=>Math.abs(c-h)<Math.abs(p-h)?c:p);
  sh.style.transition='height .32s cubic-bezier(.32,.72,0,1)';sh.style.height=t+'px';
  setTimeout(()=>{if(!t){S.bkFull=false;A.back();return;}S.bkFull=t===full;if(!S.bkFull){sh.style.transition='';sh.style.top='';sh.style.height='';}},290);};
 sh.addEventListener('touchstart',e=>st(e.touches[0].clientY,!!e.target.closest('.hdl,.bk2h')),{passive:true});
 sh.addEventListener('touchmove',e=>{if(d)mv(e.touches[0].clientY,e);},{passive:false});sh.addEventListener('touchend',en);sh.addEventListener('touchcancel',en);
 sh.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('button'))return;if(!e.target.closest('.hdl,.bk2h'))return;st(e.clientY,true);sh.setPointerCapture(e.pointerId);});
 sh.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&d)mv(e.clientY);});sh.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')en();});}
function vBook1(b,lang){const ko=lang==='ko',N=b.sents.length,d=doneCount(b),has=b.chs.length;
 const rows=b.chs.map(ch=>{let prev;if(ko){const s=b.sents.find(x=>x.ch===ch.n&&kt(b,x.sid));prev=s?`<div class="chp k">${esc(kt(b,s.sid))}</div>`:'<div class=chp>아직 안 옮김</div>';}else{const s=b.sents.find(x=>x.ch===ch.n);prev=`<div class=chp>${esc(s?s.text:'')}</div>`;}
  return`<div class=chrow data-a=chOpen data-n=${ch.n}><div class=chn><span>${esc(chLabel(ch))}</span><button class=chedit data-a=chSub data-n=${ch.n} aria-label="소제목 고치기">✎</button></div>${prev}</div>`;}).join('');
 return`${SB}<div class=hd2><button class=ib data-a=back>‹</button><span class=sp></span><div class=lt><button class="${ko?'':'on'}" data-a=lang data-l=en>EN</button><button class="${ko?'on':''}" data-a=lang data-l=ko>한</button></div><button class=ib data-a=info>⋯</button></div>
 <div class=body><div class=flip><div class="fi${ko?' k':''}" id=fi><div class=face>${coverHTML(b)}</div><div class="face b">${myCover(b)}</div></div></div>
 <div class=btit>${esc(ko?(b.my.title||b.title):b.title)}</div><div class=bsub>${ko?`<span class=byme title="옮긴 이">${FACESVG(18)}</span>원서 ${esc(b.title)}`:`${esc(b.author)}${b.pub?' · '+esc(b.pub):''}`}</div>
 ${!has?`<div class=empty>${ko?'EN에서 페이지를 먼저 등록해 주세요.':'아직 등록한 페이지가 없어요.'}</div>`:ko?(d?`<button class=cta data-a=readKo>이어 읽기 · #${curCh(b)}</button>`:`<button class=cta data-a=goOm>옮기기 시작</button>`):`<button class=cta data-a=read>${b.pos?`이어 읽기 · #${curCh(b)}`:'읽기 시작'}</button>`}
 ${has?`<div class=chlist>${rows}${gutMore(b)}</div>`:''}<div style=height:80px></div>
 </div>${ko?'':'<button class=fab data-a=fab>+</button>'}`;}

// ---------- 텍스트 선택 / 직접 입력 ----------
let CAP;
function capRange(){if(CAP.a==null)return'';const z=CAP.z==null?CAP.a:CAP.z;return CAP.lines.slice(Math.min(CAP.a,z),Math.max(CAP.a,z)+1).join(' ');}
const inR=i=>CAP.a!=null&&i>=Math.min(CAP.a,CAP.z??CAP.a)&&i<=Math.max(CAP.a,CAP.z??CAP.a);
function chFields(){return`<div class=fl>챕터</div><div class=chf><span class=hash>#</span><input class=in id=chn inputmode=numeric value="${CAP.n}"><input class=in id=chs placeholder="소제목 (선택)" value="${esc(CAP.sub)}"></div>`;}
function saveCap(){const t=$('#capt'),n=$('#chn'),s=$('#chs');if(t)CAP.txt=t.value;if(n)CAP.n=n.value;if(s)CAP.sub=s.value;}
function vCap(){const lbl=CAP.a==null?'시작 줄을 눌러 주세요':CAP.z==null?'끝 줄을 누르거나 바로 추가':'선택한 줄 추가 ↓';
 return`${SB}<div class=hd><button class=ib data-a=back>‹</button><div class=t>텍스트 선택</div><span class=ib></span></div><div class=body>
 
 <div class=ocr>${CAP.loading?`<div class=oload><span class=spin></span>${esc(CAP.loading)}</div>`:CAP.lines.map((l,i)=>`<div class="ol ${inR(i)?'on':''}" data-a=ol data-i=${i}>${esc(l)}</div>`).join('')}</div>
 <button class=addb data-a=capAdd ${CAP.a==null?'disabled':''}>${lbl}</button>
 <div class=fl>선택한 텍스트 </div><textarea class="in ta" id=capt placeholder="본문">${esc(CAP.txt)}</textarea>
 ${chFields()}<div style=height:100px></div></div><button class="fab txt" data-a=capDone>완료</button>`;}
function vMan(){return`${SB}<div class=hd><button class=ib data-a=back>‹</button><div class=t>${S.scan?'카메라':'직접 입력'}</div><span class=ib></span></div><div class=body>
 ${S.scan?`<div class=scanhow><b>카메라로 읽는 법</b><ol><li>아래 빈칸을 한 번 누르기</li><li>위에 뜨는 메뉴에서 <b>텍스트 스캔</b> (카메라 모양) 누르기</li><li>책을 비추고 읽을 부분이 노랗게 잡히면 <b>입력</b></li></ol><div class=sub>여러 쪽이면 칸 끝을 누르고 반복하면 이어 붙어요.</div></div>`:''}
 <div class=fl>원문 </div><textarea class="in ta" id=capt style="min-height:260px" placeholder="${S.scan?'여기를 눌러 텍스트 스캔':'영어 원문'}">${esc(CAP.txt)}</textarea>
 ${chFields()}<div style=height:100px></div></div><button class="fab txt" data-a=capDone>완료</button>`;}

// ---------- 읽기 공통 ----------
function postsHTML(b){const ss=[...b.scraps].sort((a,c)=>a.from-c.from);return`<div class=posts>${ss.map((sc,i)=>{const hs=[...String(sc.id)+sc.from].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),w=26+hs%15+Math.min(8,Math.round(sc.text.length/12)),h=30+(hs>>5)%11;const ml=i&&ss[i-1].ch===sc.ch?0:i?12:0;return`<button class=bm style="width:${w}px;height:${h}px;background:${scC(sc)};margin-left:${ml}px" data-a=jump data-sc=${sc.id} title="${esc(sc.text)}"></button>`;}).join('')||'<span class=pnone>드래그해서 스크랩하면 여기 책갈피가 붙어요</span>'}</div>`;}
function hdr(b,mode){const t=mode==='om'?(b.my.title||b.title)+' · 옮기는 중':mode==='ko'?(b.my.title||b.title)+' · 한글':b.title;
 const right=S.edit?'<button class=done data-a=editSave>완료</button>':mode==='yeom'?`<button class="hmemo ${S.memo?'on':''}" data-a=memo>memo</button><button class=ib data-a=rmenu>⋯</button>`:mode==='ko'?'<button class=ib data-a=bgMenu>⋯</button>':mode==='om'&&S.ed&&COARSE?'<button class="ib hsrch" data-a=kpOpen aria-label="사전"><svg width=24 height=24 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.7 stroke-linejoin=round><path d="M5 4.5h11.5a1.5 1.5 0 0 1 1.5 1.5v14H6.5A1.5 1.5 0 0 1 5 18.5z"/><path d="M5 18.5A1.5 1.5 0 0 1 6.5 17H18"/><text x="11.5" y="13.6" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor" stroke="none" font-family="-apple-system,sans-serif">가</text></svg></button><button class=done data-a=edDone>완료</button>':'';
 return`<div class=hd2>${S.edit?'<span style="width:10px"></span>':'<button class=ib data-a=back>‹</button>'}<div class=tt>${esc(t)} · <span id=hch>#${curCh(b)}</span></div>${right}</div>`;}
function barHTML(b,mode){return`<div class=bar><div class=brow><span class=pidx style="text-align:left"></span><div class=mode>${[['yeom','EN'],['om','옮'],['ko','한']].map(([k,l])=>`<button class="${mode===k?'on':''}" data-a=mode data-m=${k}>${l}</button>`).join('')}</div><span class=pidx id=pidx></span></div></div>`;}
function tokEN(b,i){const sc=UIX&&UIX.b===b?UIX.s.get(i):b.scraps.find(x=>x.from===i),u=useAt(b,i);
 return`<span class="w${u?' ul':''}" data-i=${i}${u?` data-a=upop data-c=${u.c.id} data-k=${u.k}`:''}>${sc?`<i class=sq style="background:${scC(sc)}"></i>`:''}${esc(b.toks[i].w)}</span>`;}
// 지금 보는 페이지(#): 경로에 정해진 것 → 스크랩/문장 → 읽던 자리 → 첫 페이지
function viewCh(b,r){r=r||S.route;if(r.ch!=null&&b.chs.some(c=>c.n===r.ch))return r.ch;if(r.sc){const sc=b.scraps.find(x=>x.id===r.sc);if(sc)return sc.ch;}const s=(r.sid&&sentOf(b,r.sid))||(b.pos&&sentOf(b,b.pos));return s?s.ch:(b.chs[0]||{}).n;}
function gutMore(b){return b.gut&&b.gut.next?`<button class=gutmore data-a=gutMore ${b.gut.loading?'disabled':''}>${b.gut.loading?'다음 부분 불러오는 중…':'다음 부분 불러오기'}<span>프로젝트 구텐베르크에서 이어서 담아요</span></button>`:'';}
function nextChBtn(b){const i=b.chs.findIndex(c=>c.n===S.route.ch),nx=b.chs[i+1],pv=i>0?b.chs[i-1]:null;if(!nx&&b.gut&&b.gut.next&&S.route.n==='read')return(pv?`<div class="pnav only"><button class=pvch data-a=nextCh data-n=${pv.n} aria-label="이전 페이지"><i>‹</i><span>이전 페이지</span><b>${esc(chLabel(pv))}</b></button></div>`:'')+gutMore(b);if(!nx&&!pv)return'';return`<div class="pnav${nx?'':' only'}">${pv?`<button class=pvch data-a=nextCh data-n=${pv.n} aria-label="이전 페이지"><i>‹</i>${nx?'':'<span>이전 페이지</span>'}<b>${esc(chLabel(pv))}</b></button>`:''}${nx?`<button class=nextch data-a=nextCh data-n=${nx.n}><span>다음 페이지</span><b>${esc(chLabel(nx))}</b></button>`:''}</div>`;}
function enHTML(b,om){UIX=idxFor(b);try{return enHTML0(b,om);}finally{UIX=null;}}
function enHTML0(b,om){let h='';const C=S.route.ch;b.chs.forEach(ch=>{if(C!=null&&ch.n!==C)return;h+=`<div class=chm data-ch=${ch.n}>${esc(chLabel(ch))}</div>`;let pi=-1;b.sents.filter(s=>s.ch===ch.n).forEach(s=>{if(s.pi!==pi){if(pi>=0)h+='</p>';pi=s.pi;h+='<p class=pg>';}
 h+=`<span class=s data-sid="${s.sid}"${om?` data-a=edit`:''}>`;for(let i=s.from;i<=s.to;i++){h+=tokEN(b,i);if(i<s.to){const u=useAt(b,i),v=useAt(b,i+1);h+=u&&v&&u.c===v.c&&u.k===v.k?`<span class="ul usp" data-a=upop data-c=${u.c.id} data-k=${u.k}> </span>`:' ';}}h+='</span> ';});if(pi>=0)h+='</p>';});return h;}
function memoRows(b){const ss=b.sents.filter(s=>b.notes[s.sid]!=null);return ss.length?ss.map(s=>{const ed=S.medit===s.sid;return`<div class="mrow${ed?' act':''}" data-sid="${s.sid}"><div class=mhd><button class=mtag data-a=mjump data-sid="${s.sid}">#${s.ch}</button><button class=mq data-a=mjump data-sid="${s.sid}">${esc(s.text)}</button><button class=xdel data-a=xdel data-k=memo data-b=${b.id} data-sid="${s.sid}" aria-label="지우기">×</button></div>${ed?`<textarea rows=1 class=mt data-sid="${s.sid}" placeholder="메모">${esc(b.notes[s.sid])}</textarea>`:`<div class=mv data-sid="${s.sid}">${esc(b.notes[s.sid])||'<span class=mvh>(빈 메모)</span>'}</div>`}</div>`;}).join(''):'';}
function memoPane(b){return`<div class="mpane${S.medit?' ed':''}"><div class=mgrip></div><div class=mph><b>메모</b><span class=sp></span><button class=madd data-a=mAdd>+ 메모</button><button class=ib data-a=memo style="font-size:16px">✕</button></div><div class=mlist id=ml>${memoRows(b)}<div style=height:40%></div></div><button class="edfab mdone" data-a=mDone>완료</button></div>`;}

// ---------- 엶: 읽기 ----------
function vRead(b){return`${SB}${hdr(b,'yeom')}${S.edit?'':postsHTML(b)}<div class=rw><div class="rd${b.toks.length>8000?' long':''}" id=rb>${S.edit?b.chs.map(ch=>`<div class="chm chmed"><span>#${ch.n}</span><input class=chsub data-n=${ch.n} value="${esc(ch.sub||'')}" placeholder="소제목 (선택)" enterkeyhint=done></div><textarea class="in ta ed" data-n=${ch.n}>${esc(ch.paras.join('\n'))}</textarea>`).join(''):enHTML(b)+nextChBtn(b)}<div style=height:120px></div></div>${S.edit?'':'<div class=sth id=sth></div>'}</div>${S.memo&&!S.edit?memoPane(b):''}${S.edit?'':barHTML(b,'yeom')}`;}

// ---------- 옮: 옮기는 중 ----------
function koHTML(b){let h='',placed=false;
 const C=S.route.ch;b.chs.forEach(ch=>{if(C!=null&&ch.n!==C)return;const ss=b.sents.filter(s=>s.ch===ch.n);let open=false,force=false;
  const para=np=>{if(np&&open){h+='</p>';open=false;}if(!open){h+='<p class=kp>';open=true;}};
  const h0=h;h+=`<div class=chm>${esc(chLabel(ch))}</div>`;const hh=h.length;
  for(let k=0;k<ss.length;k++){const s=ss[k],t=kt(b,s.sid),ed=S.ed===s.sid,np=k===0||s.pi!==ss[k-1].pi||!!b.brk[s.sid]||force;
   if(ed){para(np);force=false;h+=`<span class="ks act" data-sid="${s.sid}">${t?scrapSq(b,s.sid):''}<span id=edx class=kin contenteditable=true spellcheck=false autocorrect=off data-sid="${s.sid}">${esc(b.ko[s.sid]||'')}</span></span> `;continue;}
   if(t){para(np);force=false;h+=`<span class="ks" data-a=edit data-sid="${s.sid}">${scrapSq(b,s.sid)}${esc(b.ko[s.sid])}</span> `;continue;}
   let j=k;while(j<ss.length&&!kt(b,ss[j].sid)&&S.ed!==ss[j].sid)j++;
   if(j<ss.length){para(np);h+=`<span class=dots data-a=edit data-sid="${s.sid}" title="${j-k}문장 비어 있음"></span> `;}
   else if(!placed&&!S.ed){para(np);h+=`<span class=nxt data-a=edit data-sid="${s.sid}">+ 이어서 옮겨 쓰기</span>`;placed=true;}
   k=j-1;}
  if(open)h+='</p>';if(!/class="?(ks|dots|nxt)/.test(h.slice(hh)))h=h0;});return h;}
// 스크랩 색: 책의 스크랩 색 목록에서 순서대로 → 색 목록을 바꾸면 바로 모든 곳에 반영
function scC(sc){const b=S.books.find(x=>x.scraps&&x.scraps.includes(sc));if(!b||!b.scol||!b.scol.length)return sc.color;return b.scol[b.scraps.indexOf(sc)%b.scol.length];}
function scrapSq(b,sid){const sc=b.scraps.find(x=>b.toks[x.from].sid===sid);return sc?`<i class=sq style="background:${scC(sc)}"></i>`:'';}
function kbdHTML(){const r=a=>`<div class=krow>${a}</div>`,k=s=>s.split('').map(c=>`<div class=kk>${c}</div>`).join('');
 return`<div class=kbd>${r(k('ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ'))}${r(k('ㅁㄴㅇㄹㅎㅗㅓㅏㅣ'))}${r('<div class="kk f" data-k=shift>⇧</div>'+k('ㅋㅌㅊㅍㅠㅜㅡ')+'<div class="kk f" data-k=bs>⌫</div>')}${r('<div class="kk f">123</div><div class="kk f">☺</div><div class="kk sp2" data-k=sp>스페이스</div><div class="kk rt" data-k=en>↵</div>')}</div>`;}
function vOm(b){const ing=!!S.ed;
 return`${SB}${hdr(b,'om')}${postsHTML(b)}<div class="en${ing?' ing':''}${b.toks.length>8000?' long':''}" id=en>${enHTML(b,true)}<div style=height:70%></div></div><div class=ko id=ko>${koHTML(b)}<div style=height:50%></div></div>
 ${ing?(COARSE?'':`<button class="edsrch${COARSE?'':' k'}" data-a=kpOpen aria-label="사전 찾기"><svg width=18 height=18 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><circle cx=11 cy=11 r=6.5 /><path d="m16 16 4.5 4.5"/></svg></button><button class="edfab${COARSE?'':' k'}" data-a=edDone>완료</button>${kbdHTML()}`):barHTML(b,'om')}`;}

// ---------- 한글 읽기 (내가 옮긴 책) ----------
// 한글 읽기: 글자마다 .w(영어 낱말처럼) → 두 번 톡하면 어절 선택, 손잡이로 글자 단위 조절
let KI=0,KE=0;function krChars(t){return String(t).split(/(\s+)/).map(p=>{if(!p)return'';if(/^\s+$/.test(p))return p;const e=KE++;return Array.from(p).map(c=>`<span class=w data-i=${KI++} data-e=${e}>${esc(c)}</span>`).join('');}).join('');}
function vKr(b){KI=0;KE=0;let h='';const C=S.route.ch;b.chs.forEach(ch=>{if(C!=null&&ch.n!==C)return;if(!b.sents.some(s=>s.ch===ch.n&&kt(b,s.sid)))return;h+=`<div class=chm>${esc(chLabel(ch))}</div>`;let pi=-1,open=false;b.sents.filter(s=>s.ch===ch.n).forEach(s=>{if(s.pi!==pi||b.brk[s.sid]){if(open)h+='</p>';h+='<p class=pg>';open=true;pi=s.pi;}const t=kt(b,s.sid);if(!t)return;h+=`<span class=s data-sid="${s.sid}">${scrapSq(b,s.sid)+krChars(b.ko[s.sid])}</span> `;});if(open)h+='</p>';});
 const fg=isDark(b.my.bg)?'#eee':INK;
 return`<div style="position:absolute;inset:0;background:${b.my.bg};color:${fg};display:flex;flex-direction:column">${SB}${hdr(b,'ko')}${postsHTML(b)}<div class=rw><div class="rd kr${b.toks.length>8000?' long':''}" id=rb>${h}${nextChBtn(b)}<div style=height:120px></div></div><div class=sth id=sth></div></div><div style="background:${b.my.bg}">${barHTML(b,'ko').replace('class=bar','class=bar style="background:transparent"')}</div></div>`;}

// ---------- 앎 ----------
// 책 줄(가로 스크롤) 위치는 다시 그려도 그대로
function keepRail(f){const r=document.querySelector('.brail'),x=r?r.scrollLeft:0;f();const n=document.querySelector('.brail');if(n)n.scrollLeft=x;}
const AM={seg:'w',bk:'all'};
const amBooks=()=>AM.bk==='all'?S.books:S.books.filter(b=>b.id===AM.bk);
const scrapRow=(b,sc,all=true)=>`<div class=scr data-a=goScrap data-b=${b.id} data-sc=${sc.id}><i style="background:${scC(sc)}"></i><div><div class=sct>${esc(sc.text)}</div>${all?`<div class=scp>${esc(b.title)}  #${sc.ch}</div>`:''}</div><button class=xdel data-a=xdel data-k=scrap data-b=${b.id} data-id=${sc.id} aria-label="지우기">×</button></div>`;
// 노트 스크랩: 앞 페이지일수록 위에 쌓인 카드 더미 · 옆으로 밀면 맨 뒤로
function deckList(bs){return bs.flatMap(b=>[...b.scraps].sort((x,y)=>x.from-y.from).map(sc=>({b,sc})));}
function hsh(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return h;}
function deckHTML(bs,all){const L=deckList(bs);if(!L.length)return'<div class=empty>아직 스크랩이 없어요.</div>';S.scRot=(S.scRot||0)%L.length;
 return`<div class=sdeck id=sdeck>${L.map(({b,sc},k)=>{const col=scC(sc),dk=isDark(col);return`<div class=sdc data-k=${k} data-b=${b.id} data-sc=${sc.id} style="background:${col};color:${dk?'#f7f3ec':'#1d1b18'}"><div class=sdl>${esc(b.title)} · #${sc.ch}</div><div class=sdt>${esc(sc.text)}</div></div>`;}).join('')}</div>`;}
function deckLayout(fly){const d=$('#sdeck');if(!d)return;const cs=[...d.querySelectorAll('.sdc')],n=cs.length,rot=S.scRot||0;
 cs.forEach(c=>{const k=+c.dataset.k,r=((k-rot)%n+n)%n,h=hsh(c.dataset.sc);const x=r?((h%17)-8)*2.8:0,y=r*-12+(r?(((h>>4)%13)-6)*1.4:0),a=r?(((h>>8)%11)-5)*1.5:0;
  c.style.zIndex=200-r;c.style.opacity=r>5?0:1;c.style.pointerEvents=r?'none':'';c.style.transform=`translate(${x}px,${y}px) rotate(${a}deg) scale(${1-r*.025})`;c.classList.toggle('top',r===0);});}
function deckBind(){const d=$('#sdeck');if(!d)return;deckLayout();let g=null,sw=0;
 const fly=(dx)=>{const top=d.querySelector('.sdc.top');if(!top)return;sw=Date.now();top.style.transition='transform .35s ease-out,opacity .35s';top.style.transform=`translate(${dx>0?130:-130}%,-20px) rotate(${dx>0?14:-14}deg)`;top.style.opacity=0;setTimeout(()=>{top.style.transition='';S.scRot=(S.scRot||0)+1;deckLayout();},320);};
 const st=(x,y)=>{g={x,y,h:null};},mv=(x,y,ev)=>{if(!g)return;const dx=x-g.x,dy=y-g.y;if(g.h==null){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;g.h=Math.abs(dx)>Math.abs(dy);}if(!g.h)return;if(ev&&ev.cancelable)ev.preventDefault();const top=d.querySelector('.sdc.top');if(top){top.style.transition='none';top.style.transform=`translate(${dx}px,${dy*.2}px) rotate(${dx/22}deg)`;}g.dx=dx;},
  en=()=>{const x=g;g=null;if(!x||!x.h)return;const top=d.querySelector('.sdc.top');if(Math.abs(x.dx||0)>50)fly(x.dx);else if(top){top.style.transition='';deckLayout();}sw=Date.now();};
 d.addEventListener('touchstart',e=>st(e.touches[0].clientX,e.touches[0].clientY),{passive:true});d.addEventListener('touchmove',e=>mv(e.touches[0].clientX,e.touches[0].clientY,e),{passive:false});d.addEventListener('touchend',en);d.addEventListener('touchcancel',en);
 d.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')st(e.clientX,e.clientY);});d.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mv(e.clientX,e.clientY);});d.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')en();});
 d.addEventListener('click',e=>{if(Date.now()-sw<400)return;const c=e.target.closest('.sdc.top');if(!c)return;A.goScrap({dataset:{b:c.dataset.b,sc:c.dataset.sc}});});}
function sentBold(b,s,f,t){let h='';for(let i=s.from;i<=s.to;i++)h+=(i>=f&&i<=t?`<b>${esc(b.toks[i].w)}</b>`:esc(b.toks[i].w))+' ';return h;}
function memoItems(b,all){return b.sents.filter(s=>(b.notes[s.sid]||'').trim()).map(s=>`<div class="use tap" data-a=goSid data-b=${b.id} data-sid="${s.sid}" data-f=${s.from} data-t=${s.to}><div class=ue>${esc(s.text)}</div><div class=nt>${esc(b.notes[s.sid])}</div>${all?`<div class=mloc>${esc(b.title)}  #${s.ch}</div>`:''}<button class=xdel data-a=xdel data-k=memo data-b=${b.id} data-sid="${s.sid}" aria-label="지우기">×</button></div>`).join('');}
let Q={mode:null,i:0,ans:null};

// ===== 퀴즈: 들어가서 원하는 방식 고르기 =====
const QZ=[
 {k:'cloze',t:'빈칸 채우기',d:'책 문장 속 빈칸에 내 단어장 단어 쓰기 (첫 글자 힌트)'},
 {k:'listen',t:'듣고 받아쓰기',d:'문장을 듣고 빈칸에 들린 단어 쓰기'},
 {k:'back',t:'거꾸로 옮기기',d:'내가 옮긴 한글 문장 보고 원문 떠올리기'},
 {k:'scene',t:'장면 맞히기',d:'이 단어를 어느 장면에서 만났는지 고르기'},
 {k:'nuance',t:'뉘앙스 고르기',d:'장면에 딱 맞는 원문 표현 고르기'},
 {k:'shadow',t:'따라 말하기',d:'대사를 듣고 따라 말하면 몇 % 맞았는지'}];
const qnz=w=>String(w).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']/g,'');
const qMix=(n,i)=>((i*7)+3)%Math.max(1,n);
function qPools(bs){const uses=[];S.cards.filter(c=>bs.some(b=>b.id===c.bookId)).forEach(c=>c.uses.forEach(u=>{if(!u.via)uses.push({c,u});}));
 const back=[];bs.forEach(b=>b.sents.forEach(s=>{if(kt(b,s.sid))back.push({b,s});}));
 const shadow=[];bs.forEach(b=>b.sents.forEach(s=>{const n=s.text.split(' ').length;if(/[“"]/.test(s.text)&&n>=3&&n<=22)shadow.push({b,s});}));
 if(!shadow.length)bs.forEach(b=>b.sents.forEach(s=>{const n=s.text.split(' ').length;if(n>=4&&n<=16)shadow.push({b,s});}));
 return{cloze:uses,listen:uses,scene:uses,nuance:uses,back,shadow};}
function qBlankSent(b,s,u,show){let t='';for(let i=s.from;i<=s.to;i++){if(i===u.from){t+=`<span class=blank>${show?esc(u.form):'　　　　'}</span> `;i=u.to;continue;}t+=esc(b.toks[i].w)+' ';}return t;}
function qHead(title,i,n){return`<div class=qtop><button class=lnk data-a=qhub>‹ 퀴즈 고르기</button><span>${i+1} / ${n}</span></div><div class=qtt>${title}</div>`;}
function vQuiz(bs){return qNuance(bs);}
function vQuizHub(bs){const P=qPools(bs);
 if(!Q.mode)return`<div class=qhub>${QZ.map(q=>{const n=(P[q.k]||[]).length;return`<button class="qcard${n?'':' off'}" data-a=qgo data-k=${q.k}><b>${q.t}</b><span>${q.d}</span><i>${n?n+'문제':q.k==='back'?'옮긴 문장이 있으면 생겨':'단어를 저장하면 생겨'}</i></button>`;}).join('')}</div>`;
 if(Q.mode==='nuance')return`<button class=lnk data-a=qhub style="margin-bottom:8px">‹ 퀴즈 고르기</button>`+qNuance(bs);
 const L=P[Q.mode]||[];if(!L.length)return`<button class=lnk data-a=qhub>‹ 퀴즈 고르기</button><div class=empty>아직 문제가 없어요.</div>`;
 const it=L[qMix(L.length,Q.i)],n=L.length,done=Q.ans!=null,nxt=done?'<button class=cta data-a=qn>다음 문제</button>':'';
 if(Q.mode==='cloze'||Q.mode==='listen'){const{c,u}=it,b=book(c.bookId),s=sentOf(b,u.sid),ok=done&&qnz(Q.ans)===qnz(u.form);
  const hint=u.form.replace(/[A-Za-z]/g,'_').replace(/^_/,u.form[0]);
  return qHead(Q.mode==='cloze'?'빈칸에 들어갈 말은?':'듣고 빈칸 채우기',Q.i,n)+(Q.mode==='listen'?`<div class=qplay><button class=qsay data-a=qsay data-r=0.75>🔊 천천히</button><button class=qsay data-a=qsay data-r=1>🔊 보통</button></div>`:'')
   +`<div class=qs>${qBlankSent(b,s,u,done)}</div>${Q.mode==='cloze'?`<div class=qhint>힌트 · ${esc(hint)} · ${esc(c.gloss)}</div>`:`<div class=qhint>힌트 · ${u.form.length}글자</div>`}
   ${done?`<div class=qres><b>${ok?'맞아요!':'아쉬워요'}</b> 정답은 <b>${esc(u.form)}</b>${ok?'':` (쓴 답: ${esc(Q.ans)||'—'})`}<br><span class=sub>${esc(b.title)} · #${s.ch}</span> <button class=lnk data-a=qsay data-r=0.9>🔊 문장 듣기</button></div>${nxt}`
   :`<div class=srow style="margin-top:14px"><input class=in id=qin placeholder="여기에 쓰기" autocapitalize=off autocomplete=off spellcheck=false enterkeyhint=done><button class="sbtn on" data-a=qchk>확인</button></div><button class=lnk data-a=qskip style="margin-top:8px">모르겠어요 · 정답 보기</button>`}`;}
 if(Q.mode==='back'){const{b,s}=it;return qHead('내 한글 문장 → 원문은?',Q.i,n)+`<div class="qs ko">${esc(b.ko[s.sid])}</div>`
   +(done?`<div class=qres><div class=qen>${esc(s.text)}</div><button class=lnk data-a=qsay data-r=0.9>🔊 원문 듣기</button><div class=qself><button class=qb data-a=qself data-v=1>떠올렸어요</button><button class=qb data-a=qself data-v=0>못 떠올렸어요</button></div></div>`
   :`<button class=cta data-a=qskip>원문 보기</button>`);}
 if(Q.mode==='scene'){const{c,u}=it,b=book(c.bookId),s=sentOf(b,u.sid),si=b.sents.indexOf(s),N=b.sents.length;
  const others=[7,15,23,31].map(d=>b.sents[(si+d)%N]).filter(x=>x&&x.sid!==s.sid&&x.text.split(' ').length>4).slice(0,2);
  const opts=[s,...others].map((x,k)=>[(k*5+Q.i*3)%7,x]).sort((a,z)=>a[0]-z[0]).map(x=>x[1]);
  const cut=t=>{const w=t.split(' ');return esc(w.length>18?w.slice(0,18).join(' ')+' …':t);};
  return qHead(`<span class=qw>${esc(c.lemma)}</span> 를 만난 장면은?`,Q.i,n)+`<div class=qlist>${opts.map((x,k)=>`<button class="qrow ${done?(x===s?'ok':k===Q.ans?'no':''):''}" data-a=qa data-k=${k}>${cut(x.text)}</button>`).join('')}</div>`
   +(done?`<div class=qres><b>${opts[Q.ans]===s?'맞아요!':'아쉬워요'}</b> ${esc(c.lemma)} · ${esc(c.gloss)}<br><span class=sub>${esc(b.title)} · #${s.ch}</span></div>${nxt}`:'');}
 if(Q.mode==='shadow'){const{b,s}=it;const R=window.SpeechRecognition||window.webkitSpeechRecognition;let res='';
  if(done){const tw=s.text.split(' '),said=String(Q.ans).split(/\s+/).map(qnz),pool=said.slice();let hit=0;
   const marked=tw.map(w=>{const k=pool.indexOf(qnz(w));if(k>=0&&qnz(w)){pool.splice(k,1);hit++;return esc(w);}return qnz(w)?`<span class=miss>${esc(w)}</span>`:esc(w);}).join(' ');
   const tot=tw.filter(w=>qnz(w)).length,pc=Math.round(hit/Math.max(1,tot)*100);
   res=`<div class=qres><b class=qpc>${pc}%</b> ${pc>=90?'완벽해요!':pc>=70?'거의 다 왔어요':'한 번 더!'}<div class=qen style="margin-top:8px">${marked}</div><div class=sub style="margin-top:6px">들린 말: ${esc(Q.ans)||'—'}</div></div><div class=qself><button class=qb data-a=qmic>🎙 다시</button><button class=qb data-a=qn>다음 문장</button></div>`;}
  return qHead('듣고 따라 말하기',Q.i,n)+`<div class=qs>${esc(s.text)}</div><div class=qplay><button class=qsay data-a=qsay data-r=0.75>🔊 천천히</button><button class=qsay data-a=qsay data-r=1>🔊 보통</button></div>`
   +(R?(done?res:`<button class="cta qmicb${Q.rec?' rec':''}" data-a=qmic>${Q.rec?'듣는 중… 말해 보세요':'🎙 따라 말하기'}</button>`):'<div class=fnote>이 브라우저는 음성 인식을 지원하지 않아요 · 아이폰 사파리에서 해 보세요</div>');}
 return'';}
function qCur(){const bs=amBooks(),P=qPools(bs),L=P[Q.mode]||[];return L.length?L[qMix(L.length,Q.i)]:null;}
function qSent(){const it=qCur();if(!it)return'';if(it.s)return it.s.text;const b=book(it.c.bookId);return sentOf(b,it.u.sid).text;}
function qNuance(bs){const qs=[];S.cards.filter(c=>bs.some(b=>b.id===c.bookId)).forEach(c=>c.uses.forEach(u=>qs.push({c,u})));
 if(!qs.length)return'<div class=empty>아직 문제가 없어요.</div>';
 const{c,u}=qs[Q.i%qs.length],b=book(c.bookId),s=sentOf(b,u.sid);let txt='';
 for(let i=s.from;i<=s.to;i++){if(i===u.from){txt+=`<span class=blank>${Q.ans!=null?esc(u.form):'　　　　'}</span> `;i=u.to;continue;}txt+=esc(b.toks[i].w)+' ';}
 const fit=e=>{const m=u.form.match(/^([^A-Za-z]*)(.*?)([^A-Za-z]*)$/),w=m[2];let x=w.length>1&&w===w.toUpperCase()?e.toUpperCase():/^[A-Z]/.test(w)?e[0].toUpperCase()+e.slice(1):e;return m[1]+x+m[3];};
 const al=(ALT[qnz(u.form)]||altsFor(c.lemma)).filter(a=>a.e&&!/^\(/.test(a.e)).slice(0,3).map(a=>({...a,e:fit(a.e)})),opts=[{e:u.form,ok:1}].concat(al.map(a=>({e:a.e,n:a.n})));
 const ord=opts.map((o,k)=>[((k+1)*7+Q.i*5)%11,o]).sort((a,z)=>a[0]-z[0]).map(x=>x[1]);
 let res='';if(Q.ans!=null){const pk=ord[Q.ans];res=pk.ok?`<div class=qres><b>맞아요, 원문 그대로예요.</b><br>${al.map(a=>`· ${esc(a.e)}였다면… ${esc(a.n)}`).join('<br>')}</div>`:`<div class=qres><b>원문은 ${esc(u.form)}</b><br>${esc(pk.e)}였다면… ${esc(pk.n)}</div>`;}
 return`<div class=qh><span>${esc(b.title)} · 원문에 있던 표현은?</span><span>${Q.i%qs.length+1} / ${qs.length}</span></div><div class=qs>${txt}</div>
 <div class=qo>${ord.map((o,k)=>`<button class="qb ${Q.ans!=null?(o.ok?'ok':k===Q.ans?'no':''):''}" data-a=qa data-k=${k}>${esc(o.e.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g,''))}</button>`).join('')}</div>${res}${Q.ans!=null?'<button class=cta data-a=qn>다음 문제</button>':''}`;}
function vAm(){const bs=amBooks(),all=AM.bk==='all';let body;
 if(AM.seg==='w'){const cs=S.cards.filter(c=>bs.some(b=>b.id===c.bookId));body=cs.length?cs.map(c=>`<div class=wr data-a=card data-c=${c.id}><button class=xdel data-a=xdel data-k=card data-id=${c.id} aria-label="지우기">×</button><span class=wl>${esc(c.lemma)}</span> <span class=wp>${c.pos}</span><div class="wg wsent">${(()=>{const u=c.uses[0],bb=book(c.bookId),st=u&&sentOf(bb,u.sid);return st?sentBold(bb,st,u.from,u.to):esc(c.gloss);})()}</div>${all?`<span class=wn>${esc(book(c.bookId).title)}</span>`:''}</div>`).join(''):'<div class=empty>아직 단어가 없어요.</div>';}
 else if(AM.seg==='s')body=UI2?deckHTML(bs,all):(bs.flatMap(b=>b.scraps.map(sc=>scrapRow(b,sc,all))).join('')||'<div class=empty>아직 스크랩이 없어요.</div>');
 else if(AM.seg==='m')body=bs.map(b=>memoItems(b,all)).join('')||'<div class=empty>아직 메모가 없어요.</div>';
 else body=vQuiz(bs);
 return`${SB}<div class=shd><button class=ib data-a=goShelf aria-label="서재">‹</button><div class=logo>${FACE(52)}</div><span></span></div><div class=seg>${[['w','단어'],['s','스크랩'],['m','메모'],['q','퀴즈']].map(([k,l])=>`<button class="${AM.seg===k?'on':''}" data-a=amSeg data-s=${k}>${l}</button>`).join('')}</div>
 <div class=brail><button class="bri ${AM.bk==='all'?'on':''}" data-a=amBk data-k=all><span class="bth all">전체</span><span class=bl>모든 책</span></button>${S.books.map(b=>`<button class="bri ${AM.bk===b.id?'on':''}" data-a=amBk data-k=${b.id}><span class=bth>${b.cover.img?`<i style="background-image:url(${b.cover.img})"></i>`:`<i style="background:${b.cover.color}"></i>`}</span><span class=bl>${esc(b.title)}</span></button>`).join('')}</div>
 <div class=body>${body}</div>`;}
function dictHTML(e,empty,sa){const sy=w=>`<button data-a=${sa||'syn'} data-w="${esc(w)}">${esc(w)}</button>`;
 return e?e.pos.map(p=>`<div class=ps>${p.p}</div>`+p.s.map((x,i)=>`<div class=sv><div class=en2>${i+1}. ${esc(x.en)}</div><div class=ko2>${esc(x.ko||(API.deepl?'번역 중…':'(DeepL 연결 전)'))}</div>${x.ex?`<div class=aex>${esc(x.ex)}</div>`:''}${x.syn&&x.syn.length?`<div class=syn>${x.syn.map(sy).join('')}</div>`:''}</div>`).join('')+(p.gs&&p.gs.length?`<div class="syn gsyn"><span class=gl>${p.p} 유의어</span>${p.gs.map(sy).join('')}</div>`:'')).join(''):`<div class=mut>${empty||'사전에 없는 표현이에요.'}</div>`;}
const altHTML=al=>al.map((a,i)=>`<div class=alt><span class=an>${i+1}</span><b>${esc(a.e)}</b> · ${esc(a.k)}${a.n?`<div class=anu>${esc(a.n)}</div>`:''}${a.ex&&a.ex!=='—'?`<div class=aex>${esc(a.ex)}</div>`:''}</div>`).join('');
const CA={};
function vCard(c){if(!c)return vAm();const b=book(c.bookId),u0=c.uses[0],sh=lookup(b,u0.from,u0.to),cd=CACHE.dict[c.lemma],e=(cd&&cd.v===2?cd:null)||sh.entry,n=CA[c.id]||0,al=altsFor(c.lemma);
 if(!e&&!c._dl){c._dl=1;dictFetch(c.lemma).then(x=>fillKo(x)).then(()=>{if(S.route.n==='card')refreshSoft();});}
 return`${SB}<div class=hd><button class=ib data-a=back>‹</button><div class=t style="font-size:14px;color:#8a8580;font-weight:500">${esc(b.title)}</div><span class=ib></span></div><div class=body>
 <div class=chd style="cursor:default"><span class=cw>${esc(c.lemma)}</span> <span class=wp>${e?'/'+e.ipa+'/ · ':''}${c.pos}</span><div class=cg>${esc(c.gloss)}</div></div>
 <div class=fl>이 책에서 만난 문장 ${c.uses.length}</div>
 ${c.uses.map(u=>{const s=sentOf(b,u.sid);return`<div class=use><div class=ue>${sentBold(b,s,u.from,u.to)}</div><div class=dl><i>DeepL</i>${esc(deeplOf(s.text))}</div>${kt(b,s.sid)?`<div class=dl><i class=mine>내 번역</i>${esc(b.ko[s.sid])}</div>`:''}${c.ai&&c.ai[u.sid]?`<div class=aibox><b>✦ AI 해석</b><br>${esc(c.ai[u.sid])}</div>`:''}${u.via?`<div class=mut style="margin-top:4px">유의어로 찾음 · 원래 단어 ${esc(u.via)}</div>`:''}<button class=lnk data-a=goSid data-b=${b.id} data-sid="${s.sid}" data-f=${u.from} data-t=${u.to}>#${s.ch}에서 보기 ›</button></div>`;}).join('')}
 <div class=sec><div class=sl>사전 · 모든 뜻</div>${e?dictHTML(e):'<div class=mut>사전 찾는 중…</div>'}</div>
 <div class=sec>${n?'<div class=sl>뉘앙스가 가까운 순서</div>'+altHTML(al.slice(0,3)):`<button class=ai data-a=cAlt data-c=${c.id}>✦ 바꿔 쓸 수 있는 표현 · 예문 만들기</button>`}</div><div style=height:40px></div>
 </div>`;}

// ---------- 단어 팝업 · 사전 시트 ----------
function lookup(b,f,t){const raw=b.toks.slice(f,t+1).map(x=>x.w).join(' ').replace(/^[^A-Za-z’']+|[^A-Za-z’']+$/g,'');
 const key=raw.toLowerCase().replace(/’/g,"'");const lem=t>f?key.split(' ').map((w,k)=>k?w:lemma(w)).join(' '):lemma(key);
 const ck=x=>{const v=CACHE.dict[x];return v&&v.v===2?v:null;};return{raw,key,lem,entry:ck(key)||ck(lem)||null,sid:b.toks[f].sid,from:f,to:t};}
const senses=e=>e.pos.flatMap(p=>p.s.map(s=>s.ko||s.en));
const gloss=sh=>PHR[sh.key]||CTX[sh.key]||(DEEPL[sh.raw]||CACHE.tr[sh.raw])||(sh.entry&&sh.entry.pos[0].s[0].ko)||trOf(sh.raw);
const savedCard=sh=>S.cards.find(c=>c.bookId===sh.bId&&c.uses.some(u=>u.sid===sh.sid&&!(u.to<sh.from||u.from>sh.to)&&(sh.via?u.via===sh.via&&c.lemma===(sh.entry?sh.lem:sh.key):!u.via)));
function saveCard(sh,raw){const e=sh.entry;
 if(!raw&&savedCard(sh)){S.cards.forEach(c=>{if(c.bookId===sh.bId)c.uses=c.uses.filter(u=>!(u.sid===sh.sid&&!(u.to<sh.from||u.from>sh.to)&&(sh.via?u.via===sh.via&&c.lemma===(sh.entry?sh.lem:sh.key):!u.via)));});S.cards=S.cards.filter(c=>c.uses.length);toast('단어장에서 뺐어요');return;}
 const lem=raw?sh.raw:(e?sh.lem:sh.key),pos=raw?'표현':(e?e.pos[0].p:'표현');
 let c=S.cards.find(c=>c.bookId===sh.bId&&c.lemma===lem&&c.pos===pos&&!!c.raw===raw);
 if(!c){c={id:nid('c'),bookId:sh.bId,lemma:lem,pos,gloss:e&&!raw?senses(e)[0]:gloss(sh),uses:[],raw};S.cards.push(c);}
 if(!c.uses.some(u=>u.sid===sh.sid))c.uses.push({sid:sh.sid,from:sh.from,to:sh.to,form:sh.raw,...(sh.via?{via:sh.via}:{})});
 if(sh.aiText&&sh.ai&&!/^\(/.test(sh.aiText)){c.ai=c.ai||{};c.ai[sh.sid]=sh.aiText;}
 if(!raw)toast('단어장에 넣었어요');}
function popPos(rc){const pr=PH.getBoundingClientRect(),W=pr.width,H=pr.height;const x=Math.max(12,Math.min(W-322,rc.left+rc.width/2-pr.left-155));
 const below=rc.bottom-pr.top+8;return below+230<H-90?`left:${x}px;top:${below}px`:`left:${x}px;bottom:${H-(rc.top-pr.top)+8}px`;}
function openPop(bId,f,t,rc){S.shH=null;const sh=Object.assign({bId,size:'small',ai:false,alts:0},lookup(book(bId),f,t));S.sheet=sh;S.popRc=rc;S.ov='wpop';requestAnimationFrame(liftText);
 if(!sh.entry){sh.loading=true;renderOv();resolveEntry(sh).then(()=>fillKo(sh.entry)).then(()=>{sh.loading=false;if(S.sheet===sh)renderOv();});}else{renderOv();fillKo(sh.entry).then(()=>{if(S.sheet===sh)renderOv();});}}
function liftText(){const p=OV.querySelector('.wpop'),rb=$('#rb')||$('#en'),rc=S.popRc;if(!p||!rb||!rc)return;const top=p.getBoundingClientRect().top,d=rc.bottom-(top-24);if(d>0){rb.scrollTop+=d;S.popRc={...rc,top:rc.top-d,bottom:rc.bottom-d};}}
function vPop(){const sh=S.sheet,b=book(sh.bId),e=sh.entry,c=savedCard(sh),note=(b.notes[sh.sid]||'').trim();
 return`<div class="scrim clear" data-a=closeOv></div><div class=wpop${S.shH?` style="height:${S.shH}px;max-height:none"`:''}><div class=hdl></div><div class=shh><div class=hw>${esc(sh.raw)}</div><span class=shr><button class=spk data-a=say aria-label="발음 듣기"><svg width=18 height=18 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button><button class="star ${c?'on':''}" data-a=save>${c?'★':'☆'}</button></span></div>
 ${e&&sh.lem!==sh.key?`<div class=lem>${sh.head?`‘${esc(sh.key)}’는 사전에 없어서 <b>${esc(sh.lem)}</b> 뜻 보기`:`원형 <b>${esc(sh.lem)}</b>`} · /${e.ipa}/ · ${e.pos[0].p}</div>`:''}
 ${sh.loading?'<div class=mut style="margin-top:10px">사전 찾는 중…</div>':e?`<div class=sn>${senses(e).slice(0,3).map((k,i)=>`<span><b>${i+1}</b>${esc(k.length>60?k.slice(0,58)+'…':k)}</span>`).join('')}</div>`:`${sh.offline?'<div class=mut style="margin-top:8px">사전에 연결할 수 없어요 · 인터넷을 확인해 주세요</div>':''}<div class=dl><i>DeepL</i>${esc(gloss(sh))}</div>`}
 ${note?`<div class=pnote>${esc(note)}</div>`:''}
 <div class=pact><button data-a=toSheet>사전 ⌃</button></div></div>`;}
function vSheet(){const sh=S.sheet,b=book(sh.bId),e=sh.entry,s=sentOf(b,sh.sid),c=savedCard(sh);
 let h=`<div class="scrim" data-a=closeOv></div><div class="sheet full"${S.shH?` style="height:${S.shH}px;max-height:none"`:''}><div class=hdl></div>${sh.via?`<button class=lnk data-a=synBack style="margin:0 0 6px">‹ ${esc((S.shStack||[]).length?S.shStack[S.shStack.length-1].raw:sh.via)}</button><div class=mut style="margin-bottom:4px">유의어 · 원래 문장의 ${esc(sh.via)} 대신</div>`:''}<div class=shh><div class=hw>${esc(sh.raw)}</div><span class=shr><button class=spk data-a=say aria-label="발음 듣기"><svg width=18 height=18 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button><button class="star ${c?'on':''}" data-a=save>${c?'★':'☆'}</button></span></div>`;
 if(e&&sh.lem!==sh.key)h+=`<div class=lem>${sh.head?`‘${esc(sh.key)}’는 사전에 없어서 <b>${esc(sh.lem)}</b> 뜻 보기`:`원형 <b>${esc(sh.lem)}</b>`} · /${e.ipa}/ · ${e.pos[0].p}</div>`;
 h+=`<div class=dl><i>DeepL</i>${esc(gloss(sh))}</div><div class=sec><div class=sl>문장 · #${s.ch}</div><div class=se>${sentBold(b,s,sh.from,sh.to)}</div><div class=dl><i>DeepL</i>${esc(deeplOf(s.text))}</div>${kt(b,s.sid)?`<div class=dl><i class=mine>내 번역</i>${esc(b.ko[s.sid])}</div>`:''}`;
 h+=(sh.ai?`<div class=aibox><b>✦ AI 해석</b><br>${esc(sh.aiText||'만드는 중…')}</div>`:'<button class=ai data-a=ai>✦ AI 해석 보기</button>')+'</div>';
 h+='<div class=sec><div class=sl>사전 · 모든 뜻</div>'+(sh.loading?'<div class=mut>사전 찾는 중…</div>':dictHTML(e,'사전에 없는 표현이에요. 위 DeepL 줄을 참고해 주세요.'))+'</div>';
 const al=altsFor(e?sh.lem:sh.key);
 h+='<div class=sec>'+(sh.alts?'<div class=sl>뉘앙스가 가까운 순서</div>'+altHTML(al.slice(0,3)):sh.altLoading?'<div class=mut>표현 만드는 중…</div>':'<button class=ai data-a=alt>✦ 바꿔 쓸 수 있는 표현 · 예문 만들기</button>')+'</div></div>';
 return h;}

// ---------- 오버레이 ----------
function closeOv(silent){csClear();S.shStack=[];S.kr=null;S.kp=null;S.ov=null;S.sheet=null;S.bubPress=false;if(silent)OV.innerHTML='';else renderOv();}
const CV=['#F2A477','#A9BCAB','#1F5A7A','#F0A6D3','#9A6E86','#5B1B2C','#EDF09B','#B1A28F'],BG=['#ffffff','#fbf7ef','#f3efe6','#eef3ee','#eef1f7','#2a2826'];
function renderOv(){kpMode();const r=S.route,b=r.b?book(r.b):null;let h='';
 if(S.ov==='wpop')h=vPop();else if(S.ov==='sheet')h=vSheet();
 else if(S.ov==='bk')h=`<div class=scrim data-a=closeOv></div><div class=sheet><div class=hdl></div><div class=shh><div class=hw>내 서재 백업</div></div><div class=mut style="margin:4px 0 16px;line-height:1.6">책·번역·단어·메모·표지 사진까지 파일 하나로 저장해요.<br>홈 화면 앱이나 다른 기기에서 불러오면 그대로 옮겨져요.</div><button class=cta data-a=bkSave>백업 파일 저장</button><button class=cta data-a=bkLoad style="margin-top:10px;background:#f1eee9;color:#2a2826">백업 불러오기</button><button class=uitog data-a=uiToggle>${UI2?'예전 서재 디자인으로 보기':'새 서재 디자인으로 보기'}</button><div style=height:14px></div></div>`;else if(S.ov==='fab')h=`<div class="scrim wh" data-a=closeOv></div><div class=fabm><button class=bp data-a=src data-s=cam>카메라</button><button class=bp data-a=src data-s=photo>사진</button><button class=bp data-a=src data-s=man>직접 입력</button></div>`;
 else if(S.ov==='krbub'&&S.krs)h=`<div class=bub style="left:${S.bub.x}px;top:${S.bub.y}px"><button data-a=krDict>사전</button></div>`;else if(S.ov==='bubble')h=`<div class=bub style="left:${S.bub.x}px;top:${S.bub.y}px">${S.route.n==='kr'?'<button data-a=krDict>사전</button>':'<button data-a=scrap>스크랩</button><i></i><button data-a=selWord>단어</button><i></i><button data-a=selMemo>메모</button>'}</div>${S.cs?`<div class=hdg data-h=a style="left:${S.hdA.x}px;top:${S.hdA.y}px"></div><div class=hdg data-h=z style="left:${S.hdZ.x}px;top:${S.hdZ.y}px"></div>`:''}`;
 else if(S.ov==='rmenu')h=`<div class="scrim clear" data-a=closeOv></div><div class=menu style="top:100px;right:14px"><button data-a=edit>원문 고치기</button><button data-a=scolMenu>스크랩 색</button></div>`;
 else if(S.ov==='scol')h=`<div class=scrim data-a=closeOvR></div><div class=sheet><div class=hdl></div><div class=dtitle>이 책의 스크랩 색</div><div class=sw style="justify-content:center;margin-top:16px">${b.scol.map((c,i)=>`<button class=swc style="background:${c};position:relative" data-a=scolDel data-i=${i} title="빼기"><span style="position:absolute;right:-4px;top:-6px;font-size:11px;background:#fff;border-radius:50%;width:14px;height:14px;line-height:14px;box-shadow:0 0 0 1px #e3dfda">×</span></button>`).join('')}<label class=swc style="position:relative;display:grid;place-items:center;border:1.5px dashed #cfcac4;box-shadow:none;cursor:pointer">+<input type=color id=scadd style="position:absolute;opacity:0;width:0;height:0"></label></div><button class=cta data-a=closeOvR>완료</button></div>`;
 else if(S.ov==='bgMenu')h=`<div class=scrim data-a=closeOvR></div><div class=sheet><div class=hdl></div><div class=dtitle>내지 배경 색</div><div class=sw style="justify-content:center;margin-top:18px">${BG.map(c=>`<button class="swc ${b.my.bg===c?'on':''}" style="background:${c}" data-a=setBg data-c="${c}"></button>`).join('')}</div><button class=cta data-a=closeOvR>완료</button></div>`;
 else if(S.ov==='info'){const ko=r.lang==='ko';h=`<div class=scrim data-a=closeOvR></div><div class=sheet><div class=hdl></div><div class=dtrow><div class=dtitle>${ko?'한글판 정보':'원서 정보'}</div><button class=delt data-a=delAsk>책 삭제</button></div><div class=dprev id=dprev>${ko?myCover(b):coverHTML(b)}</div>${ko?'':`<div class=fl>책 다시 검색</div><div class=srow><input class=in id=iq placeholder="제목이나 저자로 검색" value="${esc(S.iq||'')}" enterkeyhint=search><button class="sbtn on" data-a=isearch>검색</button></div>${S.isearching?'<div class=oload><span class=spin></span>찾는 중</div>':''}${S.ires?`<div class=res>${S.ires.map((x,i)=>`<div class=ri data-a=ipick data-i=${i}><div class=rc style="background:#e9e5df;${x.img?`background-image:url(${x.img});background-size:cover;background-position:center`:''}"></div><div><div class=rt>${esc(x.title)}</div><div class=ra>${esc(x.author)}${x.pub?' · '+esc(x.pub):''}</div></div></div>`).join('')}</div><button class=lnk data-a=iclose>검색 닫기</button>`:''}`}
  <div class=fl>표지</div><div class=sw>${CV.map(c=>`<button class="swc ${(ko?b.my.color:b.cover.color)===c&&!(ko?b.my.img:b.cover.img)?'on':''}" style="background:${c}" data-a=setCov data-c="${c}"></button>`).join('')}<button class=pl data-a=infoAlbum style="padding:5px 12px;font-size:12px">앨범에서 선택</button></div>
  ${ko?`<div class=fl>제목</div><input class=in data-g=title value="${esc(b.my.title)}" placeholder="${esc(b.title)}"><div class=fl>옮긴이</div><input class=in data-g=tr value="${esc(b.my.tr)}">`:`<div class=fl>제목</div><input class=in data-g=title value="${esc(b.title)}"><div class=fl>저자</div><input class=in data-g=author value="${esc(b.author)}"><div class=fl>출판사</div><input class=in data-g=pub value="${esc(b.pub)}">`}
  <button class=cta data-a=closeOvR>완료</button></div>`;}
 else if(S.ov==='crop')h=`<div class=scrim data-a=cropOk></div><div class=crop><div class=dtitle>표지에 보일 부분</div><div class=cfr id=cfr><img id=cimg src="${S.crop.u}" draggable=false alt=""></div><div class=czr><span>−</span><input type=range id=czoom min=1 max=4 step=.01 value="${S.crop.z}"><span>+</span></div><button class=cclose data-a=cropOk>닫기</button></div>`;
 else if(S.ov==='kpanel')h=vKpan();
 else if(S.ov==='krsheet')h=vKrSheet();
 else if(S.ov==='delc'){const nc=S.cards.filter(c=>c.bookId===b.id).length,ns=b.scraps.length,nm=Object.values(b.notes).filter(x=>(x||'').trim()).length;
  h=`<div class=scrim data-a=closeOvR></div><div class=dlg><div class=dtitle>‘${esc(b.title)}’을 삭제할까요?</div><div class=fnote>원서와 한글판, 단어 ${nc}개 · 스크랩 ${ns}개 · 메모 ${nm}개가 함께 지워지고 되돌릴 수 없어요.</div><div class=dbtn><button data-a=delNo>취소</button><button class=dred data-a=delYes>삭제</button></div></div>`;}
 const _p=OV.querySelector('.sheet,.wpop'),_st=_p?_p.scrollTop:0,_same=S._lastOv===S.ov&&S._lastSh===S.sheet;
 OV.innerHTML=h;if(!_same){const SH=['wpop','sheet','krsheet'],swap=SH.includes(S._lastOv)&&SH.includes(S.ov);OV.querySelectorAll(swap?'.kpan,.bub,.menu,.fabm,.dlg':'.sheet,.wpop,.kpan,.scrim,.bub,.menu,.fabm,.dlg').forEach(e=>e.classList.add('ovin'));}S._lastOv=S.ov;S._lastSh=S.sheet;
 if(_same&&_st){const n=OV.querySelector('.sheet,.wpop');if(n)n.scrollTop=_st;}}

// ---------- 읽기 동작 ----------
function updBar(b){const c=curCh(b),i=b.chs.findIndex(x=>x.n===c);const pi=$('#pidx');if($('#hch'))$('#hch').textContent='#'+c;if(pi)pi.textContent=`#${c} · ${i+1}/${b.chs.length}`;}
function bindThumb(rb){const th=$('#sth');if(!th)return;let g=null;const rw=th.parentElement;
 th.addEventListener('pointerdown',e=>{e.preventDefault();th.setPointerCapture(e.pointerId);g=e.clientY-th.getBoundingClientRect().top;});
 th.addEventListener('pointermove',e=>{if(g==null)return;const r=rw.getBoundingClientRect(),span=rb.clientHeight-129-24,y=Math.max(0,Math.min(span,e.clientY-r.top-12-g));rb.scrollTop=y/span*(rb.scrollHeight-rb.clientHeight);});
 th.addEventListener('pointerup',()=>g=null);}
function anchorSid(box,ratio){const top=box.getBoundingClientRect().top+box.clientHeight*ratio;for(const s of box.querySelectorAll('[data-sid]')){if(s.getBoundingClientRect().bottom>top)return s.dataset.sid;}return null;}
function trackPos(b){const rb=$('#rb');const sid=anchorSid(rb,0.08);if(sid)b.pos=sid;updBar(b);
 const th=$('#sth');if(th){const m=rb.scrollHeight-rb.clientHeight;th.style.top=(12+(m>0?rb.scrollTop/m:0)*(rb.clientHeight-129-24))+'px';}
}
function markAct(sid){document.querySelectorAll('#rb .s.mact').forEach(s=>s.classList.remove('mact'));if(sid){const s=$(`#rb .s[data-sid="${sid}"]`);if(s)s.classList.add('mact');}}
// 메모: 그냥 넘겨 보기 · 두 번 톡하면 고치기 · 태그 누르면 본문이 그 자리로
function bindMemo(b){const ml=$('#ml');if(!ml)return;let lt={t:0,sid:null};
 // 메모 칸 위쪽(손잡이·제목줄)을 아래로 끌거나 휙 내리면 닫힘 — 읽던 자리는 그대로
 const mp=$('.mpane');if(mp){let d=null;const st=e=>{if(!e.target.closest('.mgrip,.mph')||e.target.closest('button'))return;d={y:e.touches?e.touches[0].clientY:e.clientY,t:Date.now(),dy:0};mp.style.transition='none';};
  const mv=e=>{if(!d)return;const y=e.touches?e.touches[0].clientY:e.clientY;d.dy=Math.max(0,y-d.y);mp.style.transform=`translateY(${d.dy}px)`;if(e.cancelable)e.preventDefault();};
  const en=()=>{if(!d)return;const v=d.dy/Math.max(1,Date.now()-d.t),close=d.dy>90||v>0.11;mp.style.transition='transform .3s cubic-bezier(.32,.72,0,1)';d=null;
   if(close){mp.style.transform='translateY(100%)';setTimeout(()=>{if(S.medit)mEnd(b);S.memo=false;render();},280);}else mp.style.transform='';};
  mp.addEventListener('touchstart',st,{passive:true});mp.addEventListener('touchmove',mv,{passive:false});mp.addEventListener('touchend',en);
  mp.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')st(e);});addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mv(e);});addEventListener('pointerup',e=>{if(e.pointerType==='mouse')en();});}
 ml.addEventListener('input',e=>{const t=e.target;if(!t.classList.contains('mt'))return;b.notes[t.dataset.sid]=t.value;autoH(t);});
 ml.addEventListener('click',e=>{const v=e.target.closest('.mv');if(!v)return;const sid=v.dataset.sid,now=Date.now();
  if(lt.sid===sid&&now-lt.t<400){lt={t:0,sid:null};if(S.medit&&S.medit!==sid)mEnd(b);mEdit(b,sid);return;}lt={t:now,sid};});
 ml.addEventListener('focusin',e=>{if(!e.target.classList.contains('mt')||COARSE||$('#mkbd'))return;$('.mpane').insertAdjacentHTML('afterend',kbdHTML().replace('class=kbd','class=kbd id=mkbd'));const br=$('#screen .bar');if(br)br.style.display='none';});}
function mKbdOff(){const k=$('#mkbd');if(k)k.remove();const br=$('#screen .bar');if(br)br.style.display='';}
function refreshMemo(b){const ml=$('#ml');if(!ml)return;const st=ml.scrollTop;ml.innerHTML=memoRows(b)+'<div style=height:40%></div>';ml.scrollTop=st;ml.querySelectorAll('.mt').forEach(autoH);const mp=$('.mpane');if(mp)mp.classList.toggle('ed',!!S.medit);}
function mEdit(b,sid){S.medit=sid;refreshMemo(b);markAct(sid);const t=$(`#ml .mt[data-sid="${sid}"]`);if(!t)return;autoH(t);t.focus();const n=t.value.length;try{t.setSelectionRange(n,n);}catch(e){}const ml=$('#ml');if(t.parentElement.offsetTop<ml.scrollTop||t.parentElement.offsetTop>ml.scrollTop+ml.clientHeight-60)ml.scrollTop=t.parentElement.offsetTop-10;}
function mEnd(b){const sid=S.medit;if(!sid)return;const t=$(`#ml .mt[data-sid="${sid}"]`);if(t){b.notes[sid]=t.value;t.blur();}if(!(b.notes[sid]||'').trim())delete b.notes[sid];S.medit=null;markAct(null);mKbdOff();refreshMemo(b);saveSoon();}
function scrollToSid(box,sid,a){const el=box&&box.querySelector(`[data-sid="${sid}"]`);if(!el)return;box.scrollTop=el.offsetTop-box.clientHeight*(a??0.25);
 if(!box.classList.contains('long'))return;
 // 긴 책: 화면 밖 문단 높이가 짐작값이라, 실제로 그려진 뒤 몇 번 다시 맞춤
 const fix=()=>{const d=el.getBoundingClientRect().top-box.getBoundingClientRect().top-box.clientHeight*(a??0.25);if(Math.abs(d)>2)box.scrollTop+=d;};fix();let k=0;const st=()=>{fix();if(++k<5)requestAnimationFrame(st);};requestAnimationFrame(st);}
// 다시 그릴 때 스크롤 숫자 대신 '화면 맨 위 문장'으로 자리 기억
function scrollAnchor(box){const c=box.getElementsByClassName('s'),n=c.length;if(!n)return{top:box.scrollTop};const t=box.getBoundingClientRect().top;let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi)>>1;if(c[m].getBoundingClientRect().bottom<=t)lo=m+1;else hi=m;}return{top:box.scrollTop,sid:c[lo].dataset.sid,d:c[lo].getBoundingClientRect().top-t};}
function restoreAnchor(box,an){box.scrollTop=an.top;if(!an.sid||!box.classList.contains('long'))return;const el=box.querySelector(`.s[data-sid="${an.sid}"]`);if(!el)return;
 const fix=()=>{const d=el.getBoundingClientRect().top-box.getBoundingClientRect().top-an.d;if(Math.abs(d)>1)box.scrollTop+=d;};fix();let k=0;const st=()=>{fix();if(++k<4)requestAnimationFrame(st);};requestAnimationFrame(st);}
function ensureVis(box,el){if(!box||!el)return;const bot=el.offsetTop+el.offsetHeight;if(el.offsetTop<box.scrollTop+8||bot>box.scrollTop+box.clientHeight-80)box.scrollTop=el.offsetTop-box.clientHeight*0.3;}
const FLN=['fl0','fl1','fl2','fl3','fl4','fl5'];
function flashRange(box,f,t){const a=box&&wEl(box,f),z=box&&wEl(box,t);if(!a||!z||!(window.CSS&&CSS.highlights&&window.Highlight))return false;
 const r=document.createRange();r.setStartBefore(a);r.setEndAfter(z);FLN.forEach(n=>CSS.highlights.delete(n));clearTimeout(S.flT);CSS.highlights.set('fl0',new Highlight(r));let k=0;
 const step=()=>{CSS.highlights.delete(FLN[k]);k++;if(k<FLN.length){CSS.highlights.set(FLN[k],new Highlight(r));S.flT=setTimeout(step,80);}};S.flT=setTimeout(step,900);return true;}
function jump(b,id){const sc=b.scraps.find(x=>x.id===id),box=$('#rb')||$('#en');if(!sc||!box)return;if(S.route.ch!=null&&sc.ch!==S.route.ch){S.route={...S.route,ch:sc.ch,sc:id};render();return;}const el=wEl(box,sc.from)||box.querySelector(`[data-sid="${b.toks[sc.from].sid}"]`);if(!el)return;const mid=(e1,e2)=>{const r1=e1.getBoundingClientRect(),r2=(e2||e1).getBoundingClientRect(),bx=box.getBoundingClientRect();box.scrollTop+=((r1.top+r2.bottom)/2)-(bx.top+box.clientHeight/2);};
 if(!el.classList.contains('w')){mid(el);el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');return;}mid(el,wEl(box,sc.to));requestAnimationFrame(()=>mid(el,wEl(box,sc.to)));
 if(flashRange(box,sc.from,sc.to))return;for(let i=sc.from;i<=sc.to;i++){const w=wEl(box,i);if(w){w.classList.remove('flash');void w.offsetWidth;w.classList.add('flash');}}}
function swipe(el,fn){let s0;el.addEventListener('pointerdown',e=>{s0={x:e.clientX,y:e.clientY,t:Date.now()};});
 el.addEventListener('pointerup',e=>{if(!s0)return;const dx=e.clientX-s0.x,dy=e.clientY-s0.y,dt=Date.now()-s0.t;s0=null;const sel=getSelection();if(!S.cs&&Math.abs(dx)>70&&Math.abs(dy)<45&&dt<600&&(!sel.rangeCount||sel.isCollapsed)){S.swiped=true;setTimeout(()=>S.swiped=false,60);fn(dx);}});}
function wOf(node,end,off){if(node.nodeType===1&&node.childNodes.length){const ch=node.childNodes[end?Math.max(0,off-1):Math.min(off,node.childNodes.length-1)];if(ch&&ch.nodeType===1){const w=ch.classList.contains('w')?ch:ch.querySelector('.w');if(w&&!end)return+w.dataset.i;if(ch.classList.contains('w'))return+ch.dataset.i;const ws=ch.querySelectorAll('.w');if(ws.length)return+ws[end?ws.length-1:0].dataset.i;}}let el=node.nodeType===3?node.parentElement:node;const w=el&&el.closest&&el.closest('.w');if(w){let i=+w.dataset.i;if(end&&off===0&&node.nodeType===3)i--;return i;}
 let sib=node.nodeType===3?node:el;while(sib){sib=end?sib.previousSibling:sib.nextSibling;if(sib&&sib.classList&&sib.classList.contains('w'))return+sib.dataset.i;}return null;}

// ===== 폰용 선택: 두 번 톡 → 단어 선택, 손잡이로 범위 조절 =====
const TOUCH=matchMedia('(hover:none)').matches;let LT={t:0,i:-1};
// 긴 책(단어 수만 개)에서도 빠르게: 단어는 순서대로 그려져 있어서 i번째를 바로 집음
function wEl(box,i){if(!box)return null;const e=box.getElementsByClassName('w')[i];return e&&+e.dataset.i===+i?e:wEl(box,i);}
function visWords(rb){const r=rb.getBoundingClientRect(),c=rb.getElementsByClassName('w'),n=c.length;if(!n)return[];
 const first=y=>{let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi)>>1;if(c[m].getBoundingClientRect().bottom<y)lo=m+1;else hi=m;}return lo;};
 const a=first(r.top),z=first(r.bottom);const out=[];for(let i=Math.max(0,a-60);i<=Math.min(n-1,z+60);i++)out.push(c[i]);return out;}
// 아이폰 사파리: 하이라이트를 지워도 화면을 다시 안 칠할 때가 있어서, 그 단어들을 한 번 건드려 다시 칠하게
function csRepaint(r){const rb=$('#rb');if(!rb||!r)return;const els=[];for(let i=r.from;i<=r.to&&els.length<400;i++){const w=wEl(rb,i);if(w){w.classList.add('rp');els.push(w);}}requestAnimationFrame(()=>requestAnimationFrame(()=>els.forEach(w=>w.classList.remove('rp'))));}
function csClear(){document.querySelectorAll('#rb .w.csx').forEach(x=>x.classList.remove('csx'));if(!S.cs)return;csRepaint(S.cs);S.csPrev=null;S.cs=null;if(window.CSS&&CSS.highlights)CSS.highlights.delete('cs');document.querySelectorAll('.w.cs').forEach(x=>x.classList.remove('cs'));}
function csPaint(){if(S.route.n==='kr'){document.querySelectorAll('#rb .w.csx').forEach(x=>x.classList.remove('csx'));const rb=$('#rb');if(rb&&S.cs)for(let i=S.cs.from;i<=S.cs.to;i++){const w=wEl(rb,i);if(w)w.classList.add('csx');}return;}if(S.csPrev&&S.cs&&(S.csPrev.from<S.cs.from||S.csPrev.to>S.cs.to))csRepaint(S.csPrev);S.csPrev=S.cs?{...S.cs}:null;document.querySelectorAll('.w.cs').forEach(x=>x.classList.remove('cs'));const rb=$('#rb');const HL=window.CSS&&CSS.highlights&&window.Highlight;if(HL)CSS.highlights.delete('cs');if(!rb||!S.cs)return;
 if(HL){const a=wEl(rb,S.cs.from),z=wEl(rb,S.cs.to);if(a&&z){const r=document.createRange();r.setStartBefore(a);r.setEndAfter(z);CSS.highlights.set('cs',new Highlight(r));return;}}for(let i=S.cs.from;i<=S.cs.to;i++){const w=wEl(rb,i);if(w)w.classList.add('cs');}}
function csGeo(){const rb=$('#rb');if(!rb||!S.cs)return null;const a=wEl(rb,S.cs.from),z=wEl(rb,S.cs.to);if(!a||!z)return null;
 const ra=a.getBoundingClientRect(),rz=z.getBoundingClientRect(),pr=PH.getBoundingClientRect();
 return{ra,rz,pr,rc:{left:Math.min(ra.left,rz.left),right:Math.max(ra.right,rz.right),top:ra.top,bottom:rz.bottom,width:Math.max(ra.right,rz.right)-Math.min(ra.left,rz.left)}};}
function csPlace(){const g=csGeo();if(!g){csClear();if(S.ov==='bubble')closeOv();return;}const{ra,rz,pr,rc}=g;
 S.sel={from:S.cs.from,to:S.cs.to,rc};S.hdA={x:ra.left-pr.left,y:ra.bottom-pr.top};S.hdZ={x:rz.right-pr.left,y:rz.bottom-pr.top};
 const x=Math.max(80,Math.min(pr.width-80,rc.left+rc.width/2-pr.left));let y=rc.top-pr.top-52;if(y<70)y=rc.bottom-pr.top+34;S.bub={x,y};S.ov='bubble';renderOv();}
function csStart(i){S.cs={from:i,to:i};csPaint();csPlace();const clr=()=>{const g=getSelection();if(g&&g.rangeCount)g.removeAllRanges();};clr();setTimeout(clr,60);setTimeout(clr,250);}
function csAt(x,y){const W=S.wr;if(!W||!W.length)return null;let bc=Infinity;for(const w of W)bc=Math.min(bc,Math.abs(w.c-y));const line=W.filter(w=>Math.abs(Math.abs(w.c-y)-bc)<3);let best=null,bd=Infinity;for(const w of line){const d=x<w.l?w.l-x:x>w.r?x-w.r:0;if(d<bd){bd=d;best=w;}}return best?best.i:null;}
OV.addEventListener('pointerdown',e=>{const h=e.target.closest('.hdg');if(!h||!S.cs)return;e.preventDefault();h.setPointerCapture(e.pointerId);S.drag=h.dataset.h;OV.classList.add('dragging');S.prc=PH.getBoundingClientRect();
 const rb=$('#rb');S.wr=visWords(rb).map(w=>{const r=w.getBoundingClientRect();return{i:+w.dataset.i,l:r.left,r:r.right,c:(r.top+r.bottom)/2,t:r.top,b:r.bottom};}).filter(x=>x.b>0&&x.t<innerHeight);});
let csRAF=0,csPt=null;
OV.addEventListener('pointermove',e=>{if(!S.drag||!S.cs)return;csPt=[e.clientX,e.clientY];if(csRAF)return;csRAF=requestAnimationFrame(()=>{csRAF=0;if(csPt&&S.drag)csMove(csPt[0],csPt[1]);});});
function csMove(x,y){const i=csAt(x,y-20);if(i==null)return;if(S.drag==='a'?i===S.cs.from:i===S.cs.to)return;
 if(S.drag==='a')S.cs.from=Math.min(i,S.cs.to);else S.cs.to=Math.max(i,S.cs.from);csPaint();
 const W=S.wr||[],pr=S.prc||PH.getBoundingClientRect(),wa=W.find(w=>w.i===S.cs.from),wz=W.find(w=>w.i===S.cs.to);
 const ha=OV.querySelector('.hdg[data-h=a]'),hz=OV.querySelector('.hdg[data-h=z]');
 if(ha&&wa)ha.style.transform=`translate(${wa.l-pr.left-S.hdA.x}px,${wa.b-pr.top-S.hdA.y}px)`;if(hz&&wz)hz.style.transform=`translate(${wz.r-pr.left-S.hdZ.x}px,${wz.b-pr.top-S.hdZ.y}px)`;}
const csEnd=()=>{if(!S.drag)return;S.drag=null;OV.classList.remove('dragging');csPlace();};OV.addEventListener('pointerup',csEnd);OV.addEventListener('pointercancel',csEnd);
OV.addEventListener('touchstart',()=>S.touch=true,{passive:true});OV.addEventListener('touchend',()=>S.touch=false,{passive:true});OV.addEventListener('touchcancel',()=>S.touch=false,{passive:true});

// ===== 아래 시트: 끌거나 튕기면 슉 올라가고 슉 내려가기 (작게 ↔ 크게 ↔ 닫기) =====

// ===== 발음 듣기: 사전 녹음이 있으면 그걸, 없으면 폰 내장 음성 =====
let VOICE=null;function pickVoice(){const vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];const en=vs.filter(v=>/^en[-_]US/i.test(v.lang));VOICE=en.find(v=>/(Samantha|Ava|Allison|Google US English|Aria|Jenny)/i.test(v.name))||en.find(v=>v.localService)||en[0]||vs.find(v=>/^en/i.test(v.lang))||null;}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice;}
function tts(t,rate){if(!window.speechSynthesis){toast('이 기기는 음성 읽기를 지원하지 않아요');return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';if(VOICE)u.voice=VOICE;u.rate=rate||0.9;speechSynthesis.speak(u);}
function say(t,au){if(au){const a=new Audio(au);a.play().catch(()=>tts(t));a.onerror=()=>tts(t);}else tts(t);}
let SD=null;
function sdStart(el,y,head){const H=PH.getBoundingClientRect().height,st0=S.ov;if(S.ov==='wpop')S.smallH=Math.min(el.getBoundingClientRect().height,H*0.5);SD={el,y0:y,H,head,on:false,st0,pts:[{y,t:Date.now()}]};}
function sdMove(y,ev){const d=SD;if(!d)return;const dy=y-d.y0;
 if(!d.on){if(Math.abs(dy)<6)return;const full=S.ov==='sheet'||S.ov==='krsheet';if(!(d.head||(dy<0&&!full)||(dy>0&&d.el.scrollTop<=0))){SD=null;return;}d.on=true;d.y0=y;d.h0=d.el.getBoundingClientRect().height;}
 if(ev&&ev.cancelable)ev.preventDefault();const h=Math.max(40,(()=>{const raw=d.h0-(y-d.y0),mx=d.H*0.94;return raw>mx?mx+(raw-mx)*0.2:raw;})());d.el.style.transition='none';d.el.style.maxHeight='none';d.el.style.height=h+'px';d.cur=h;d.pts.push({y,t:Date.now()});if(d.pts.length>5)d.pts.shift();}
function sdEnd(){const d=SD;SD=null;if(!d||!d.on)return;if(S.ov==='krsheet'){const a=d.pts[0],b=d.pts[d.pts.length-1],v=(b.y-a.y)/Math.max(1,b.t-a.t),h=d.cur||d.h0;d.el.style.transition='height .32s cubic-bezier(.32,.72,0,1)';if(v>0.11||h<d.h0-60){d.el.style.height='0px';setTimeout(()=>closeOv(),290);}else{d.el.style.height='';d.el.style.maxHeight='';}return;}const a=d.pts[0],b=d.pts[d.pts.length-1],v=(b.y-a.y)/Math.max(1,b.t-a.t),h=d.cur||d.h0;
 const small=S.smallH||d.H*0.42,full=d.H*0.88;let t;
 if(v<-0.3)t=full;else if(d.st0==='sheet'&&(v>0.11||h<d.h0-50))t=0;else if(v>0.3)t=h>small+30?small:0;else t=[0,small,full].reduce((p,c)=>Math.abs(c-h)<Math.abs(p-h)?c:p);
 d.el.style.transition='height .32s cubic-bezier(.32,.72,0,1)';d.el.style.height=t+'px';
 setTimeout(()=>{S.shH=null;if(!t){closeOv();return;}const want=t===full?'sheet':'wpop';if(S.ov!==want){S.ov=want;renderOv();}else{d.el.style.height=t===full?'':'';d.el.style.maxHeight='';}},290);}
OV.addEventListener('touchstart',e=>{const el=e.target.closest('.wpop,.sheet.full');if(!el)return;sdStart(el,e.touches[0].clientY,!!e.target.closest('.hdl,.shh'));},{passive:true});
OV.addEventListener('touchmove',e=>{if(SD)sdMove(e.touches[0].clientY,e);},{passive:false});
OV.addEventListener('touchend',sdEnd);OV.addEventListener('touchcancel',sdEnd);
// PC 마우스: 손잡이·제목 줄을 끌기
OV.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;const g=e.target.closest('.hdl,.shh');if(!g||e.target.closest('button'))return;const el=g.closest('.wpop,.sheet.full');if(!el)return;sdStart(el,e.clientY,true);g.setPointerCapture(e.pointerId);});
OV.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&SD)sdMove(e.clientY);});
OV.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')sdEnd();});
let selT;document.addEventListener('selectionchange',()=>{clearTimeout(selT);selT=setTimeout(()=>{onSel();krSel();},260);});

// ===== 우리말샘: 한글 낱말 뜻 · 비슷한말 (결과는 저장 안 하고 메모리에만) =====
const KRP=['에서부터','으로부터','에게서','이라고','에서는','으로는','으로서','으로써','처럼','까지','부터','마저','조차','보다','에서','에게','한테','으로','이랑','이나','라고','습니다','했다','였다','었다','았다','한다','는다','하고','하는','하게','하며','하던','했던','은','는','이','가','을','를','에','의','도','만','로','와','과','랑','고','며','게','던','다','한','할','히','지','요','서','면'];
function krStem(w){w=w.replace(/[^가-힣]/g,'');for(const p of KRP){if(w.length>p.length&&w.endsWith(p))return w.slice(0,-p.length);}return w;}
const krWord=w=>String(w||'').replace(/[-^]/g,'');
async function krGet(url){const r=await fetch(url);const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j;}
const KRC={s:{},v:{},e:{}};
function krSearch(q,m){const k=m+'|'+q;if(!KRC.s[k])KRC.s[k]=krGet(`/api/kr/search?m=${m}&q=${encodeURIComponent(q)}`).then(j=>j.items||[]).catch(e=>{delete KRC.s[k];throw e;});return KRC.s[k];}
function krView(code){if(!KRC.v[code])KRC.v[code]=krGet('/api/kr/view?code='+code).catch(e=>{delete KRC.v[code];throw e;});return KRC.v[code];}
// 낱말 하나를 영어 사전처럼 묶기: 동음이의어 → 품사 → 번호 매긴 뜻 + 비슷한말
async function krEntry(q){q=String(q||'').trim();if(KRC.e[q])return KRC.e[q];
 if(/[?*]/.test(q))return KRC.e[q]=await krPattern(q);
 let items=await krSearch(q,'exact'),guess=null;
 if(!items.length){const st=krStem(q);if(st&&st!==q){guess=st;items=await krSearch(st,'exact');if(!items.length)items=await krSearch(st,'start');}}
 const gen=items.filter(x=>!x.type||x.type==='일반어'),use=gen.length?gen:items;
 const words=[...new Set(use.map(x=>krWord(x.word)))];
 if(!words.length)return{q,none:true};
 const pick=words.length===1?words[0]:words.find(w=>w===(guess||q));
 if(!pick)return{q,guess,list:words.slice(0,20).map(w=>{const x=use.find(y=>krWord(y.word)===w);return{word:w,pos:x.pos,def:x.def};})};
 const mine=use.filter(x=>krWord(x.word)===pick),codes=[...new Set(mine.map(x=>x.code))];
 const vs=await Promise.all(codes.slice(0,12).map(c=>krView(c).catch(()=>null)));
 const senses=[],seen=new Set();let pron='';
 codes.forEach((c,i)=>{const v=vs[i],base=mine.filter(x=>x.code===c);if(v&&v.pron&&!pron)pron=v.pron;
  const list=v&&v.senses&&v.senses.length?v.senses.map(se=>({pos:se.pos||base[0].pos,def:se.def,ex:se.ex||[]})):base.map(x=>({pos:x.pos,def:x.def,ex:[]}));
  const origin=v&&v.origin||base[0].origin||'',hom=v&&v.group||origin;
  list.forEach(x=>{if(!x.def||seen.has(x.def))return;seen.add(x.def);senses.push({...x,origin,hom});});});
 const E={q,guess,word:pick,pron,senses};KRC.e[q]=E;return E;}
function krEntryHTML(E,sa){if(!E)return'';
 if(E.none)return`<div class=mut>${/[?*]/.test(E.q||'')?'맞는 말이 없어 · ?는 글자 하나, *는 글자 여러 개':'우리말샘에 없는 말이에요.'}</div>`;
 if(E.list)return`<div class=sl>${E.pat?`‘${esc(E.q)}’에 맞는 말 ${E.list.length}개`:E.guess?`‘${esc(E.guess)}’로 시작하는 말`:'어떤 말을 찾았나요?'}</div>`+E.list.map(x=>`<button class=krrow data-a=${sa} data-w="${esc(x.word)}"><b>${esc(x.word)}</b>${x.pos?` <span class=kpos>${esc(x.pos)}</span>`:''}<div>${esc(x.def)}</div></button>`).join('');
 const homs=[];E.senses.forEach(x=>{let h=homs.find(y=>y.k===x.hom);if(!h){h={k:x.hom,origin:x.origin,pos:[]};homs.push(h);}let p=h.pos.find(y=>y.p===x.pos);if(!p){p={p:x.pos,s:[]};h.pos.push(p);}p.s.push(x);});
 return homs.map((h,hi)=>(homs.length>1?`<div class=khom>${esc(E.word)}<sup>${hi+1}</sup>${h.origin?` <span>${esc(h.origin)}</span>`:''}</div>`:'')
  +h.pos.map(p=>`<div class=ps>${esc(p.p||'뜻')}</div>`+p.s.map((x,i)=>`<div class=sv><div class=ko2><b class=kn>${i+1}</b>${esc(x.def)}</div>${x.ex.slice(0,1).map(t=>`<div class="aex kex">${esc(t)}</div>`).join('')}</div>`).join('')).join('')).join('');}
async function krOpenWord(q){const K=S.kr;if(!K)return;K.loading=true;K.err='';K.E=null;K.title=q;renderOv();
 try{K.E=await krEntry(q);}catch(e){K.err=String(e.message||e);}
 K.loading=false;if(S.kr===K)renderOv();}
function vKrSheet(){const K=S.kr;if(!K)return'';const E=K.E,sel=K.sel;
 const back=K.stack.length?`<button class=lnk data-a=krBack style="margin:0 0 6px">‹ ${esc(K.stack[K.stack.length-1].title)}</button>`:'';
 const ori=E&&E.senses&&E.senses.length&&new Set(E.senses.map(x=>x.hom)).size===1?[E.senses[0].origin].filter(Boolean):[];
 let h=`<div class="scrim" data-a=closeOv></div><div class="sheet full krs"><div class=hdl></div>${back}<div class=shh><div class=hw>${esc(E&&E.word||K.title)}</div>${E&&E.pron?`<span class=ipa>[${esc(E.pron)}]</span>`:''}${ori.length===1?`<span class=ipa>${esc(ori[0])}</span>`:''}</div>`;
 if(K.loading)h+='<div class=oload><span class=spin></span>우리말샘에서 찾는 중</div>';
 else if(K.err)h+=`<div class=mut>${API.kr?'우리말샘에서 가져오지 못했어요 · '+esc(K.err.slice(0,80)):'우리말샘 키 연결 전이에요'}</div>`;
 else h+=krEntryHTML(E,'krGo');
 h+='<div class=krsrc>출처 · 국립국어원 우리말샘 (CC BY-SA 2.0 KR)</div></div>';return h;}
// 한글 읽기: 두 번 톡한 자리의 낱말
function caretAt(x,y){if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);return r&&{node:r.startContainer,off:r.startOffset};}if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);return p&&{node:p.offsetNode,off:p.offset};}return null;}
const KW=/[가-힣ㄱ-ㅎㅏ-ㅣA-Za-z0-9']/;
function wordIn(node,off){if(!node||node.nodeType!==3)return null;const t=node.textContent;let a=off,z=off;while(a>0&&KW.test(t[a-1]))a--;while(z<t.length&&KW.test(t[z]))z++;return a<z?{a,z,text:t.slice(a,z)}:null;}
function krTap(x,y,b){const c=caretAt(x,y);if(!c)return;const w=wordIn(c.node,c.off);if(!w||/[A-Za-z]/.test(w.text))return;
 const s=c.node.parentElement&&c.node.parentElement.closest('[data-sid]');if(!s)return;
 const pr=document.createRange();pr.selectNodeContents(s);pr.setEnd(c.node,w.a);
 const rg=document.createRange();rg.setStart(c.node,w.a);rg.setEnd(c.node,w.z);const g=getSelection();g.removeAllRanges();g.addRange(rg);krSel();}
// 한글 읽기: 고른 범위(두 번 톡 → 낱말, 끌어서 넓히기) 위에 '사전'만 띄우기
function krSel(){return;if(S.route.n!=='kr')return;const rb=$('#rb'),sel=getSelection();
 if(!rb||!sel.rangeCount||sel.isCollapsed){if(S.ov==='krbub'&&!S.bubPress){S.ov=null;S.krs=null;renderOv();}return;}
 const r=sel.getRangeAt(0);if(!rb.contains(r.commonAncestorContainer))return;const text=sel.toString().replace(/\s+/g,' ').trim();if(!text||/[A-Za-z]/.test(text)&&!/[가-힣]/.test(text))return;
 const s=(r.startContainer.nodeType===3?r.startContainer.parentElement:r.startContainer).closest('[data-sid]');
 const pr=document.createRange();if(s){pr.selectNodeContents(s);pr.setEnd(r.startContainer,r.startOffset);}
 const rc=r.getBoundingClientRect(),ph=PH.getBoundingClientRect(),x=Math.max(50,Math.min(ph.width-50,rc.left+rc.width/2-ph.left));let y=rc.bottom-ph.top+12;if(y>ph.height-140)y=rc.top-ph.top-50;
 S.krs={bId:S.route.b,sid:s&&s.dataset.sid,text:text.slice(0,30),pre:s?pr.toString().length:0,len:text.length};S.bub={x,y};S.ov='krbub';renderOv();}
// ===== 옮기는 중 사전: 키보드 위 작은 패널 (영어 → 영어 사전, 한글 → 우리말샘) =====
function edWord(){const ed=$('#edx'),sel=getSelection();if(!ed||!sel.rangeCount)return'';const r=sel.getRangeAt(0);if(!ed.contains(r.startContainer))return'';
 S.kpRange=r.cloneRange();if(!sel.isCollapsed){const t=sel.toString().trim();return t.length<=30?t:'';}
 const w=wordIn(r.startContainer,r.startOffset);return w?w.text:'';}
// 사전에서 찾으면: 키보드 내리고 위 반은 한글 원고, 아래 반은 사전 · 닫으면 다시 키보드
function kpMode(){const on=S.ov==='kpanel'&&!!(S.kp&&S.kp.full);if(PH.classList.contains('kpo')===on)return;PH.classList.toggle('kpo',on);
 if(on){const ko=$('#ko'),a=ko&&ko.querySelector('.ks.act');if(ko&&a)requestAnimationFrame(()=>{const p=OV.querySelector('.kpan.top');if(p){const kr=ko.getBoundingClientRect(),ar=a.getBoundingClientRect(),pb=p.getBoundingClientRect().bottom;ko.scrollTop+=ar.top-pb-14;}else ko.scrollTop=Math.max(0,a.offsetTop-ko.clientHeight*0.12);});}}
// 키보드의 '검색'·'완료' 어느 쪽을 눌러도: 한글 조합이 끝난 뒤 찾고 키보드 내리기
let kpGoT=0;function kpGoQ(){clearTimeout(kpGoT);kpGoT=setTimeout(()=>{const i=$('#kpq');if(!i||!S.kp)return;const q=i.value.trim();i.blur();if(!q||(q===S.kp.q&&(S.kp.E||S.kp.sh||S.kp.loading)))return;S.kp.stack=[];kpLookup(q);},30);}
document.addEventListener('submit',e=>{if(e.target.id==='kpf'){e.preventDefault();kpGoQ();}},true);
async function kpLookup(q){const P=S.kp;q=String(q||'').trim();if(!P||!q)return;P.full=true;const qi=$('#kpq');if(qi&&document.activeElement===qi)qi.blur();if(document.activeElement&&document.activeElement.id==='edx')document.activeElement.blur();kpMode();Object.assign(P,{q,err:'',E:null,sh:null,loading:true,en:/[A-Za-z]/.test(q)});kpRender();
 try{if(P.en){const sh={raw:q,key:q.toLowerCase().replace(/[^a-z' -]/g,'').trim(),from:0,to:0,entry:null};await resolveEntry(sh);P.sh=sh;P.loading=false;if(S.kp===P)kpRender();if(sh.entry)await fillKo(sh.entry);}
  else P.E=await krEntry(q);}catch(e){P.err=String(e.message||e);}
 P.loading=false;if(S.kp===P)kpRender();}
function kpBody(){const P=S.kp;if(!P)return'';let h=P.stack.length?`<button class=lnk data-a=kpBack style="margin:4px 0 0">‹ ${esc(P.stack[P.stack.length-1].q)}</button>`:'';
 if(!P.q)return h;
 if(P.loading)return h+'<div class=oload><span class=spin></span>찾는 중</div>';
 if(P.err)return h+`<div class=mut style="margin-top:8px">못 가져왔어 · ${esc(P.err.slice(0,80))}</div>`;
 if(P.en){const sh=P.sh,e=sh&&sh.entry;h+=`<div class=kpw><b>${esc(sh&&sh.lem||P.q)}</b>${e&&e.ipa?`<span class=ipa>/${esc(e.ipa)}/</span>`:''}</div>`;
  return h+(sh&&sh.head?`<div class=lem>‘${esc(sh.key)}’는 사전에 없어서 <b>${esc(sh.lem)}</b> 뜻 보기</div>`:'')+(sh&&sh.offline?'<div class=mut>사전에 연결할 수 없어요 · 인터넷을 확인해 주세요</div>':dictHTML(e,'사전에 없는 말이에요.','kpGo'));}
 const E=P.E;if(E&&E.word)h+=`<div class=kpw><b>${esc(E.word)}</b>${E.pron?`<span class=ipa>[${esc(E.pron)}]</span>`:''}</div>`;
 return h+krEntryHTML(E,'kpGo')+'<div class=krsrc>출처 · 국립국어원 우리말샘</div>';}
function vKpan(){const P=S.kp;if(!P)return'';return`<div class="kpan${COARSE?' top':' k'}"><form class=kph id=kpf action="javascript:void 0"><input id=kpq class=kpin value="${esc(P.q||'')}" placeholder="찾을 말 (영/한)" enterkeyhint=search autocomplete=off autocapitalize=off spellcheck=false><button type=button class=kpx data-a=kpClose aria-label="닫기">×</button></form><div class=kpb>${kpBody()}</div></div>`;}
function kpRender(){const bd=OV.querySelector('.kpb');if(!bd||S.ov!=='kpanel'){renderOv();return;}bd.innerHTML=kpBody();const i=$('#kpq');if(i&&i.value!==S.kp.q)i.value=S.kp.q||'';}
function onSel(){if(S.cs||S.route.n!=='read'||S.edit||S.ov==='wpop'||S.ov==='sheet')return;const rb=$('#rb'),sel=getSelection();
 if(!sel.rangeCount||sel.isCollapsed){if(S.ov==='bubble'&&!S.bubPress){S.ov=null;renderOv();}return;}
 const r=sel.getRangeAt(0);if(!rb||!rb.contains(r.commonAncestorContainer))return;const a=wOf(r.startContainer,false,r.startOffset),z=wOf(r.endContainer,true,r.endOffset);if(a==null||z==null||z<a)return;
 const rc=r.getBoundingClientRect(),pr=PH.getBoundingClientRect();S.sel={from:a,to:z,rc:{left:rc.left,right:rc.right,top:rc.top,bottom:rc.bottom,width:rc.width}};
 const x=Math.max(110,Math.min(pr.width-110,rc.left+rc.width/2-pr.left));let y=rc.bottom-pr.top+12,up=false;if(y>pr.height-200){y=rc.top-pr.top-50;up=true;}S.bub={x,y,up};S.ov='bubble';renderOv();}
function autoH(t){t.style.height='auto';t.style.height=t.scrollHeight+'px';}

// 옮기기 편집
function setEd(b,sid){{const s0=sentOf(b,sid);if(s0&&S.route.ch!=null&&s0.ch!==S.route.ch){S.route.ch=s0.ch;S.ed=sid;b.pos=sid;render();return;}}const was=!!S.ed;S.ed=sid;if(!was){render();return;}refreshOm(b);}
function caretEnd(el){try{el.focus({preventScroll:true});const r=document.createRange();r.selectNodeContents(el);r.collapse(false);const g=getSelection();g.removeAllRanges();g.addRange(r);}catch(e){}}
function refreshOm(b){const ko=$('#ko'),en=$('#en'),st=ko.scrollTop;ko.innerHTML=koHTML(b)+'<div style=height:50%></div>';ko.scrollTop=st;
 en.querySelectorAll('.s').forEach(s=>s.classList.toggle('act',s.dataset.sid===(S.ed||b.pos)));
 if(!S.ed)return;const ed=$('#edx');if(ed)caretEnd(ed);
 ensureVis(en,en.querySelector(`.s[data-sid="${S.ed}"]`));ensureVis(ko,ko.querySelector('.ks.act'));b.pos=S.ed;b.lastOm=S.ed;}

function after(r,b){
 if((r.n==='read'&&!S.edit)||r.n==='kr'){const rb=$('#rb');
  if(r.top){delete r.top;delete r.sid;rb.scrollTop=0;}else if(keep!=null)restoreAnchor(rb,keep);else if(r.sc){jump(b,r.sc);delete r.sc;}else{const sid=r.sid||b.pos;if(sid)scrollToSid(rb,sid,r.fl?0.3:0.1);delete r.sid;if(r.fl){const[f,t]=r.fl;delete r.fl;setTimeout(()=>flashRange(rb,f,t),60);}}
  trackPos(b);let csR;rb.addEventListener('scroll',()=>{trackPos(b);if(S.cs&&!csR)csR=requestAnimationFrame(()=>{csR=0;if(S.cs)csPlace();});});bindThumb(rb);
  if(r.n==='read'){bindMemo(b);
   rb.addEventListener('click',e=>{const w=e.target.closest('.w'),now=Date.now();
    if(TOUCH&&w&&!w.classList.contains('ul')){const i=+w.dataset.i;if(now-LT.t<380&&LT.i===i){LT={t:0,i:-1};csStart(i);return;}LT={t:now,i};}
    if(S.ov==='bubble'){const sel=getSelection();if(S.cs||!sel.rangeCount||sel.isCollapsed)closeOv();return;}
});
   swipe(rb,dx=>{if(dx<0)toMode(b,'om');});}
  else{swipe(rb,dx=>{if(dx>0)toMode(b,'om');});
   let lt={t:0,x:0,y:0};rb.addEventListener('click',e=>{if(S.swiped)return;const now=Date.now();
    const w=e.target.closest('.w');
    if(w&&now-lt.t<380&&Math.abs(e.clientX-lt.x)<30&&Math.abs(e.clientY-lt.y)<30){lt={t:0,x:0,y:0};const ws=[...rb.querySelectorAll(`.w[data-e="${w.dataset.e}"]`)];S.cs={from:+ws[0].dataset.i,to:+ws[ws.length-1].dataset.i};csPaint();csPlace();const clr=()=>{const g=getSelection();if(g&&g.rangeCount)g.removeAllRanges();};clr();setTimeout(clr,60);setTimeout(clr,250);return;}
    if(S.ov==='bubble'){closeOv();}lt={t:now,x:e.clientX,y:e.clientY};});}}
 if(r.n==='omWork'){const ko=$('#ko'),en=$('#en');
  if(S.ed){refreshOm(b);
   const val=()=>{const e=$('#edx');return e?e.textContent.replace(/ /g,' '):'';};
   ko.addEventListener('input',e=>{if(e.target.id!=='edx')return;const v=val();
    if(/  $/.test(v)){const t=v.replace(/\s+$/,'');b.ko[S.ed]=t;const i=b.sents.findIndex(s=>s.sid===S.ed),n=b.sents[i+1];if(n){b.brk[n.sid]=true;setEd(b,n.sid);toast('새 문단');}else{e.target.textContent=t;caretEnd(e.target);}return;}
    b.ko[S.ed]=v;if(!v.trim())delete b.ko[S.ed];ensureVis(ko,ko.querySelector('.ks.act'));});
   ko.addEventListener('keydown',e=>{if(e.target.id!=='edx')return;
    if(e.key==='Backspace'&&!val()&&b.brk[S.ed]){e.preventDefault();delete b.brk[S.ed];refreshOm(b);return;}
    if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();b.ko[S.ed]=val().trim();if(!b.ko[S.ed])delete b.ko[S.ed];const i=b.sents.findIndex(s=>s.sid===S.ed),n=b.sents[i+1];if(n)setEd(b,n.sid);else{toast('마지막 문장까지 옮겼어요');A.edDone();}}});
   ko.addEventListener('paste',e=>{if(e.target.id!=='edx')return;e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text').replace(/\s+/g,' ');document.execCommand('insertText',false,t);});}
  else{const p0=b.lastOm||b.pos;if(r.top){delete r.top;en.scrollTop=0;ko.scrollTop=0;}else if(p0){scrollToSid(en,p0,0.3);const t=ko.querySelector(`[data-sid="${p0}"]`);if(t)ko.scrollTop=t.offsetTop-ko.clientHeight*0.3;}refreshOm(b);updBar(b);
   ko.addEventListener('scroll',()=>{const sid=anchorSid(ko,0.3);if(sid){b.pos=sid;scrollToSid(en,sid,0.3);en.querySelectorAll('.s').forEach(s=>s.classList.toggle('act',s.dataset.sid===sid));updBar(b);}});}
  swipe(en,dx=>toMode(b,dx>0?'yeom':'ko'));}
 
}
// 영/옮/한 오갈 때: 모드마다 마지막 스크롤 자리 기억 · 책에서 나가면 잊음(다시 들어오면 맨 위)
let MP=null;
function modePos(){const r=S.route;if(!MP||MP.b!==r.b)return;const box=r.n==='omWork'?$('#ko'):$('#rb');if(box)MP[r.n]={y:box.scrollTop,ch:r.ch,en:r.n==='omWork'&&$('#en')?$('#en').scrollTop:0};}
function toMode(b,m){if(!MP||MP.b!==b.id)MP={b:b.id};modePos();closeOv(true);getSelection().removeAllRanges();S.memo=false;S.medit=null;S.ed=null;S.edit=false;
 const n=m==='yeom'?'read':m==='om'?'omWork':'kr',p=MP[n];S.route={n,b:b.id,top:1};if(p&&p.ch!=null)S.route.ch=p.ch;render();
 const put=()=>{const box=n==='omWork'?$('#ko'):$('#rb');if(!box||!p||S.route.n!==n)return;box.scrollTop=p.y;if(n==='omWork'&&$('#en'))$('#en').scrollTop=p.en;};
 put();requestAnimationFrame(put);setTimeout(put,120);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(put);}

// ---------- 액션 ----------
const A={
 tab:t=>{S.route=rootOf(t.dataset.t);S.hist=[];reset();render();},
 back,
 sort:()=>{S.sortT=!S.sortT;render();toast(S.sortT?'제목순':'추가순');},
 goAdd:()=>{resetF();go({n:'add'});},
 openBook:t=>go({n:'book',b:t.dataset.b,lang:t.dataset.l}),
 lang:t=>{const l=t.dataset.l;setLang(l);if(l===(S.route.lang||'en'))return;$('#fi').classList.toggle('k',l==='ko');const w=$('.bk2');if(w)w.style.setProperty('--tint',tintOf(book(S.route.b),l==='ko'));setTimeout(()=>{S.route.lang=l;render();},430);},
 info:()=>{S.ov='info';renderOv();},
 setCov:t=>{const b=book(S.route.b),ko=S.route.lang==='ko';if(ko){b.my.color=t.dataset.c;b.my.img=null;b.my.custom=true;}else{b.cover.color=t.dataset.c;b.cover.img=null;}renderOv();},
 infoAlbum:()=>{S.covTarget={b:S.route.b,ko:S.route.lang==='ko'};$('#fcov').click();},
 search:async()=>{const q=F.q.trim();if(!q){toast('검색어를 적어 주세요');return;}F.res=null;F.searching=true;render();const{items,err}=await bookSearch(q);
  F.searching=false;F.res=items.map(x=>({...x,color:'#e9e5df'}));if(!items.length)toast(err?'책 정보 검색이 잠시 붐벼요 · 잠시 뒤 다시 찾거나 직접 적어 주세요':'검색 결과가 없어요');render();},
 isearch:async()=>{const inp=$('#iq'),q=(inp&&inp.value||'').trim();if(!q){toast('검색어를 적어 주세요');return;}S.iq=q;S.ires=null;S.isearching=true;renderOv();const{items,err}=await bookSearch(q);S.isearching=false;S.ires=items;if(!items.length)toast(err?'책 정보 검색이 잠시 붐벼요 · 잠시 뒤 다시 찾아 주세요':'검색 결과가 없어요');renderOv();},
 ipick:t=>{const b=book(S.route.b),x=(S.ires||[])[+t.dataset.i];if(!x)return;b.title=x.title||b.title;b.author=x.author||b.author;b.pub=x.pub||b.pub;if(x.img)b.cover.img=x.img;S.ires=null;S.iq='';saveSoon();render();S.ov='info';renderOv();toast('책 정보를 바꿨어요');},
 iclose:()=>{S.ires=null;renderOv();},
 closeRes:()=>{F.res=null;render();},
 pick:t=>{const x=F.res[+t.dataset.i];Object.assign(F,{title:x.title,author:x.author,pub:x.pub,color:x.color,mode:'search',img:x.img||null,res:null,q:''});render();},
 cmode:t=>{F.mode=t.dataset.m;F.img=null;S.covTarget=null;if(F.mode==='album')$('#fcov').click();render();},
 pickCover:()=>{S.covTarget=null;$('#fcov').click();},
 register:()=>{if(!F.title.trim()){toast('제목을 적어 주세요');return;}const COLS=['#e9d8c4','#c9d6c3','#d7d3e8','#f0d9a8','#cfe0e8'];
  mkBook({title:F.title.trim(),author:F.author.trim(),pub:F.pub.trim(),color:F.mode==='search'?F.color:COLS[U%COLS.length],img:F.img});S.route={n:'shelf'};S.hist=[];render();toast('서재에 꽂았어요');},
 read:()=>{const b=book(S.route.b);go({n:'read',b:b.id,sid:b.pos,top:1});},
 goOm:()=>{const b=book(S.route.b);if(b.lastOm)b.pos=b.lastOm;else if(!b.pos){const s=b.sents.find(x=>!kt(b,x.sid));b.pos=s&&s.sid;}go({n:'omWork',b:b.id,top:1});},
 readKo:()=>{const b=book(S.route.b);go({n:'kr',b:b.id,sid:b.pos,top:1});},
 chOpen:t=>{const b=book(S.route.b),s=b.sents.find(x=>x.ch===+t.dataset.n);if(!s)return;b.pos=s.sid;go(S.route.lang==='ko'?(doneCount(b)?{n:'kr',b:b.id,sid:s.sid}:{n:'omWork',b:b.id}):{n:'read',b:b.id,sid:s.sid});},
 fab:()=>{S.ov='fab';renderOv();},
 shelfLang:t=>{const l=t.dataset.l;if((S.shelfLang||'en')===l)return;const w=UI2&&$('#sfw');if(w){setLang(l);const k=l==='ko';w.classList.toggle('skr',k);w.querySelectorAll('.sfi .fi').forEach(f=>f.classList.toggle('k',k));w.querySelectorAll('.sfl [data-l]').forEach(x=>x.classList.toggle('on',x.dataset.l===l));cfLayout();return;}setLang(l);render();const g=$('#shg');if(g){g.classList.add('flipin');setTimeout(()=>g.classList.remove('flipin'),500);}},
 goNote:()=>go({n:'amShelf'}),
 nextCh:t=>{const b=book(S.route.b),n=+t.dataset.n,s=b.sents.find(x=>x.ch===n);if(!s)return;b.pos=s.sid;b.lastOm=s.sid;S.ed=null;S.route={...S.route,ch:n,sid:s.sid};render();const box=$('#rb')||$('#ko');if(box&&S.route.n!=='omWork')box.scrollTop=0;},
 // 지우기: 한 번 누르면 '삭제'로 바뀌고, 한 번 더 누르면 지움
 xdel:t=>{if(!t.classList.contains('arm')){document.querySelectorAll('.xdel.arm').forEach(x=>{x.classList.remove('arm');x.textContent='×';});t.classList.add('arm');t.textContent='삭제';clearTimeout(S._xT);S._xT=setTimeout(()=>{t.classList.remove('arm');t.textContent='×';},2500);return;}
  const k=t.dataset.k,b=t.dataset.b&&book(t.dataset.b);
  if(k==='card')S.cards=S.cards.filter(c=>c.id!==t.dataset.id);
  else if(k==='scrap'&&b)b.scraps=b.scraps.filter(x=>x.id!==t.dataset.id);
  else if(k==='memo'&&b){delete b.notes[t.dataset.sid];if(S.medit===t.dataset.sid)S.medit=null;}
  saveSoon();if($('#ml')&&S.route.n==='read'){refreshMemo(book(S.route.b));toast('메모를 지웠어요');return;}
  const bd=$('.body'),st=bd&&bd.scrollTop;render();if($('.body'))$('.body').scrollTop=st;toast(k==='card'?'단어를 지웠어요':k==='scrap'?'스크랩을 지웠어요':'메모를 지웠어요');},
 goShelf:()=>{S.hist=[];S.route={n:'shelf'};reset();render();},
 me:t=>{t.classList.remove('nod');void t.offsetWidth;t.classList.add('nod');if(Date.now()-ME_LP<800)return;toast('내 캐릭터 꾸미기는 곧 열려요');},
 bkSave:async()=>{saveNow();const d=new Date(),ymd=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
  const data={app:'omgini',kind:'backup',at:d.toISOString(),v:1,U,seeds:S.seeds||[],books:S.books.map(b=>{const{sents,toks,...rest}=b;return rest;}),cards:S.cards,cache:CACHE};
  const name=`옮긴이_백업_${ymd}.json`,blob=new Blob([JSON.stringify(data)],{type:'application/json'});
  try{const f=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});toast('백업 파일을 저장했어요');return;}}catch(e){if(e&&e.name==='AbortError')return;}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('백업 파일을 저장했어요');},
 bkLoad:()=>{let i=$('#fbk');if(!i){i=document.createElement('input');i.type='file';i.id='fbk';i.accept='.json,application/json';i.hidden=true;document.body.appendChild(i);
  i.addEventListener('change',()=>{const f=i.files[0];i.value='';if(!f)return;const r=new FileReader();r.onload=async()=>{let d;try{d=JSON.parse(r.result);}catch(e){toast('백업 파일을 읽지 못했어요');return;}
   if(!d||d.app!=='omgini'||!Array.isArray(d.books)){toast('옮긴이 백업 파일이 아니에요');return;}
   if(!confirm(`백업(${d.books.length}권)으로 지금 서재를 바꿀까요?\n지금 기기에 있는 내용은 백업 내용으로 바뀌어요.`))return;
   try{await DB.set('state2',{v:1,U:d.U||0,seeds:d.seeds||[],books:d.books,cards:d.cards||[],cache:d.cache||{}});BKLOADED=true;location.reload();}catch(e){toast('불러오기 실패 · '+String(e.message||e).slice(0,40));}};r.readAsText(f);});}
  i.click();},
 gutMore:async()=>{const b=book(S.route.b);if(!b||!b.gut||!b.gut.next||b.gut.loading)return;b.gut.loading=true;render();
  try{const r=await fetch('/api/gtext?id='+b.gut.id);const j=await r.json();if(!r.ok||!j.text)throw new Error(j.error||r.status);
   const{chs,cut,next}=splitBook(j.text,30000,b.gut.next);let n=b.chs.length?b.chs[b.chs.length-1].n:0,first=n+1;
   chs.forEach(c=>{if(c.cont&&n>0)addParas(b,n,'',c.paras,1);else{n++;addParas(b,n,c.sub,c.paras,1);}});build(b);
   b.gut.next=cut?next:0;delete b.gut.loading;saveSoon();render();toast(cut?`이어서 담았어요 (#${n}까지) · 아직 뒷부분이 더 있어요`:`끝까지 다 담았어요 (#${n}까지)`);}
  catch(e){delete b.gut.loading;render();toast('불러오기 실패 · '+String(e.message||e).slice(0,50));}},
 uiToggle:()=>{UI2=!UI2;try{localStorage.setItem('omgini-ui',UI2?'b':'a');}catch(e){}closeOv(true);render();toast(UI2?'새 디자인으로 바꿨어요':'예전 디자인으로 바꿨어요');},
 chSub:t=>{const b=book(S.route.b),ch=b.chs.find(x=>x.n===+t.dataset.n);if(!ch)return;const v=prompt(`#${ch.n} 소제목`,ch.sub||'');if(v==null)return;ch.sub=v.trim();saveSoon();render();toast(ch.sub?'소제목을 바꿨어요':'소제목을 지웠어요');},
 src:t=>{const b=book(S.route.b),last=b.chs[b.chs.length-1];CAP={lines:OCR,a:null,z:null,txt:'',n:last?last.n+1:1,sub:'',img:null,b:b.id};const s=t.dataset.s;
  if(s==='man'){S.scan=false;closeOv(true);go({n:'manual',b:b.id});return;}
  const f=$('#fimg');if(s==='cam')f.setAttribute('capture','environment');else f.removeAttribute('capture');closeOv();f.click();},
 ol:t=>{saveCap();const i=+t.dataset.i;if(CAP.a==null||CAP.z!=null){CAP.a=i;CAP.z=null;}else CAP.z=i;const sc=$('.body').scrollTop;render();$('.body').scrollTop=sc;},
 capAdd:()=>{saveCap();const add=capRange();if(!add)return;CAP.txt=(CAP.txt.trim()?CAP.txt.trim()+'\n':'')+add;CAP.a=CAP.z=null;const sc=$('.body').scrollTop;render();$('.body').scrollTop=sc;toast('추가했어요');},
 capDone:()=>{saveCap();const paras=CAP.txt.split(/\n+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean),n=parseInt(CAP.n);if(!paras.length){toast('텍스트를 추가해 주세요');return;}if(!n){toast('페이지 번호를 적어 주세요');return;}
  const b=book(CAP.b);addParas(b,n,CAP.sub.trim(),paras);S.hist.pop();S.route={n:'book',b:b.id,lang:'en'};render();toast(`#${n}에 ${paras.length}문단 등록했어요`);},
 rmenu:()=>{S.ov='rmenu';renderOv();},
 edit:()=>{S.edit=true;closeOv(true);render();},
 editSave:()=>{const b=book(S.route.b);SC.querySelectorAll('.chsub').forEach(i=>{const ch=b.chs.find(x=>x.n===+i.dataset.n);if(ch){const v=i.value.replace(/\s+/g,' ').trim();if(v)ch.sub=v;else delete ch.sub;}});SC.querySelectorAll('.ed').forEach(t=>{const ch=b.chs.find(x=>x.n===+t.dataset.n);if(ch)ch.paras=t.value.split(/\n+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);});build(b);S.edit=false;render();toast('원문을 고쳤어요');},
 cropOk:()=>{const c=S.crop,u=cropOut();S.crop=null;c.ok(u);},
 cropNo:()=>{const c=S.crop;S.crop=null;c.no();},
 memo:()=>{{const b=book(S.route.b);if(b&&S.medit)mEnd(b);}S.memo=!S.memo;S.medit=null;closeOv(true);render();},
 selMemo:()=>{const b=book(S.route.b),sid=b.toks[S.sel.from].sid;getSelection().removeAllRanges();csClear();closeOv(true);if(S.medit)mEnd(b);S.memo=true;S.medit=null;if(b.notes[sid]==null)b.notes[sid]='';render();mEdit(b,sid);},
 mAdd:()=>{const b=book(S.route.b);if(S.medit)mEnd(b);const sid=b.pos||(b.sents[0]&&b.sents[0].sid);if(!sid)return;if(b.notes[sid]==null)b.notes[sid]='';mEdit(b,sid);},
 mDone:()=>mEnd(book(S.route.b)),
 mjump:t=>{const b=book(S.route.b),sid=t.dataset.sid;{const s0=sentOf(b,sid);if(s0&&S.route.ch!=null&&s0.ch!==S.route.ch){const me=S.medit;S.route={...S.route,ch:s0.ch,sid};b.pos=sid;render();markAct(sid);return;}}scrollToSid($('#rb'),sid,0.25);b.pos=sid;markAct(sid);if(!S.medit)setTimeout(()=>{if(!S.medit)markAct(null);},1400);},
 jump:t=>jump(book(S.route.b),t.dataset.sc),
 mode:t=>{const b=book(S.route.b),cur={read:'yeom',omWork:'om',kr:'ko'}[S.route.n];if(t.dataset.m!==cur)toMode(b,t.dataset.m);},
 scrap:()=>{const b=book(S.route.b),{from,to}=S.sel;b.scraps.push({id:nid('s'),from,to,ch:b.toks[from].ch,text:b.toks.slice(from,to+1).map(x=>x.w).join(' '),color:b.scol[b.scraps.length%b.scol.length]});getSelection().removeAllRanges();closeOv(true);render();toast('스크랩했어요');},
 selWord:()=>{const b=book(S.route.b),{from,to,rc}=S.sel;getSelection().removeAllRanges();csClear();openPop(b.id,from,to,rc);},
 upop:t=>{if(S.swiped)return;const c=S.cards.find(x=>x.id===t.dataset.c),u=c.uses[+t.dataset.k];openPop(c.bookId,u.from,u.to,t.getBoundingClientRect());},
 syn:t=>{const w=t.dataset.w;let base=S.sheet;
  if(!base){const c=S.cards.find(x=>x.id===S.route.c);if(!c)return;const u=c.uses[0];base=Object.assign({bId:c.bookId,size:'small',ai:false,alts:0},lookup(book(c.bookId),u.from,u.to));}
  S.shStack=S.sheet?[...(S.shStack||[]),S.sheet]:[];const k=w.toLowerCase();
  const sh={bId:base.bId,size:'small',ai:false,alts:0,raw:w,key:k,lem:k,entry:null,sid:base.sid,from:base.from,to:base.to,via:base.via||base.raw,loading:true};
  S.sheet=sh;S.shH=null;S.ov='sheet';renderOv();const sc=OV.querySelector('.sheet');if(sc)sc.scrollTop=0;
  resolveEntry(sh).then(()=>fillKo(sh.entry)).then(()=>{sh.loading=false;if(S.sheet===sh)renderOv();});},
 synBack:()=>{const st=S.shStack||[];if(!st.length){closeOv();return;}S.sheet=st.pop();S.ov='sheet';renderOv();},
 delAsk:()=>{S.ov='delc';renderOv();},
 delNo:()=>{S.ov='info';renderOv();},
 delYes:()=>{const id=S.route.b;S.books=S.books.filter(x=>x.id!==id);S.cards=S.cards.filter(c=>c.bookId!==id);closeOv(true);S.hist=[];go({n:'shelf'});S.hist=[];toast('책을 삭제했어요');saveSoon();},
 say:()=>{const sh=S.sheet;if(!sh)return;const e=sh.entry;say(sh.raw,e&&sh.lem===sh.key?e.au:(e&&sh.raw.toLowerCase()===sh.lem?e.au:''));},
 addTab:t=>{F.tab=t.dataset.t;render();},
 gsearch:async()=>{const inp=$('#gq'),q=(inp&&inp.value||'').trim();F.gq=q;if(!q){toast('검색어를 적어 주세요');return;}F.gres=null;F.gloading='찾는 중';render();
  try{const ck='gs:'+q.toLowerCase();let j=null;try{j=JSON.parse(sessionStorage.getItem(ck)||'null');}catch(e){}
   if(!j){const r=await fetch('/api/gsearch?q='+encodeURIComponent(q));j=await r.json();if((j.items||[]).length)try{sessionStorage.setItem(ck,JSON.stringify(j));}catch(e){}}F.gres=j.items||[];if(!F.gres.length&&j.err)toast('검색 실패 · '+j.err);}catch(e){F.gres=[];toast('검색 실패 · 인터넷을 확인해 주세요');}F.gloading=null;render();},
 gpick:async t=>{const x=(F.gres||[])[+t.dataset.i];if(!x||F.gloading)return;F.gloading=`‘${x.title}’ 본문 불러오는 중`;render();
  try{const r=await fetch('/api/gtext?id='+x.id);const j=await r.json();if(!r.ok||!j.text)throw new Error(j.error||r.status);
   const{chs,cut,next}=splitBook(j.text);if(!chs.length)throw new Error('본문을 나누지 못했어요');
   const b=mkBook({title:j.title||x.title,author:j.author||x.author,pub:'Project Gutenberg',img:j.img||x.img,color:['#F2A477','#A9BCAB','#F0A6D3','#EDF09B','#1F5A7A'][U%5]});
   chs.forEach((c,k)=>addParas(b,k+1,c.sub,c.paras,1));build(b);b.gut={id:x.id,next:cut?next:0};F.gloading=null;saveSoon();S.hist=[];go({n:'book',b:b.id,lang:'en'});S.hist=[{n:'shelf'}];
   toast(cut?`앞부분 ${chs.length}챕터까지 불러왔어요 (긴 책이라 나눠 담았어요)`:`${chs.length}챕터 불러왔어요`);}
  catch(e){F.gloading=null;render();toast('불러오기 실패 · '+String(e.message||e).slice(0,50));}},
 krGo:t=>{const K=S.kr;if(!K)return;K.stack.push({title:K.E&&K.E.word||K.title,E:K.E});krOpenWord(t.dataset.w);const sc=OV.querySelector('.sheet');if(sc)sc.scrollTop=0;},
 krBack:()=>{const K=S.kr;if(!K||!K.stack.length)return;const p=K.stack.pop();K.E=p.E;K.title=p.title;K.err='';K.loading=false;renderOv();},
 krDict:()=>{let k=S.krs;if(S.cs&&S.route.n==='kr'){const rb=$('#rb'),A0=wEl(rb,S.cs.from),Z0=wEl(rb,S.cs.to);if(A0&&Z0){const rg=document.createRange();rg.setStartBefore(A0);rg.setEndAfter(Z0);const text=rg.toString().replace(/\s+/g,' ').trim(),s=A0.closest('[data-sid]');k={bId:S.route.b,sid:s&&s.dataset.sid,text:text.slice(0,30),pre:0,len:text.length};}csClear();}if(!k)return;S.bubPress=false;getSelection().removeAllRanges();S.krs=null;S.kr={sel:k,stack:[],title:k.text};S.ov='krsheet';krOpenWord(k.text);},
 kpOpen:()=>{if(S.ov==='kpanel'){A.kpClose();return;}const q=edWord();S.kp={q,stack:[]};S.ov='kpanel';renderOv();if(q)kpLookup(q);},
 kpClose:()=>{S.kp=null;S.ov=null;renderOv();const ed=$('#edx');if(ed){try{ed.focus({preventScroll:true});if(S.kpRange&&ed.contains(S.kpRange.startContainer)){const g=getSelection();g.removeAllRanges();g.addRange(S.kpRange);}else caretEnd(ed);}catch(e){}}S.kpRange=null;},
 kpGo:t=>{const P=S.kp;if(!P)return;P.stack.push({q:P.q,en:P.en,E:P.E,sh:P.sh});kpLookup(t.dataset.w);const bd=OV.querySelector('.kpb');if(bd)bd.scrollTop=0;},
 kpBack:()=>{const P=S.kp;if(!P||!P.stack.length)return;Object.assign(P,P.stack.pop(),{err:'',loading:false});kpRender();},
 toSheet:()=>{S.shH=null;S.ov='sheet';renderOv();},
 toCard:t=>{const id=t.dataset.c;closeOv(true);go({n:'card',c:id});},
 closeOv:()=>closeOv(),closeOvR:()=>{closeOv(true);render();},
 save:()=>{if(S.lp){S.lp=false;return;}saveCard(S.sheet,false);renderOv();if(['read','omWork'].includes(S.route.n)){const ov=S.ov,sh=S.sheet,ps=S.popStyle;render();S.ov=ov;S.sheet=sh;S.popStyle=ps;renderOv();}},
 ai:async()=>{const sh=S.sheet,b=book(sh.bId),s=sentOf(b,sh.sid);sh.ai=true;sh.aiText=null;renderOv();
  const r=await aiCall('interpret',{sentence:s.text,phrase:sh.raw,title:b.title});if(r){const c=savedCard(sh);if(c){c.ai=c.ai||{};c.ai[sh.sid]=r;}}sh.aiText=r||(AI[s.text]?AI[s.text]+' (샘플)':API.ai?'(AI가 답하지 못했어요 · 잠시 뒤 다시 눌러 주세요)\n'+API.err:'(AI 키 연결 전 · 연결하면 여기 해석이 나와)');if(S.sheet===sh)refreshSoft();},
 alt:async()=>{const sh=S.sheet,b=book(sh.bId),k=sh.entry?sh.lem:sh.key;if(!sh.alts){sh.altLoading=true;renderOv();await ensureAlts(k,sh.raw,sentOf(b,sh.sid).text);sh.altLoading=false;if(!ALT[k]&&!CACHE.alt[k]&&API.ai){renderOv();toast('AI가 답하지 못했어요 · '+(API.err||'').slice(0,60));return;}}S.sheet.alts=3;renderOv();},
 edDone:()=>{S.ed=null;closeOv(true);render();},
 bgMenu:()=>{S.ov='bgMenu';renderOv();},
 scolMenu:()=>{S.ov='scol';renderOv();},
 scolDel:t=>{const b=book(S.route.b);if(b.scol.length<=1){toast('한 가지 색은 남겨 주세요');return;}b.scol.splice(+t.dataset.i,1);saveSoon();render();renderOv();},
 setBg:t=>{book(S.route.b).my.bg=t.dataset.c;closeOv(true);render();S.ov='bgMenu';renderOv();},
 amSeg:t=>{AM.seg=t.dataset.s;Q={mode:null,i:0,ans:null};keepRail(render);},amBk:t=>{AM.bk=t.dataset.k;Q={mode:Q.mode,i:0,ans:null};keepRail(render);},
 card:t=>go({n:'card',c:t.dataset.c}),
 cAlt:async t=>{const c=S.cards.find(x=>x.id===t.dataset.c);if(!CA[c.id]){const b=book(c.bookId);toast('표현 만드는 중…');await ensureAlts(c.lemma,c.uses[0].form,sentOf(b,c.uses[0].sid).text);if(!ALT[c.lemma]&&!CACHE.alt[c.lemma]&&API.ai){toast('AI가 답하지 못했어요 · '+(API.err||'').slice(0,60));return;}}CA[t.dataset.c]=3;const bd=$('.body'),st=bd.scrollTop;render();$('.body').scrollTop=st+60;},
 cardDict:t=>{const c=S.cards.find(x=>x.id===t.dataset.c),u=c.uses[0];S.sheet=Object.assign({bId:c.bookId,ai:false,alts:0},lookup(book(c.bookId),u.from,u.to));S.ov='sheet';renderOv();},
 goSid:t=>{const b=book(t.dataset.b);b.pos=t.dataset.sid;const s=sentOf(b,t.dataset.sid);go({n:'read',b:b.id,sid:t.dataset.sid,fl:[+(t.dataset.f??s.from),+(t.dataset.t??s.to)]});},
 goScrap:t=>go({n:'read',b:t.dataset.b,sc:t.dataset.sc}),
 qhub:()=>{Q={mode:null,i:0,ans:null};render();},
 qgo:t=>{Q={mode:t.dataset.k,i:0,ans:null};render();if(Q.mode==='listen')setTimeout(()=>tts(qSent(),0.85),200);},
 qchk:()=>{const v=($('#qin')||{}).value||'';Q.ans=v.trim();render();},
 qskip:()=>{Q.ans='';render();},
 qself:t=>{Q.score=(Q.score||0)+(+t.dataset.v);A.qn();},
 qsay:t=>tts(qSent(),+t.dataset.r||0.9),
 qmic:()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return;speechSynthesis&&speechSynthesis.cancel();const r=new R();r.lang='en-US';r.interimResults=false;r.maxAlternatives=1;
  r.onresult=e=>{Q.ans=e.results[0][0].transcript;Q.rec=false;render();};r.onerror=e=>{Q.rec=false;render();toast(e.error==='not-allowed'?'마이크 권한을 허용해 주세요':'잘 듣지 못했어요 · 다시 눌러 주세요');};r.onend=()=>{if(Q.rec){Q.rec=false;render();}};
  Q.ans=null;Q.rec=true;render();try{r.start();}catch(e){Q.rec=false;render();}},
 qa:t=>{if(Q.ans!=null)return;Q.ans=+t.dataset.k;render();},qn:()=>{Q.i++;Q.ans=null;Q.rec=false;render();if(Q.mode==='listen')setTimeout(()=>tts(qSent(),0.85),200);}
};
// 'edit' 은 두 곳에서 씀: 메뉴의 원문 고치기 / 옮의 문장 누르기
const editOrig=A.edit;A.edit=t=>{if(S.route.n==='omWork'){const b=book(S.route.b);if(S.swiped)return;setEd(b,t.dataset.sid);if($('#edx'))$('#edx').focus();return;}editOrig(t);};

// ===== iOS 26 리퀴드 글래스 모션 =====
// 스프링(질량 1): k 단단함, c 감쇠 → 0→1 진행값을 1/120초마다
function springPts(k,c,v0){const dt=1/120,pts=[0];let x=0,v=v0||0;for(let t=0;t<2.5;t+=dt){v+=(-k*(x-1)-c*v)*dt;x+=v*dt;pts.push(x);if(t>.12&&Math.abs(x-1)<.002&&Math.abs(v)<.03)break;}pts.push(1);return pts;}
const LIN=(()=>{try{return CSS.supports('transition-timing-function','linear(0, 1)');}catch(e){return false;}})();
function springEase(k,c){const p=springPts(k,c),st=Math.max(1,Math.ceil(p.length/40)),a=[];for(let i=0;i<p.length;i+=st)a.push(+p[i].toFixed(4));if(a[a.length-1]!==1)a.push(1);return{easing:LIN?'linear('+a.join(',')+')':'cubic-bezier(.3,1.35,.5,1)',duration:Math.round(p.length/120*1000)};}
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const anims=el=>el&&el.getAnimations?el.getAnimations():[];

// --- 세그먼트(영/옮/한 · EN/한 · 노트 탭): 고른 칸의 캡슐이 렌즈처럼 들려 올라 미끄러지고, 끌 수도 있음 ---
const SEGSEL='#ph.ui2 .mode,#ph.ui2 .seg,#ph.ui2 .gpill.lt';
const LX=1.16,LY=1.34; // 들렸을 때 크기 (iOS 26 렌즈)
const segKey=c=>{const b=c.querySelector('button[data-a]');return b?b.dataset.a:'';};
const segBtns=c=>[...c.querySelectorAll(':scope>button')];
const segRect=b=>({x:b.offsetLeft,y:b.offsetTop,w:b.offsetWidth,h:b.offsetHeight});
function segKnob(c){let k=c.querySelector(':scope>.sk');if(!k){k=document.createElement('i');k.className='sk';k.innerHTML='<i class=skb><i class=skf></i><i class=skg></i></i>';c.prepend(k);}
 k.b=k.firstChild;k.f=k.b.firstChild;k.g=k.b.lastChild;return k;}
function segStop(k){[k,k.b,k.f,k.g].forEach(e=>anims(e).forEach(a=>a.cancel()));}
// 캡슐 상태 한 번에: x(왼쪽), w(폭), sx·sy(늘림), lift(0 채움 ~ 1 유리)
function segPut(c,s){const k=segKnob(c);k.style.width=s.w+'px';k.style.height=s.h+'px';k.style.top=s.y+'px';k.style.transform=`translateX(${s.x}px)`;
 k.b.style.transform=`scale(${s.sx||1},${s.sy||1})`;k.g.style.opacity=s.lift||0;k.f.style.opacity=1-Math.min(1,s.lift||0);k.st=s;}
function segRest(c){const on=c.querySelector(':scope>button.on'),k=segKnob(c);if(!on){k.style.opacity=0;return;}k.style.opacity=1;segStop(k);const r=segRect(on);segPut(c,{...r,sx:1,sy:1,lift:0});c.classList.remove('lift');segBtns(c).forEach(b=>b.classList.remove('mag'));}
function segSync(){document.querySelectorAll(SEGSEL).forEach(c=>{if(!c._busy)segRest(c);});}
function segMag(c,b){segBtns(c).forEach(x=>x.classList.toggle('mag',x===b));}
// 지금 상태(from)에서 목표 칸(to)으로: 위치는 살짝 출렁이는 스프링, 빠를수록 가로로 늘어남, 도착하면 다시 채워지며 톡 내려앉음
function segTravel(c,to,o){o=o||{};const k=segKnob(c),f=k.st||{...segRect(to),sx:1,sy:1,lift:0},r=segRect(to);segStop(k);
 if(RM()){segRest(c);return;}
 const P=springPts(230,25),dt=1000/120,N=P.length,fc=f.x+f.w/2,tc=r.x+r.w/2;
 const startLift=o.lifted?1:0,K=[],B=[],G=[],F=[];let land=-1,prevC=fc;
 for(let i=0;i<N;i++){const t=i*dt,p=P[i],cx=fc+(tc-fc)*p,w=f.w+(r.w-f.w)*Math.min(1,Math.max(0,p));
  let up=startLift?1:Math.min(1,t/95);up=1-(1-up)*(1-up);
  if(land<0&&p>.9)land=t;let lf=up;if(land>=0){const u=Math.min(1,(t-land)/230);lf=up*((1-u)*(1-u)-.12*Math.sin(Math.PI*u));}
  const v=Math.abs(cx-prevC)/dt;prevC=cx;const st=Math.min(.18,v*.32)*Math.max(0,lf);
  const sx=(w/r.w)*(1+(LX-1)*lf+st),sy=1+(LY-1)*lf-st*.45;
  K.push({transform:`translateX(${(cx-r.w/2).toFixed(2)}px)`});B.push({transform:`scale(${sx.toFixed(4)},${sy.toFixed(4)})`});
  const gl=Math.max(0,Math.min(1,lf*1.6));G.push({opacity:gl});F.push({opacity:1-gl});}
 const dur=N*dt;k.style.width=r.w+'px';k.style.height=r.h+'px';k.style.top=r.y+'px';
 c._busy=true;c.classList.add('lift');segMag(c,o.lifted?to:segBtns(c).find(b=>b.classList.contains('on')));
 const A=[k.animate(K,{duration:dur}),k.b.animate(B,{duration:dur}),k.g.animate(G,{duration:dur}),k.f.animate(F,{duration:dur})];
 segPut(c,{...r,sx:1,sy:1,lift:0});
 clearTimeout(c._t1);clearTimeout(c._t2);c._t1=setTimeout(()=>segMag(c,to),Math.min(dur*.35,160));
 c._t2=setTimeout(()=>{c.classList.remove('lift');segMag(c,null);},(land>=0?land:dur*.6)+90);
 A[0].onfinish=()=>{c._busy=false;if(c.isConnected)segRest(c);};}
// 눌러서 들어 올리기 / 내려놓기
function segLift(c,up){const k=segKnob(c),s=k.st;if(!s)return;segStop(k);if(RM())return;const e=springEase(up?520:380,up?30:18);
 const to=up?{sx:LX,sy:LY,lift:1}:{sx:1,sy:1,lift:0};
 k.b.animate([{transform:`scale(${s.sx},${s.sy})`},{transform:`scale(${to.sx},${to.sy})`}],{...e,fill:'forwards'});
 k.g.animate([{opacity:s.lift},{opacity:to.lift}],{duration:up?120:220,fill:'forwards'});k.f.animate([{opacity:1-s.lift},{opacity:1-to.lift}],{duration:up?120:220,fill:'forwards'});
 k.st={...s,...to};c.classList.toggle('lift',up);}
let SEGD=null,SEGEAT=false;
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest(SEGSEL);if(!c||e.button>0)return;const b=e.target.closest('button[data-a]');if(!b||b.parentElement!==c)return;
 const k=segKnob(c);if(!k.st)segRest(c);const on=c.querySelector(':scope>button.on');
 SEGD={c,b,x0:e.clientX,id:e.pointerId,drag:false,onSel:b===on,kx:k.st?k.st.x:0,lx:e.clientX,lt:performance.now(),v:0};
 if(b===on){c._busy=true;segLift(c,true);segMag(c,b);}},true);
document.addEventListener('pointermove',e=>{const d=SEGD;if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x0;
 if(!d.drag){if(Math.abs(dx)<6)return;d.drag=true;try{d.c.setPointerCapture(e.pointerId);}catch(er){}if(!d.onSel){d.c._busy=true;const k=segKnob(d.c);segLift(d.c,true);d.kx=k.st.x;}}
 const c=d.c,k=segKnob(c),bs=segBtns(c),lo=bs[0].offsetLeft,hi=bs[bs.length-1].offsetLeft+bs[bs.length-1].offsetWidth-k.st.w;
 let x=d.kx+dx;if(x<lo)x=lo-Math.pow(lo-x,.7);if(x>hi)x=hi+Math.pow(x-hi,.7); // 끝에서는 고무줄처럼
 const now=performance.now(),v=(e.clientX-d.lx)/Math.max(1,now-d.lt);d.v=d.v*.6+v*.4;d.lx=e.clientX;d.lt=now;const st=Math.min(.25,Math.abs(d.v)*.35);
 segStop(k);segPut(c,{...k.st,x,sx:LX+st,sy:LY-st*.5,lift:1});
 const mid=x+k.st.w/2;let best=bs[0];bs.forEach(b=>{if(Math.abs(b.offsetLeft+b.offsetWidth/2-mid)<Math.abs(best.offsetLeft+best.offsetWidth/2-mid))best=b;});segMag(c,best);},true);
function segEnd(e,cancel){const d=SEGD;if(!d||e.pointerId!==d.id)return;SEGD=null;const c=d.c,bs=segBtns(c),on=c.querySelector(':scope>button.on');let tgt=null;
 if(d.drag){const k=segKnob(c),mid=k.st.x+k.st.w/2;tgt=bs.reduce((a,b)=>Math.abs(b.offsetLeft+b.offsetWidth/2-mid)<Math.abs(a.offsetLeft+a.offsetWidth/2-mid)?b:a);if(cancel)tgt=on||tgt;segTravel(c,tgt,{lifted:true});}
 else if(!cancel){const under=document.elementFromPoint(e.clientX,e.clientY);if(under&&under.closest('button')===d.b){tgt=d.b;if(d.b===on){segLift(c,false);c._busy=false;setTimeout(()=>{if(!c._busy)segRest(c);},420);tgt=null;}else segTravel(c,tgt);}else if(d.onSel){segLift(c,false);c._busy=false;}}
 else if(d.onSel){segLift(c,false);c._busy=false;}
 SEGEAT=true;clearTimeout(segEnd._t);segEnd._t=setTimeout(()=>SEGEAT=false,500);
 if(tgt&&tgt!==on){const go=()=>tgt.click();requestAnimationFrame(()=>requestAnimationFrame(go));}}
document.addEventListener('pointerup',e=>segEnd(e,false),true);document.addEventListener('pointercancel',e=>segEnd(e,true),true);
// 손가락으로 처리한 누름은 브라우저 기본 click을 먹고, 캡슐이 먼저 움직인 뒤에 화면을 바꿈
document.addEventListener('click',e=>{if(!SEGEAT||!e.isTrusted)return;const c=e.target.closest&&e.target.closest(SEGSEL);SEGEAT=false;if(c){e.stopPropagation();e.preventDefault();}},true);
addEventListener('resize',()=>segSync());
// 화면을 다시 그려도 움직이는 중인 바는 그대로 두기 (모션이 끊기지 않게)
function segHold(){return[...SC.querySelectorAll('.mode,.seg,.gpill.lt')].filter(c=>c._busy);}
const segCls=x=>x.className.replace(/\b(lift|skm)\b/g,'').trim();
function segKeep(old){old.forEach(c=>{const key=segKey(c),n=[...SC.querySelectorAll('.mode,.seg,.gpill.lt')].find(x=>segKey(x)===key&&segCls(x)===segCls(c)&&segBtns(x).length===segBtns(c).length);
 if(!n)return;const nb=segBtns(n),ob=segBtns(c);ob.forEach((b,i)=>{const m=b.classList.contains('mag');b.className=nb[i].className;if(m)b.classList.add('mag');for(const a of nb[i].attributes)if(a.name.startsWith('data-')||a.name.startsWith('aria-'))b.setAttribute(a.name,a.value);});n.replaceWith(c);});}

// --- 유리 버튼 누름: 손가락 아래서 빛나며 살짝 커졌다가, 놓으면 탄력 있게 제자리로 ---
const GPSEL='#ph.ui2 .gls,#ph.ui2 .hd2 .ib,#ph.ui2 .hd2 .hmemo,#ph.ui2 .hd .ib,#ph.ui2 .shd .ib,#ph.ui2 .bk2add,#ph.ui2 .bks,#ph.ui2 .pl,#ph.ui2 .sbtn,#ph.ui2 .madd,#ph.ui2 .done,#ph.ui2 .cta,#ph.ui2 .bkp,#ph.ui2 .fab,#ph.ui2 .edfab,#ph.ui2 .nextch,#ph.ui2 .pvch,#ph.ui2 .meface,#ph.ui2 .sfadd';
let GP=null;const GE_IN=springEase(600,32),GE_OUT=springEase(320,13);
document.addEventListener('pointerdown',e=>{if(e.button>0||RM())return;const el=e.target.closest&&e.target.closest(GPSEL);if(!el||el.disabled||el.closest(SEGSEL))return;
 const r=el.getBoundingClientRect(),s=1+Math.max(.03,Math.min(.12,7/Math.max(r.width,r.height)));
 if(getComputedStyle(el).position==='static')el.style.position='relative';let g=el.querySelector(':scope>.gglow');if(!g){g=document.createElement('i');g.className='gglow';el.appendChild(g);}
 el.style.setProperty('--gx',(e.clientX-r.left)+'px');el.style.setProperty('--gy',(e.clientY-r.top)+'px');el.classList.add('gpr');
 anims(el).forEach(a=>{if(a.id==='gp')a.cancel();});const a=el.animate([{scale:'1'},{scale:String(s)}],{...GE_IN,fill:'forwards',id:'gp'});GP={el,s,x0:e.clientX,y0:e.clientY,id:e.pointerId};},true);
document.addEventListener('pointermove',e=>{if(!GP||e.pointerId!==GP.id)return;const r=GP.el.getBoundingClientRect();GP.el.style.setProperty('--gx',(e.clientX-r.left)+'px');GP.el.style.setProperty('--gy',(e.clientY-r.top)+'px');},true);
function gpUp(e){if(!GP||(e&&e.pointerId!==GP.id))return;const{el,s}=GP;GP=null;el.classList.remove('gpr');anims(el).forEach(a=>{if(a.id==='gp')a.cancel();});
 if(!el.isConnected)return;const a=el.animate([{scale:String(s)},{scale:'1'}],{...GE_OUT,id:'gp'});}
document.addEventListener('pointerup',gpUp,true);document.addEventListener('pointercancel',gpUp,true);
PH.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||!PH.contains(t))return;const f=A[t.dataset.a];if(f)f(t,e);});
PH.addEventListener('change',e=>{if(e.target.id==='scadd'){book(S.route.b).scol.push(e.target.value);saveSoon();render();renderOv();}});
PH.addEventListener('keydown',e=>{if(e.target.id==='q'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();e.target.blur();A.search();}if(e.target.id==='iq'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();e.target.blur();A.isearch();}if(e.target.id==='gq'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();e.target.blur();A.gsearch();}if(e.target.id==='qin'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();A.qchk();}if(e.target.id==='kpq'&&(e.key==='Enter'||e.keyCode===13)){if(!e.isComposing)e.preventDefault();kpGoQ();}});
// 키보드 떠 있을 때 버튼 눌러도 키보드가 안 내려가게
PH.addEventListener('mousedown',e=>{if(e.target.closest('.edsrch,.kpan button'))e.preventDefault();});
PH.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){F.q=t.value;const sb=$('.sbtn');if(sb)sb.classList.toggle('on',!!t.value);}
 if(t.dataset.f){F[t.dataset.f]=t.value;if(t.dataset.f==='title'&&$('#cvt'))$('#cvt').textContent=t.value||'제목을 입력하세요';}
 if(t.dataset.g){const b=book(S.route.b),ko=S.route.lang==='ko';(ko?b.my:b)[t.dataset.g]=t.value;$('#dprev').innerHTML=ko?myCover(b):coverHTML(b);}
 if(t.classList.contains('umemo'))book(t.dataset.b).notes[t.dataset.sid]=t.value;});
OV.addEventListener('pointerdown',e=>{if(e.target.closest('.bub'))S.bubPress=true;
 if(e.target.closest('.star')){S.lpT=setTimeout(()=>{S.lp=true;saveCard(S.sheet,true);renderOv();toast('선택한 그대로 새 카드로 저장했어요');},550);}});
OV.addEventListener('pointerup',()=>clearTimeout(S.lpT));
const readImg=(f,cb)=>{const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(f);};
function loadScript(src){return new Promise((res,rej)=>{if(document.querySelector(`script[src="${src}"]`))return res();const sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=rej;document.head.appendChild(sc);});}
function shrinkImg(u,max,gray){return new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');if(gray)x.filter='grayscale(1) contrast(1.25)';x.drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.85));};im.onerror=()=>res(u);im.src=u;});}
const cleanLines=t=>String(t||'').replace(/```[a-z]*|```/g,'').split('\n').map(x=>x.trim()).filter(Boolean);

// ===== 고전 원서 본문 → 챕터 나누기 =====
function splitBook(text,maxWords=30000,from=0){const paras=text.replace(/\r/g,'').split(/\n\s*\n+/).map(p=>p.replace(/\s*\n\s*/g,' ').replace(/_([^_]+)_/g,'$1').replace(/\s+/g,' ').trim()).filter(Boolean);
 const strong=p=>p.length<90&&/^(chapter|stave|letter|book|part)\s+([ivxlc]+|\d+|[a-z]+)\b/i.test(p);
 const ns=paras.filter(strong).length,useStrong=ns>=2;
 let chs=[],cur=null,words=0,cut=false,started=!useStrong||from>0,lastHead=false,next=0;
 const start=sub=>{cur={sub,paras:[]};chs.push(cur);};
 if(from>0&&!(useStrong&&strong(paras[from]||''))){start('');cur.cont=true;}
 for(let pi=from;pi<paras.length;pi++){const p=paras[pi];if(words>maxWords){cut=true;next=pi;break;}
  if(useStrong&&strong(p)){started=true;start(p);lastHead=true;continue;}
  if(!started)continue;
  // 제목 바로 다음의 짧은 줄 = 소제목
  if(lastHead&&cur&&!cur.paras.length&&p.length<60&&!/[.!?”"]$/.test(p)){cur.sub+=' '+p;lastHead=false;continue;}
  lastHead=false;
  if(!cur||(!useStrong&&cur.paras.length>=30))start('');
  if(p.split(' ').length<3&&!/[.!?”"]$/.test(p))continue;
  cur.paras.push(p);words+=p.split(' ').length;}
 chs=chs.filter(c=>c.paras.length);
 chs.forEach(c=>{c.sub=c.sub.replace(/^(chapter|stave|letter|book|part)\s+([ivxlc]+|\d+|[a-z]+)\b[.:]?\s*/i,'').replace(/[.]$/,'').slice(0,40);});return{chs,cut,next};}
async function bookSearch(q){let items=[],err='';
  const gb=j=>(j.items||[]).map(it=>{const v=it.volumeInfo||{};return{title:(v.title||'')+(v.subtitle?': '+v.subtitle:''),author:(v.authors||[]).join(', '),pub:v.publisher||(v.publishedDate||'').slice(0,4),img:((v.imageLinks||{}).thumbnail||'').replace('http://','https://')};});
  const ol=j=>(j.docs||[]).map(d=>({title:(d.title||'')+(d.subtitle?': '+d.subtitle:''),author:(d.author_name||[]).slice(0,2).join(', '),pub:(d.publisher||[])[0]||(d.first_publish_year?String(d.first_publish_year):''),img:d.cover_i?`https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`:''}));
  const tries=[async()=>{const r=await fetch('/api/books?q='+encodeURIComponent(q));const j=await r.json();if(!j.items||!j.items.length)err=j.err||err;return j.items||[];},
   async()=>{const r=await fetch('https://www.googleapis.com/books/v1/volumes?maxResults=15&printType=books&q='+encodeURIComponent(q));if(!r.ok){err+=' / g'+r.status;return[];}return gb(await r.json());},
   async()=>{const r=await fetch('https://openlibrary.org/search.json?limit=15&fields=title,subtitle,author_name,publisher,first_publish_year,cover_i&q='+encodeURIComponent(q));if(!r.ok){err+=' / ol'+r.status;return[];}return ol(await r.json());}];
  // 셋을 동시에 보내고 결과가 먼저 오는 쪽을 바로 씀 · 같은 검색은 이 기기에 기억
  const ck='bs:'+q.toLowerCase();try{const c=JSON.parse(sessionStorage.getItem(ck)||'null');if(c&&c.length)return{items:c,err:''};}catch(e){}
  try{items=await tries[0]();}catch(e){items=[];}if(!items.length){try{items=await Promise.any(tries.slice(1).map(t=>t().then(x=>{if(!x.length)throw 0;return x;})));}catch(e){items=[];}}
  if(items.length)try{sessionStorage.setItem(ck,JSON.stringify(items));}catch(e){}
  return{items,err};}
async function runOCR(u){let lines=[];
 // 1) Gemini로 사진 읽기 (서버에 AI 키가 있을 때)
 try{await APIP;if(API.ai){CAP.loading='사진에서 글자 읽는 중';if(S.route.n==='cap')render();const g=await shrinkImg(u,1600,false);const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({task:'ocr',image:g})});const j=await r.json().catch(()=>({}));if(r.ok&&j.result)lines=cleanLines(j.result).filter(x=>/[A-Za-z]{2}/.test(x));}}catch(e){}
 // 2) 안 되면 폰 안에서 Tesseract로
 // 무료: 폰 안에서 Tesseract로 읽음 (AI 안 씀)
 if(!lines.length){try{CAP.loading='사진에서 글자 읽는 중 (처음엔 10초쯤 걸려요)';if(S.route.n==='cap')render();await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');const g=await shrinkImg(u,2000,true);const{data}=await Tesseract.recognize(g,'eng');lines=cleanLines(data.text).filter(x=>/[A-Za-z]{2}/.test(x));}catch(e){lines=['(OCR을 불러오지 못했어요 · 인터넷을 확인해 주세요)'];}}
 CAP.loading=null;CAP.lines=lines.length?lines:['(글자를 읽지 못했어요 · 직접 입력해 주세요)']; if(S.route.n==='cap'){saveCap();const sc=$('.body')?.scrollTop;render();if($('.body'))$('.body').scrollTop=sc;}}
$('#fimg').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;readImg(f,u=>{CAP.img=u;CAP.lines=[];CAP.loading='사진에서 글자 읽는 중';go({n:'cap',b:CAP.b});runOCR(u);});e.target.value='';});
$('#fcov').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;readImg(f,async u0=>{const u1=await shrinkImg(u0,1600,false);const ct=S.covTarget;openCrop(u1,u=>{if(ct){const b=book(ct.b);if(ct.ko){b.my.img=u;b.my.custom=true;}else b.cover.img=u;S.covTarget=null;render();S.ov='info';renderOv();}else{F.img=u;S.ov=null;render();renderOv();}},()=>{if(ct){S.covTarget=null;S.ov='info';renderOv();}else{S.ov=null;renderOv();}},u=>{if(ct){const b=book(ct.b);if(ct.ko){b.my.img=u;b.my.custom=true;}else b.cover.img=u;}else F.img=u;render();});});e.target.value='';});
['click','input','change','keyup'].forEach(ev=>PH.addEventListener(ev,saveSoon));document.addEventListener('touchstart',()=>{},{passive:true});addEventListener('pagehide',saveNow);

// ===== 폰: 키보드가 올라오면 앱 전체를 보이는 영역에 맞춰 줄이기 (밀려 올라가지 않게) =====
// 나(캐릭터) 버튼: 꾹 누르면 백업
let ME_LP=0,meT=0;PH.addEventListener('pointerdown',e=>{const m=e.target.closest('[data-a=me]');if(!m)return;clearTimeout(meT);meT=setTimeout(()=>{ME_LP=Date.now();if(navigator.vibrate)navigator.vibrate(15);S.ov='bk';renderOv();},550);});
['pointerup','pointercancel','pointerleave'].forEach(ev=>PH.addEventListener(ev,()=>clearTimeout(meT)));
PH.addEventListener('contextmenu',e=>{if(e.target.closest('[data-a=me]'))e.preventDefault();});
// 폰: 키보드의 체크(완료)로 키보드를 내리면 그 화면의 [완료]와 똑같이 바로 끝내기 (옮기는 중·메모)
let LPD=0;PH.addEventListener('pointerdown',()=>{LPD=Date.now();},true);
PH.addEventListener('focusout',e=>{if(!COARSE)return;const t=e.target,rt=e.relatedTarget;if(rt&&PH.contains(rt)&&(/^(INPUT|TEXTAREA)$/.test(rt.tagName)||rt.isContentEditable))return;if(Date.now()-LPD<600)return;
 if(t.id==='edx'&&S.route.n==='omWork'&&S.ed&&S.ov!=='kpanel')A.edDone();
 else if(t.classList&&t.classList.contains('mt')&&t.closest('#ml')&&S.medit&&A.mDone)A.mDone();});
// 입력칸을 누르면: 키보드가 올라온 뒤에도 그 칸이 키보드 위 화면에 보이게
function revealField(){let el=document.activeElement;if(!el||!PH.contains(el)||!(/^(INPUT|TEXTAREA)$/.test(el.tagName)||el.isContentEditable)||el.id==='kpq'||el.type==='file')return;
 if(el.id==='edx'){const en=$('#en');if(en){const s=en.querySelector('.s.act');if(s){const t=s.offsetTop,bt=t+s.offsetHeight;if(t<en.scrollTop+6||bt>en.scrollTop+en.clientHeight-6)en.scrollTop=Math.max(0,t-8);}}el=el.closest('.ks')||el;}
 // 떠 있는 버튼(완료·사전 등)에 가리지 않게 아래쪽 여유
 const fl=[...PH.querySelectorAll('.edfab,.edsrch,.mfab')].filter(x=>x.offsetParent);let p=el.parentElement;while(p&&p!==PH){const o=getComputedStyle(p).overflowY;if((o==='auto'||o==='scroll')&&p.scrollHeight>p.clientHeight)break;p=p.parentElement;}if(!p||p===PH)return;
 const r=el.getBoundingClientRect(),c=p.getBoundingClientRect(),top=c.top+16,bot=c.bottom-(fl.length?76:24);
 if(r.bottom>bot)p.scrollTop+=r.bottom-bot+Math.min(80,(bot-top)/4);else if(r.top<top)p.scrollTop-=top-r.top;}
PH.addEventListener('focusin',e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||e.target.isContentEditable){[80,320,600].forEach(t=>setTimeout(revealField,t));}});
if(window.visualViewport){const vv=visualViewport;const fit=()=>{if(innerWidth>430){PH.style.height='';PH.style.transform='';return;}
 const kb=vv.height<innerHeight*0.8;let H=vv.height;if(!kb){const sa=navigator.standalone||matchMedia('(display-mode: standalone)').matches;if(sa)H=Math.max(vv.height,innerHeight,innerHeight>=innerWidth?screen.height:screen.width);}PH.style.height=H+'px';document.documentElement.style.setProperty('--apph',H+'px');PH.classList.toggle('kbup',kb);PH.style.transform=vv.offsetTop?`translateY(${vv.offsetTop}px)`:'';if(document.scrollingElement)document.scrollingElement.scrollTop=0;revealField();};
 vv.addEventListener('resize',fit);PH.addEventListener('focusout',()=>{setTimeout(fit,120);setTimeout(fit,450);});PH.addEventListener('focusin',()=>setTimeout(fit,450));vv.addEventListener('scroll',fit);addEventListener('orientationchange',()=>setTimeout(fit,300));fit();}
if(location.search.includes('dbg'))window.DBG={S,go,book,dictFetch,CACHE,A,openPop,renderOv,render,setCap:o=>{CAP=o;},build,addParas,mkBook,splitBook,saveNow};
loadState().then(async()=>{S.seeds=S.seeds||[];if(!S.seeds.includes('lib1')&&!location.search.includes('sample')){seedLibAll();S.seeds.push('lib1','lib2','magi');saveSoon();}if(!S.seeds.includes('lib2')&&typeof LIB!=='undefined'){const g=S.books.find(b=>b.title==='The Great Gatsby');const at=g?g.added:U++;if(g){S.books=S.books.filter(b=>b!==g);S.cards=S.cards.filter(c=>c.bookId!==g.id);}if(!S.books.some(b=>b.title==='Jane Eyre')){const o=LIB.find(o=>o.title==='Jane Eyre');if(o){const nb=seedLib(o);nb.added=at;}}S.seeds.push('lib2');saveSoon();}if(!S.seeds.includes('p2')){S.books.forEach(b=>{if((b.cover.color||'').toUpperCase()==='#EE5A24')b.cover.color='#9A6E86';if(b.my&&(b.my.color||'').toUpperCase()==='#EE5A24')b.my.color='#9A6E86';if(b.scol&&(b.scol.join()===P1PCOL.join()||b.scol.join()===OLDPCOL.join()))b.scol=[...PCOL];});S.seeds.push('p2');saveSoon();}if(!S.seeds.includes('p1')){S.books.forEach(b=>{const k=(b.cover.color||'').toLowerCase();if(P1MAP[k])b.cover.color=P1MAP[k];const m=(b.my&&b.my.color||'').toLowerCase();if(P1MAP[m])b.my.color=P1MAP[m];if(b.scol&&b.scol.join()===OLDPCOL.join())b.scol=[...PCOL];});S.seeds.push('p1');saveSoon();}if(!S.seeds.includes('bgw')){S.books.forEach(b=>{if(b.my&&b.my.bg==='#fbf7ef')b.my.bg='#ffffff';});S.seeds.push('bgw');saveSoon();}render();let ch=false;for(const b of S.books)for(const c of [b.cover,b.my]){if(c&&c.img&&c.img.startsWith('data:')&&c.img.length>250000){c.img=await shrinkImg(c.img,640,false);ch=true;}}if(ch){saveSoon();render();}});
}
