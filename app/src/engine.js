// Komorebi's pure learning engine. No browser APIs or external services.
const Engine = (() => {
  const KINDS = ['word','sentence','character','grammar','culture','scenario','pairs','sort','speak'];
  const INTERVALS = [1,3,7,14,30,60];
  const GOALS = [10,20,30];
  const RANKS = [
    {name:'New arrival',xp:0},{name:'Curious visitor',xp:100},{name:'Familiar face',xp:300},
    {name:'Good listener',xp:650},{name:'Trusted collaborator',xp:1100},{name:'Bridge builder',xp:1800}
  ];
  const BADGES = [
    {id:'first_step',name:'First step',hint:'Finish a lesson'},
    {id:'five_lessons',name:'Finding a rhythm',hint:'Finish five lessons'},
    {id:'first_review',name:'Remembered it',hint:'Finish a review'},
    {id:'week',name:'One week together',hint:'Reach a seven-day streak'},
    {id:'halfway',name:'Across the city',hint:'Finish half the course'},
    {id:'all_lessons',name:'A journey together',hint:'Finish all lessons'},
    {id:'scenario',name:'Thoughtful choice',hint:'Finish a field assessment'}
  ];
  const pad = n => String(n).padStart(2,'0');
  function dayKey(d = new Date()) { return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
  function parseDay(k) { const m = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.exec(String(k||'')); return m ? new Date(+m[1],+m[2]-1,+m[3],12) : new Date(NaN); }
  function addDays(k,n) { const d=parseDay(k); d.setDate(d.getDate()+n); return dayKey(d); }
  function daysBetween(a,b) { return Math.round((parseDay(b)-parseDay(a))/86400000); }
  function weekKey(k) { const d=parseDay(k); d.setDate(d.getDate()-((d.getDay()+6)%7)); return dayKey(d); }
  function missedWeekdays(a,b) { let n=0; for(let k=addDays(a,1); k<b; k=addDays(k,1)) { const d=parseDay(k).getDay(); if(d!==0&&d!==6)n++; } return n; }
  function freshState() { return {v:2,app:'komorebi',onboarded:false,name:'',goal:10,theme:'auto',voice:'',slow:false,xp:0,days:{},streak:0,bestStreak:0,lastDay:null,freezes:1,freezeWeek:null,done:{},sittings:{},kanaProgress:{},showRomaji:true,showKana:true,items:{},mistakes:{},daily:{},speedBest:0,reviewSessions:0,revisits:{},assessments:[],assessmentSeen:{},badges:{},answered:0,correct:0,log:[],sessions:[],updatedAt:0}; }
  function repairState(raw) {
    const s=freshState(); if(!raw||typeof raw!=='object'||Array.isArray(raw))return s;
    const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
    const number=(v,max=1e9)=>Number.isFinite(Number(v))?Math.min(max,Math.max(0,Math.floor(Number(v)))):0;
    const validDay=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number(v.slice(0,4))>=1900&&dayKey(parseDay(v))===v;
    const entries=v=>object(v)?Object.entries(v).filter(([id])=>!['__proto__','prototype','constructor'].includes(id)):[];
    s.onboarded=raw.onboarded===true;s.slow=raw.slow===true;
    s.showRomaji=raw.showRomaji!==false;s.showKana=raw.showKana!==false;
    s.name=typeof raw.name==='string'?raw.name.slice(0,40):'';
    s.voice=typeof raw.voice==='string'?raw.voice.slice(0,300):'';
    s.goal=GOALS.includes(raw.goal)?raw.goal:10;
    s.theme=['auto','light','dark'].includes(raw.theme)?raw.theme:'auto';
    for(const key of ['xp','streak','bestStreak','reviewSessions','answered','correct'])s[key]=number(raw[key]);
    s.bestStreak=Math.max(s.streak,s.bestStreak);s.correct=Math.min(s.answered,s.correct);
    s.freezes=Object.hasOwn(raw,'freezes')?number(raw.freezes,2):1;
    s.speedBest=number(raw.speedBest,10);s.updatedAt=number(raw.updatedAt,Number.MAX_SAFE_INTEGER);
    s.lastDay=validDay(raw.lastDay)?raw.lastDay:null;s.freezeWeek=validDay(raw.freezeWeek)?raw.freezeWeek:null;
    for(const [day,xp]of entries(raw.days))if(validDay(day)&&Number.isFinite(Number(xp))&&Number(xp)>=0)s.days[day]=number(xp);
    for(const [id,value]of entries(raw.done))if(object(value)&&validDay(value.at))s.done[id]={at:value.at,perfect:value.perfect===true};
    for(const key of ['sittings','revisits'])for(const [id,n]of entries(raw[key]))if(Number.isInteger(n)&&n>=0&&n<=20)s[key][id]=n;
    for(const [id,n]of entries(raw.mistakes))if(Number.isFinite(Number(n))&&Number(n)>0)s.mistakes[id]=number(n);
    for(const key of ['items','kanaProgress'])for(const [id,card]of entries(raw[key])){
      if(object(card)&&Number.isInteger(card.box)&&card.box>=1&&card.box<=6&&validDay(card.due))s[key][id]={box:card.box,due:card.due,right:number(card.right),wrong:number(card.wrong),...(card.run?{run:number(card.run,99)}:{}),...(validDay(card.okDay)?{okDay:card.okDay}:{})};
    }
    for(const [day,result]of entries(raw.daily))if(validDay(day)&&object(result)&&Number.isInteger(result.total)&&result.total>0&&Number.isFinite(Number(result.score)))s.daily[day]={score:number(result.score,result.total),total:result.total};
    for(const [id,day]of entries(raw.badges))if(validDay(day))s.badges[id]=day;
    for(const [id,day]of entries(raw.assessmentSeen))if(/^u(?:[1-9]|1[0-3])$/.test(id)&&validDay(day))s.assessmentSeen[id]=day;
    if(Array.isArray(raw.assessments))s.assessments=raw.assessments.filter(a=>object(a)&&/^u(?:[1-9]|1[0-3])$/.test(a.unitId)&&validDay(a.at)&&Number.isInteger(a.total)&&a.total>0&&Number.isFinite(Number(a.score))).slice(-100).map(a=>({unitId:a.unitId,at:a.at,score:number(a.score,a.total),total:a.total}));
    if(Array.isArray(raw.log))s.log=raw.log.filter(e=>object(e)&&typeof e.at==='string'&&typeof e.id==='string'&&typeof e.ok==='boolean').slice(-LOG_MAX).map(e=>({at:e.at.slice(0,30),id:e.id.slice(0,40),lesson:typeof e.lesson==='string'?e.lesson.slice(0,40):null,type:typeof e.type==='string'?e.type.slice(0,20):'',mode:typeof e.mode==='string'?e.mode.slice(0,20):'',ok:e.ok,picked:typeof e.picked==='string'?e.picked.slice(0,300):'',answer:typeof e.answer==='string'?e.answer.slice(0,300):'',ms:number(e.ms,36e5)}));
    if(Array.isArray(raw.sessions))s.sessions=raw.sessions.filter(x=>object(x)&&typeof x.start==='string'&&typeof x.end==='string').slice(-SESSION_MAX).map(x=>({start:x.start.slice(0,30),end:x.end.slice(0,30),mode:typeof x.mode==='string'?x.mode.slice(0,20):'',lesson:typeof x.lesson==='string'?x.lesson.slice(0,40):null,answered:number(x.answered,1000),right:number(x.right,1000),finished:x.finished===true,...(Number.isFinite(x.active)?{active:number(x.active,36e5)}:activeTime(s.log,x))}));
    return s;
  }
  function touchStreak(s,today) {
    const out={advanced:false,usedFreeze:0,reset:false}; const wk=weekKey(today);
    if(s.freezeWeek!==wk){s.freezeWeek=wk;s.freezes=Math.max(1,s.freezes||0);}
    if(s.lastDay===today)return out;
    // a saved day ahead of this device's today (travel west, clock moved back) keeps the streak; more than a day ahead was a wrong clock
    if(s.lastDay&&s.lastDay>today){if(s.lastDay>addDays(today,1))s.lastDay=today;return out;}
    if(!s.lastDay)s.streak=1;
    else {const gap=missedWeekdays(s.lastDay,today); if(gap>(s.freezes||0)){s.streak=1;out.reset=true;}else{s.streak++;s.freezes-=gap;out.usedFreeze=gap;}}
    out.advanced=true;s.lastDay=today;s.bestStreak=Math.max(s.bestStreak,s.streak);
    if(s.streak%7===0)s.freezes=Math.min(2,s.freezes+1);
    return out;
  }
  function liveStreak(s,today) {if(!s.lastDay)return 0;if(s.lastDay>today)return s.streak;const effectiveFreezes=s.freezeWeek!==weekKey(today)?Math.max(1,s.freezes||0):s.freezes;return s.lastDay===today||missedWeekdays(s.lastDay,today)<=effectiveFreezes?s.streak:0;}

  function addXp(s,today,n){n=Math.max(0,Math.round(n)); s.xp+=n;s.days[today]=(Number(s.days[today])||0)+n;}
  function rankOf(s){let rank=RANKS[0];for(const r of RANKS)if(s.xp>=r.xp)rank=r;return {rank,next:RANKS[RANKS.indexOf(rank)+1]||null};}
  function indexCourse(units){
    const course=(units||[]).filter(u=>u&&u.id&&u.id!=='u0_example').slice().sort((a,b)=>Number(a.id.slice(1))-Number(b.id.slice(1)));
    const lessons=[],items=new Map(),assessmentItems=new Map(),lessonById=new Map(),unitById=new Map(),location=new Map();
    for(const unit of course){unitById.set(unit.id,unit);for(const it of unit.assessment||[]){assessmentItems.set(it.id,it);items.set(it.id,it);location.set(it.id,{unit,lesson:null});}for(const lesson of unit.lessons||[]){lessons.push(lesson);lessonById.set(lesson.id,lesson);for(const it of lesson.items||[]){items.set(it.id,it);location.set(it.id,{unit,lesson});}}}
    return {units:course,lessons,items,assessmentItems,lessonById,unitById,location};
  }
  function norm(s){return String(s??'').normalize('NFC').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');}
  // Keep vowel length meaningful; accept macrons and common keyboard spellings.
  function romajiKey(s){return String(s||'').normalize('NFKC').toLowerCase().replace(/ō/g,'ou').replace(/ū/g,'uu').replace(/ā/g,'aa').replace(/ī/g,'ii').replace(/ē/g,'ee').replace(/[^a-z]/g,'');}
  function acceptsRomaji(expected,typed){if(romajiKey(expected)===romajiKey(typed))return true;const pattern=String(expected||'').normalize('NFKC').toLowerCase().replace(/[^a-zāīūēō]/g,'').replace(/ō/g,'(?:ou|oo)').replace(/ū/g,'uu').replace(/ā/g,'aa').replace(/ī/g,'ii').replace(/ē/g,'(?:ee|ei)');return !!pattern&&new RegExp('^'+pattern+'$').test(romajiKey(typed));}
  function rng(seed=1){let n=(Number(seed)||1)>>>0;return ()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);}
  function shuffle(xs,r=Math.random){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function uniqueOptions(answer,distractors){const out=[answer],seen=new Set([norm(answer)]);for(const d of distractors||[]){const k=norm(d);if(k&&!seen.has(k)){out.push(d);seen.add(k);}}return out;}
  function question(it,r=Math.random,mode='lesson'){
    const base={itemId:it.id,kind:it.kind,label:mode==='review'?'Recall':mode==='guess'?'First guess':mode==='transfer'?'Try it in a new scene':'Practice',say:it.say||'',src:it.src||'',status:it.status||'general',note:it.note||'',hook:it.hook||''};
    if(it.kind==='word'||it.kind==='character'){
      const options=uniqueOptions(it.meaning,it.distractors);return {...base,type:'choice',prompt:'What does this mean?',ja:it.ja,kana:it.kana,romaji:it.romaji,meaning:it.meaning,options:shuffle(options,r),answer:it.meaning,explain:it.say};
    }
    if(it.kind==='sentence'){const good=[];for(const tile of it.tiles||[]){if(/^[\p{P}\p{Z}]+$/u.test(tile.ja)&&good.length)good[good.length-1]={...good[good.length-1],ja:good[good.length-1].ja+tile.ja};else good.push({...tile});}return {...base,type:'tiles',prompt:it.meaning,ja:it.ja,kana:it.kana,romaji:it.romaji,meaning:it.meaning,tiles:shuffle([...good,...(it.distractors||[])].map((tile,i)=>({...tile,key:i})),r),answer:good.map(t=>t.ja),explain:it.say,transfer:!!it.transfer};}
    if(it.kind==='grammar'||it.kind==='culture'){const q=it.quiz||{};return {...base,type:'choice',prompt:q.q||it.title,title:it.title,options:shuffle(q.options||[],r),answer:q.answer,explain:q.why||it.say};}
    if(it.kind==='scenario'){const options=shuffle((it.options||[]).map((o,i)=>({...o,original:i})),r);return {...base,type:'scenario',prompt:it.q,title:it.title,scene:it.scene,options,answer:options.findIndex(o=>o.original===it.answer),explain:it.say,phrase:it.phrase,transfer:true};}
    // Speak: hear Risa's line, answer out loud from an English cue (or shadow the line), then reveal the model and grade yourself.
    if(it.kind==='speak')return {...base,label:mode==='review'?'Say it again':it.mode==='shadow'?'Shadow it':'Say it out loud',type:'speak',mode:it.mode==='shadow'?'shadow':'answer',title:it.title,prompt:it.cue||'',risa:it.prompt,model:it.answer||it.prompt,options:['got','missed'],answer:'got',explain:it.say};
    if(it.kind==='pairs')return {...base,type:'match',prompt:it.title,title:it.title,pairs:shuffle((it.pairs||[]).map((p,i)=>({...p,key:i})),r),explain:it.say};
    if(it.kind==='sort')return {...base,type:'sort',prompt:it.q||it.title,title:it.title,buckets:it.buckets,entries:shuffle((it.entries||[]).map((e,i)=>({...e,key:i})),r),explain:it.say};
    return null;
  }
  function teachable(it){return !it.transfer&&it.kind!=='scenario';}
  function quizzable(it){return it&&it.status!=='unsure'&&KINDS.includes(it.kind);}
  function lessonSittings(ix,lessonId){const lesson=ix.lessonById.get(lessonId);if(!lesson)return[];const items=lesson.items||[],n=Math.ceil(items.length/5),chunks=[];let at=0;for(let i=0;i<n;i++){const size=Math.ceil((items.length-at)/(n-i));chunks.push(items.slice(at,at+size).map(x=>x.id));at+=size;}return chunks;}
  // ---- From recognising to saying --------------------------------------------------------------
  // Recognising a word is much easier than saying it, so practice moves toward saying: words are asked from
  // English once they are known, and a line to say is first heard and built. Why: CONTENT_SCHEMA.md, "How people
  // learn from these lessons".
  const PARTICLES_END=new Set(['wa','ga','mo','o','ni','de','to','kara','made','e']),PARTICLES_FIXED=new Set(['wa','ga','mo']);
  /** The particle most easily mixed up with this one, offered as the extra tile. */
  const MIXED_UP={wa:'o',ga:'o',mo:'wa',o:'ni',ni:'de',de:'ni',to:'no',no:'to',kara:'ni'};
  function romajiWords(text){return String(text||'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}\-' ]/gu,' ').split(/\s+/).filter(Boolean);}
  /** Split into phrases that end in a particle ("uchi de", "kazoku to") and what is left at the end (the verb). */
  function phrases(words){const parts=[];let cur=[];words.forEach((w,i)=>{cur.push(w);if(cur.length>1&&PARTICLES_END.has(w)&&!PARTICLES_END.has(words[i+1])){parts.push(cur.join(' '));cur=[];}});return {parts,end:cur.join(' ')};}
  /** The same sentence, allowing the free order Japanese has: phrases may swap places as long as each keeps its
   *  particle, the verb stays last, and wa, ga and mo phrases stay where they are. Only for single sentences, and
   *  not when "to" means "and" (its two nouns belong together). */
  function sameSentence(answer,picked,meaning=''){
    const a=romajiWords(answer),b=romajiWords(picked);if(a.join(' ')===b.join(' '))return true;
    if(/[.?!]\s*\S/.test(answer)||(a.includes('to')&&/\band\b/i.test(meaning)))return false;
    const x=phrases(a),y=phrases(b);if(!x.end||x.end!==y.end||x.parts.length!==y.parts.length)return false;
    return x.parts.every((p,i)=>!PARTICLES_FIXED.has(p.split(' ').pop())||y.parts[i]===p)&&[...x.parts].sort().join('|')===[...y.parts].sort().join('|');
  }
  /** Is a built sentence right? `keys` are the keys of the chosen tiles, in order. */
  function buildOk(q,keys){
    const at=new Map(q.tiles.map(t=>[t.key,t])),picked=keys.map(k=>at.get(k)).filter(Boolean),plain=x=>x.replace(/[\p{P}\p{Z}\s]/gu,'').toLowerCase();
    return plain(picked.map(t=>t.ja).join(''))===plain(q.answer.join(''))||sameSentence(q.romaji,picked.map(t=>t.romaji||t.ja).join(' '),q.meaning);
  }
  /** Hear the model line and repeat it, before saying it alone. */
  function hearLine(it,r){return {...question(it,r),label:'Hear it and repeat',mode:'shadow',prompt:'',risa:it.answer,model:it.answer,retrieval:true,support:true};}
  /** Build the line to say from its romaji words, with one wrong particle among them. Null for lines too short or too long. */
  function buildLine(it,r){
    let words=romajiWords(it.answer.romaji);if(words.length<3)words=words.flatMap(w=>w.split('-'));if(words.length<3||words.length>9)return null;
    const extra=shuffle(words.filter(w=>MIXED_UP[w]&&!words.includes(MIXED_UP[w])),r).slice(0,1).map(w=>MIXED_UP[w]);
    const {ja,kana,romaji,meaning}=it.answer,{mode,risa,model,options,...q}=question(it,r);
    return {...q,label:'Build it',type:'tiles',prompt:meaning,ja,kana,romaji,meaning,tiles:shuffle([...words,...extra].map((w,key)=>({ja:w,romaji:'',key})),r),answer:words,retrieval:true,support:true};
  }
  const MINOR=new Set(['the','and','for','you','are','that','this','with','not','from','one']);
  function glosses(meaning){return norm(meaning).split(' ').filter(w=>w.length>2&&!MINOR.has(w));}
  /** Ask a word from English: pick the Japanese. The wrong options are words from the same or earlier lessons that
   *  mean something clearly different. Falls back to the usual question when there are not enough. */
  function askFromEnglish(ix,it,r){
    const here=ix.location.get(it.id);if(!here?.lesson)return question(it,r,'review');
    const at=here.unit.lessons.indexOf(here.lesson),own=new Set(glosses(it.meaning)),seen=new Set([norm(it.romaji)]),wrong=[];
    for(const x of [...shuffle(here.lesson.items,r),...shuffle(here.unit.lessons.slice(0,at).flatMap(l=>l.items),r)]){
      if(wrong.length===3)break;
      if(!['word','character'].includes(x.kind)||seen.has(norm(x.romaji))||glosses(x.meaning).some(w=>own.has(w)))continue;
      seen.add(norm(x.romaji));wrong.push(x);
    }
    if(wrong.length<3)return question(it,r,'review');
    const text=x=>`${x.ja} (${x.romaji})`,{ja,kana,romaji,...q}=question(it,r,'review');
    return {...q,label:'Say it in Japanese',prompt:`How do you say “${it.meaning}”?`,options:shuffle([it,...wrong].map(text),r),answer:text(it)};
  }
  /** Ask for a card again, as steps: a word answered right twice is asked from English, and a line missed last time is built first. */
  function recall(ix,s,id,r){
    const it=ix.items.get(id),card=s.items[id]||{};
    if(['word','character'].includes(it.kind)&&card.right>=2)return [askFromEnglish(ix,it,r)];
    if(it.kind==='speak'&&it.mode!=='shadow'&&s.mistakes[id]&&!card.run)return [buildLine(it,r),question(it,r,'review')].filter(Boolean);
    return [question(it,r,'review')].filter(Boolean);
  }
  /** Up to three overdue cards from other lessons: two that ask you to make a sentence, then any other. Missed ones
   *  first, then cards from the same unit. */
  function warmUp(ix,s,lesson,r){
    const own=new Set((lesson.items||[]).map(x=>x.id)),kind=id=>ix.items.get(id).kind;
    const due=dueItems(s,dayKey()).filter(id=>!own.has(id)&&ix.items.has(id)&&!ix.assessmentItems.has(id)&&quizzable(ix.items.get(id))&&!['pairs','sort'].includes(kind(id)));
    const unit=id=>ix.location.get(id).unit,home=ix.location.get(lesson.items[0].id).unit,rank=id=>(s.mistakes[id]?2:0)+(unit(id)===home?1:0);
    const missedFirst=ids=>shuffle(ids,r).sort((a,b)=>rank(b)-rank(a)),makes=id=>['speak','sentence'].includes(kind(id));
    const ids=[...missedFirst(due.filter(makes)).slice(0,2),...missedFirst(due.filter(id=>!makes(id)))].slice(0,3);
    return ids.flatMap(id=>recall(ix,s,id,r)).map(q=>q.support?q:{...q,label:'Warm-up: overdue card'});
  }
  function buildLesson(ix,s,lessonId,seed=1,sitting=0){
    const ids=lessonSittings(ix,lessonId)[sitting]||[], r=rng(seed),steps=[];let typedAdded=false,held=null;
    // Lessons marked warmup open every part with overdue cards (spaced review).
    const lesson=ix.lessonById.get(lessonId);if(lesson&&lesson.warmup)steps.push(...warmUp(ix,s,lesson,r));
    for(let i=0;i<ids.length;i++){
      const it=ix.items.get(ids[i]);if(!it)continue;
      // A line never said right yet: hear it, build it, and say it alone after the next card, so it is recalled and not echoed.
      if(it.kind==='speak'&&it.mode!=='shadow'&&!(s.items[it.id]?.right>0)){
        steps.push(...[hearLine(it,r),buildLine(it,r),held].filter(Boolean));held=question(it,r,'transfer');continue;
      }
      if(i===0&&teachable(it))steps.push({...question(it,r,'guess'),label:s.items[it.id]?'Warm-up':'First guess',guess:true});
      if(teachable(it))steps.push({type:'teach',itemId:it.id,kind:it.kind});
      const q=question(it,r,it.transfer?'transfer':'lesson');if(q)steps.push(q);if(!typedAdded&&['word','character'].includes(it.kind)&&!it.transfer){steps.push({type:'romaji',itemId:it.id,kind:it.kind,label:'Write the sound',prompt:'Type the reading in romaji',ja:it.ja,answer:it.romaji,say:it.say,note:it.note||''});typedAdded=true;}
      if(held){steps.push(held);held=null;}
      // Retrieval of the card before, separated by another card. Words come back from English: the same question again is too easy.
      if(i>=1){const prev=ix.items.get(ids[i-1]);if(prev&&quizzable(prev)&&prev.kind!=='speak')steps.push({...(['word','character'].includes(prev.kind)?askFromEnglish(ix,prev,r):question(prev,r,'review')),retrieval:true});}
    }
    if(held)steps.push(held);
    return steps;
  }
  function learn(s,id,today){if(!s.items[id])s.items[id]={box:1,due:addDays(today,1),right:0,wrong:0};}
  function grade(s,id,correct,today){
    if(!id)return;const pre=s.items[id];const due=!!pre&&pre.due<=today;learn(s,id,today);const card=s.items[id];
    // The mistakes notebook lets a card go after right answers on two different days since its last miss:
    // right again minutes later says little about tomorrow.
    if(correct){card.right++;if(card.okDay!==today){card.run=(Number(card.run)||0)+1;card.okDay=today;}if(card.run>=2&&s.mistakes[id])delete s.mistakes[id];if(due)card.box=Math.min(6,card.box+1);}
    else{card.wrong++;card.run=0;delete card.okDay;card.box=1;s.mistakes[id]=(Number(s.mistakes[id])||0)+1;}
    if(!correct||due||!pre)card.due=addDays(today,INTERVALS[card.box-1]);s.answered++;if(correct)s.correct++;
  }
  function dueItems(s,today){return Object.entries(s.items).filter(([,v])=>v&&v.due<=today).sort((a,b)=>a[1].due.localeCompare(b[1].due)).map(([id])=>id);}
  function learned(ix,s){return Object.keys(s.items).filter(id=>ix.items.has(id)&&!ix.assessmentItems.has(id)&&quizzable(ix.items.get(id)));}
  // The Words screen. 'learned' = answered correctly at least once; 'classes' = the live tutor lessons (u13); 'all' = the whole course.
  // Entries repeated across lessons and exams appear once, at their first place in the list.
  function vocabulary(ix,s,scope='all'){
    const seen=new Set(),words=[],expressions=[];
    for(const it of ix.items.values()){
      if(!['word','character','sentence'].includes(it.kind)||ix.assessmentItems.has(it.id))continue;
      if(scope==='learned'&&!(s.items[it.id]?.right>0))continue;
      if(scope==='classes'&&ix.location.get(it.id).unit.id!=='u13')continue;
      const key=norm(it.ja);if(seen.has(key))continue;seen.add(key);
      (it.kind==='sentence'?expressions:words).push(it);
    }
    return {words,expressions};
  }
  function fallback(ix){const first=ix.lessons[0];return first?(first.items||[]).filter(quizzable).map(x=>x.id):[];}
  function pool(ix,s,today,dueOnly=false){const ids=dueOnly?dueItems(s,today).filter(id=>ix.items.has(id)&&!ix.assessmentItems.has(id)&&quizzable(ix.items.get(id))):learned(ix,s);return ids.length?ids:(dueOnly?[]:fallback(ix));}
  function fromIds(ix,ids,seed,mode,limit){const r=rng(seed);return shuffle(ids,r).slice(0,limit).map(id=>question(ix.items.get(id),r,mode)).filter(Boolean);}
  function recallAll(ix,s,ids,seed,limit){const r=rng(seed);return shuffle(ids,r).slice(0,limit).flatMap(id=>recall(ix,s,id,r));}
  function buildReview(ix,s,today,seed=1,limit=12){return recallAll(ix,s,pool(ix,s,today,true),seed,limit);}
  function buildDaily(ix,s,today){const ids=pool(ix,s,today,true);const chosen=ids.length?ids:pool(ix,s,today,false);const seed=Number(today.replace(/-/g,''));return fromIds(ix,chosen,seed,'review',5);}
  function buildSpeed(ix,s,today,seed=1){return fromIds(ix,pool(ix,s,today,false).filter(id=>['word','character','kana'].includes(ix.items.get(id).kind)),seed,'review',10);}
  function buildListening(ix,s,seed=1){const r=rng(seed);return shuffle(learned(ix,s).filter(id=>['word','character'].includes(ix.items.get(id).kind)),r).slice(0,8).map(id=>({...question(ix.items.get(id),r,'review'),type:'listen',label:'Listen and understand'}));}
  function buildAssessment(ix,s,unitId,seed=1){const u=ix.unitById.get(unitId);if(!u)return[];const source=(u.assessment&&u.assessment.length?u.assessment:u.lessons.flatMap(l=>l.items||[]));const ids=source.filter(it=>it.kind==='scenario'&&quizzable(it)).map(it=>it.id);return fromIds(ix,ids,seed,'transfer',10);}
  const SORT_SETS=[
    {buckets:['Greetings','Requests'],groups:[['Greetings',['こんにちは','おはようございます','こんばんは']],['Requests',['お願いします','もう一度','ゆっくり']]]},
    {buckets:['Food','Drinks'],groups:[['Food',['ご飯','パン','魚','肉']],['Drinks',['水','お茶','コーヒー','紅茶']]]},
    {buckets:['Places','Times'],groups:[['Places',['駅','ホテル','学校','店']],['Times',['今日','明日','朝','夜']]]}
  ];
  function buildSort(ix,s,seed=1){
    const known=learned(ix,s).map(id=>ix.items.get(id)).filter(it=>it.kind==='word');
    const candidates=[];
    for(const set of SORT_SETS){const entries=[];for(const [bucket,ja] of set.groups)for(const hz of ja){const it=known.find(x=>x.ja===hz);if(it)entries.push({text:`${it.ja} (${it.romaji})`,bucket,why:`${it.meaning} belongs with ${bucket.toLowerCase()}.`});}
      if(entries.length>=4&&set.buckets.every(b=>entries.some(e=>e.bucket===b)))candidates.push({set,entries});}
    if(!candidates.length)return null;const r=rng(seed),selected=candidates[Math.floor(r()*candidates.length)];
    return {type:'sort',itemId:null,kind:'sort',label:'Sort what you know',title:'Words in context',prompt:'Sort these learned words by meaning.',buckets:selected.set.buckets,entries:shuffle(selected.entries,r).map((e,i)=>({...e,key:i})),explain:'Use the meaning of each word in this lesson context.'};
  }
  function buildMatch(ix,s,today,seed=1){const r=rng(seed),words=[],ja=new Set(),meanings=new Set();for(const it of shuffle(learned(ix,s).map(id=>ix.items.get(id)).filter(it=>['word','character'].includes(it.kind)),r)){const h=norm(it.ja),m=norm(it.meaning);if(ja.has(h)||meanings.has(m))continue;ja.add(h);meanings.add(m);words.push(it);if(words.length===5)break;}return words.length>=3?{type:'match',itemId:null,kind:'pairs',label:'Match',prompt:'Match the words',pairs:words.map((it,i)=>({key:i,ja:it.ja,kana:it.kana,romaji:it.romaji,meaning:it.meaning})),say:'Match the words you have learned.'}:null;}
  function recommended(ix,s){return ix.lessons.find(l=>!s.done[l.id])||ix.lessons[0]||null;}
  function progress(ix,s){const done=ix.lessons.filter(l=>!!s.done[l.id]).length;return {done,total:ix.lessons.length,percent:ix.lessons.length?Math.round(done/ix.lessons.length*100):0,learned:learned(ix,s).length};}
  function awardBadges(ix,s,today){const p=progress(ix,s),got=[];const conditions={first_step:p.done>=1,five_lessons:p.done>=5,first_review:s.reviewSessions>0,week:s.streak>=7,halfway:p.done>=Math.ceil(p.total/2),all_lessons:p.total>0&&p.done>=p.total,scenario:s.assessments.length>0};for(const b of BADGES)if(conditions[b.id]&&!s.badges[b.id]){s.badges[b.id]=today;got.push(b);}return got;}
  function recordLesson(ix,s,lessonId,today,perfect=false){s.done[lessonId]={at:today,perfect:!!perfect};touchStreak(s,today);addXp(s,today,10);return awardBadges(ix,s,today);}
  function recordPractice(ix,s,today,xp=5){touchStreak(s,today);addXp(s,today,xp);return awardBadges(ix,s,today);}
  function recordAssessment(ix,s,unitId,today,score,total){s.assessments.push({unitId,at:today,score,total});s.assessments=s.assessments.slice(-100);return recordPractice(ix,s,today,Math.max(5,score*2));}

  // ---- Answer log and weak spots -------------------------------------------------------------
  // Every graded answer is kept on the device (never sent anywhere): what was picked, the right
  // answer, and how long it took. weakSpots() turns it into "what you do not understand yet".
  const LOG_MAX=3000,SESSION_MAX=2000;
  // A pause longer than this between two answers counts as this long: the phone was put down. (Ion's longest
  // real pause was just under 3 minutes; the next ones were 10 minutes and 6 hours.)
  const IDLE_MS=3*6e4;
  /** The time really spent in a sitting, as {active: ms}: the gaps between its answers in the log, each up to IDLE_MS.
   *  {} when it cannot be known: classes and listening have no answers, and old answers may have left the log. */
  function activeTime(log,x){
    if(x.mode==='class'||x.mode==='listen')return {};
    const a=Date.parse(x.start),b=Date.parse(x.end);if(!(b>=a))return {};
    const at=(log||[]).map(e=>Date.parse(e.at)).filter(t=>t>=a&&t<=b).sort((m,n)=>m-n);
    if(!at.length&&x.answered>0)return {};
    let ms=0,last=a;for(const t of [...at,b]){ms+=Math.min(IDLE_MS,t-last);last=t;}
    return {active:Math.min(36e5,Math.round(ms))};
  }
  /** One study sitting: when it started and ended, what it was, and how it went (finished or quit). For measuring study time. */
  function logSession(s,x){if(!Array.isArray(s.sessions))s.sessions=[];const y={start:x.start,end:x.end||new Date().toISOString(),mode:x.mode||'',lesson:x.lesson||null,answered:Math.max(0,x.answered|0),right:Math.max(0,x.right|0),finished:!!x.finished};s.sessions.push({...y,...activeTime(s.log,y)});if(s.sessions.length>SESSION_MAX)s.sessions.splice(0,s.sessions.length-SESSION_MAX);}

  // Study time by kind, for the Study tab. Live classes (with a tutor) are logged by hand as sessions
  // with mode "class"; review and mistake rounds count as review; the rest as lessons. Days are local.
  const STUDY_KIND=m=>m==='class'?'class':m==='review'||m==='mistakes'?'review':'lesson';
  /** Minutes a sitting counts for: its active time if known, otherwise start to end. Never more than 60. */
  function sessionMinutes(x){const ms=Number.isFinite(x.active)?x.active:Date.parse(x.end)-Date.parse(x.start);return Math.min(60,Math.max(0,ms/6e4))||0;}
  /** Log a live class as a study session: it starts at `hour` local time on `day` and lasts `minutes`. */
  function logClass(s,day,minutes=50,hour=10){const d=parseDay(day);d.setHours(hour,0,0,0);logSession(s,{start:d.toISOString(),end:new Date(d.getTime()+minutes*6e4).toISOString(),mode:'class',finished:true});}
  /** Remove the last class logged on `day` (false if there was none). */
  function removeClass(s,day){const i=(s.sessions||[]).findLastIndex(x=>x.mode==='class'&&dayKey(new Date(x.start))===day);if(i<0)return false;s.sessions.splice(i,1);return true;}
  /** Minutes today, this week (from Monday) and in all, by kind, per week for a chart, and the classes logged. */
  function studySummary(s,today,weeks=8){
    const wk=weekKey(today),first=addDays(wk,-7*(weeks-1)),rows=[];for(let i=0;i<weeks;i++)rows.push({week:addDays(first,7*i),lesson:0,review:0,class:0});
    const out={today:0,week:0,total:0,byKind:{lesson:0,review:0,class:0},weeks:rows,classes:[],since:null};
    for(const x of s.sessions||[]){const m=sessionMinutes(x);if(!m)continue;const day=dayKey(new Date(x.start)),k=STUDY_KIND(x.mode);
      out.total+=m;out.byKind[k]+=m;if(day===today)out.today+=m;if(day>=wk&&day<=today)out.week+=m;
      if(!out.since||day<out.since)out.since=day;
      const row=rows.find(w=>day>=w.week&&day<=addDays(w.week,6));if(row)row[k]+=m;
      if(k==='class')out.classes.push({day,minutes:Math.round(m)});}
    out.classes.sort((a,b)=>a.day.localeCompare(b.day));return out;}
  /** Minutes studied per day (from sessions). Time with the phone left open does not count: see activeTime. */
  function studyMinutes(s){const out={};for(const x of s.sessions||[]){const m=sessionMinutes(x);if(!m)continue;const d=x.start.slice(0,10);out[d]=(out[d]||0)+m;}for(const d in out)out[d]=Math.round(out[d]*10)/10;return out;}
  function logAnswer(s,e){if(!Array.isArray(s.log))s.log=[];s.log.push({at:e.at||new Date().toISOString(),id:String(e.id),lesson:e.lesson||null,type:e.type||'',mode:e.mode||'',ok:!!e.ok,picked:String(e.picked??'').slice(0,300),answer:String(e.answer??'').slice(0,300),ms:Math.max(0,Math.round(Number(e.ms)||0))});if(s.log.length>LOG_MAX)s.log.splice(0,s.log.length-LOG_MAX);}
  const PARTICLES=new Set(['wa','ga','o','wo','ni','de','to','kara','mo','no','ka','e','made','ne','yo']);
  const ENDING=/(masu|mashita|masen|deshita|desu|arimasen|ja|dewa)$/;
  const NUMBERISH=/^(ichi|ni|san|shi|yon|go|roku|shichi|nana|hachi|ku|kyu|kyū|ju|jū|hyaku|sen|man|\d+)|(gatsu|nichi|nin|sai|yobi|yōbi|tsuitachi|futsuka|mikka|yokka|itsuka|muika|nanoka|yoka|yōka|kokonoka|toka|tōka|hatsuka|hitori|futari|en)$/;
  /** The romaji of an answer: the text in brackets if there is one, otherwise the text itself. */
  function romajiOf(text){const m=String(text||'').match(/\(([^()]*[a-zāīūēō][^()]*)\)\s*$/i);return (m?m[1]:String(text||'')).toLowerCase();}
  function words(text){return romajiOf(text).normalize('NFC').replace(/[^a-zāīūēō0-9'\- ]/g,' ').split(/[\s-]+/).filter(Boolean);}
  /** Why a wrong pick was wrong: the words that differ between the pick and the answer, and what kind of rule they belong to. */
  function confusion(picked,answer){
    const a=words(picked),b=words(answer);if(!a.length||!b.length)return null;
    const left=a.filter(x=>!b.includes(x)),right=b.filter(x=>!a.includes(x));const diff=[...left,...right];if(!diff.length)return {kind:'word order',picked:left.join(' '),answer:right.join(' ')};
    const kind=diff.every(x=>PARTICLES.has(x))?'particles':diff.some(x=>ENDING.test(x))&&diff.every(x=>ENDING.test(x)||x==='deshita'||PARTICLES.has(x))?'verb endings':diff.every(x=>NUMBERISH.test(x)||PARTICLES.has(x))?'numbers and dates':'meaning';
    return {kind,picked:left.join(' ')||'(nothing)',answer:right.join(' ')||'(nothing)'};
  }
  /** The skill an item practises, for the accuracy table. */
  function skillOf(it){if(!it)return 'Other';if(it.kind==='speak')return 'Speaking';if(it.kind==='scenario')return 'Situations';if(it.kind==='sentence')return 'Building sentences';if(it.kind==='grammar')return 'Grammar rules';if(it.kind==='culture')return 'Culture';if(it.kind==='kana'||it.kind==='character')return 'Reading';return words(it.romaji).some(x=>NUMBERISH.test(x)&&!PARTICLES.has(x))?'Numbers and dates':'Vocabulary';}
  /** What you do not understand yet: accuracy per skill (from every card's right/wrong counts), the
   *  confusions behind wrong picks (from the answer log), the cards missed most, and slow answers. */
  function weakSpots(ix,s,{since=null}={}){
    const skills={};for(const [id,c]of Object.entries(s.items||{})){const it=ix.items.get(id);if(!it||ix.assessmentItems.has(id))continue;const k=skillOf(it);const x=skills[k]||(skills[k]={skill:k,right:0,wrong:0});x.right+=c.right||0;x.wrong+=c.wrong||0;}
    const skillList=Object.values(skills).filter(x=>x.right+x.wrong>0).map(x=>({...x,total:x.right+x.wrong,accuracy:Math.round(x.right/(x.right+x.wrong)*100)})).sort((a,b)=>a.accuracy-b.accuracy);
    const log=(s.log||[]).filter(e=>!since||e.at>=since);const pairs=new Map(),kinds={};
    for(const e of log){if(e.ok||e.type==='speak'||!e.picked)continue;const c=confusion(e.picked,e.answer);if(!c)continue;kinds[c.kind]=(kinds[c.kind]||0)+1;const key=c.kind+'|'+c.picked+'|'+c.answer;const p=pairs.get(key)||{...c,count:0,items:[]};p.count++;if(!p.items.includes(e.id))p.items.push(e.id);pairs.set(key,p);}
    const confusions=[...pairs.values()].sort((a,b)=>b.count-a.count);
    const missed=Object.entries(s.items||{}).filter(([id,c])=>ix.items.has(id)&&!ix.assessmentItems.has(id)&&c.wrong>0).map(([id,c])=>{const it=ix.items.get(id);return {id,skill:skillOf(it),label:it.romaji||it.title||it.q||id,meaning:it.meaning||'',wrong:c.wrong,right:c.right,open:!!s.mistakes?.[id]};}).sort((a,b)=>b.wrong-a.wrong||a.right-b.right);
    const times=log.filter(e=>e.ms>0&&e.ok);const avg=times.length?times.reduce((n,e)=>n+e.ms,0)/times.length:0;
    const slow=[...new Map(times.filter(e=>e.ms>Math.max(8000,avg*2)).map(e=>[e.id,e])).values()].sort((a,b)=>b.ms-a.ms).slice(0,10).map(e=>({id:e.id,ms:e.ms}));
    const answered=log.length,right=log.filter(e=>e.ok).length;
    return {skills:skillList,confusionKinds:Object.entries(kinds).map(([kind,count])=>({kind,count})).sort((a,b)=>b.count-a.count),confusions,missed,slow,logged:{answered,right,since:log[0]?.at||null}};
  }
  /** The right answer of a question as text, for the log. */
  function answerText(q){if(!q)return '';if(q.type==='scenario')return q.options?.[q.answer]?.text||'';if(q.type==='tiles')return `${q.ja} (${q.romaji})`;if(q.type==='speak')return `${q.model?.ja} (${q.model?.romaji})`;return Array.isArray(q.answer)?q.answer.join(''):String(q.answer??'');}
  /** A practice run made only of the cards you have missed (most missed first). */
  /** The mistakes still to practise today: a card answered right today rests until tomorrow. Most missed first. */
  function openMistakes(ix,s,today=dayKey()){return Object.keys(s.mistakes||{}).filter(id=>ix.items.has(id)&&!ix.assessmentItems.has(id)&&quizzable(ix.items.get(id))&&s.items[id]?.okDay!==today).sort((a,b)=>s.mistakes[b]-s.mistakes[a]);}
  function buildMistakes(ix,s,seed=1,limit=12){return recallAll(ix,s,openMistakes(ix,s).slice(0,limit),seed,limit);}
  /** A plain-text report of weakSpots(), to read, keep or send to a tutor. */
  function weakReport(ix,s,opts){const w=weakSpots(ix,s,opts),lines=['Komorebi · what I get wrong',''];
    if(w.skills.length){lines.push('Accuracy by skill (weakest first):');for(const x of w.skills)lines.push(`- ${x.skill}: ${x.accuracy}% (${x.right} of ${x.total})`);lines.push('');}
    if(w.confusions.length){lines.push('What I mix up:');for(const c of w.confusions.slice(0,10))lines.push(`- ${c.kind}: I said "${c.picked}" instead of "${c.answer}" (${c.count}×)`);lines.push('');}
    if(w.missed.length){lines.push('Cards I miss most:');for(const m of w.missed.slice(0,15))lines.push(`- ${m.label}${m.meaning?` = ${m.meaning}`:''}: wrong ${m.wrong}×, right ${m.right}×`);}
    return lines.join('\n');}
  return {KINDS,INTERVALS,GOALS,RANKS,BADGES,dayKey,parseDay,addDays,daysBetween,weekKey,missedWeekdays,freshState,repairState,touchStreak,liveStreak,addXp,rankOf,indexCourse,norm,romajiKey,acceptsRomaji,rng,shuffle,uniqueOptions,question,teachable,quizzable,lessonSittings,buildLesson,learn,grade,dueItems,learned,vocabulary,pool,buildReview,buildDaily,buildSpeed,buildListening,buildAssessment,buildMatch,buildSort,recommended,progress,awardBadges,recordLesson,recordPractice,recordAssessment,LOG_MAX,logAnswer,confusion,skillOf,weakSpots,openMistakes,buildMistakes,sameSentence,buildOk,askFromEnglish,buildLine,weakReport,answerText,SESSION_MAX,logSession,studyMinutes,logClass,removeClass,studySummary};
})();
if(typeof module!=='undefined')module.exports={Engine};
