const test=require('node:test'),assert=require('node:assert/strict'),{Engine:E}=require('../src/engine.js');
const {loadUnits}=require('../src/course.js');
global.Engine=E;
const {Kana}=require('../src/kana.js');
const ix=E.indexCourse(loadUnits());
test('calendar math and streak count work across DST and repeated same-day practice',()=>{
  assert.equal(E.daysBetween('2026-03-07','2026-03-09'),2);
  const s=E.freshState(); E.touchStreak(s,'2026-11-02');E.touchStreak(s,'2026-11-02');assert.equal(s.streak,1);E.touchStreak(s,'2026-11-03');assert.equal(s.streak,2);
});
test('weekends are free, one freeze protects a missed weekday, exhaustion resets',()=>{
  const s=E.freshState();for(const d of ['2026-11-06','2026-11-09','2026-11-11'])E.touchStreak(s,d);assert.equal(s.streak,3);assert.equal(s.freezes,0);E.touchStreak(s,'2026-11-13');assert.equal(s.streak,1);
});
test('Monday streak preview accounts for the same freeze refill as a learning event',()=>{
  const s=E.freshState();E.touchStreak(s,'2026-11-05');s.freezes=0;const before=E.liveStreak(s,'2026-11-09');assert.equal(before,1);E.touchStreak(s,'2026-11-09');assert.equal(s.streak,before+1);
});
test('spaced review promotes only due cards, preserves early dates, and resets misses',()=>{
  const s=E.freshState();E.learn(s,'word','2026-11-01');assert.equal(s.items.word.due,'2026-11-02');E.grade(s,'word',true,'2026-11-02');assert.deepEqual([s.items.word.box,s.items.word.due],[2,'2026-11-05']);E.grade(s,'word',true,'2026-11-03');assert.deepEqual([s.items.word.box,s.items.word.due],[2,'2026-11-05']);E.grade(s,'word',false,'2026-11-03');assert.deepEqual([s.items.word.box,s.items.word.due],[1,'2026-11-04']);
});
test('valid reading variants preserve vowel length',()=>{
  for(const [a,b] of [['arigatō','arigatou'],['kūkō','kuukou'],['Ohayō gozaimasu.','ohayou gozaimasu']])assert.ok(E.acceptsRomaji(a,b));
  assert.equal(E.acceptsRomaji('obāsan','obasan'),false);assert.equal(E.acceptsRomaji('kitte','kite'),false);assert.equal(E.acceptsRomaji('kōhī','kohi'),false);
});
test('invalid imports are repaired without mutating the input',()=>{
  const raw={xp:-2,goal:900,theme:'fake',items:{bad:{box:99,due:'not a date'},good:{box:1,due:'2026-11-03'}}};const s=E.repairState(raw);assert.equal(s.xp,0);assert.equal(s.goal,10);assert.equal(s.theme,'auto');assert.equal(s.items.bad,undefined);assert.ok(raw.items.bad);assert.equal(s.app,'komorebi');
});
test('partial assessment exposure survives export and import',()=>{
  const s=E.freshState();s.assessmentSeen.u1='2026-11-13';s.assessmentSeen.u100='2026-11-13';s.assessmentSeen.u2='not a date';const restored=E.repairState(JSON.parse(JSON.stringify(s)));assert.deepEqual(restored.assessmentSeen,{u1:'2026-11-13'});
});
test('repeated sentence chunks keep independent selectable keys',()=>{
  const q=E.question({id:'test',kind:'sentence',ja:'はい、はい。',romaji:'hai, hai.',meaning:'Yes, yes.',tiles:[{ja:'はい',romaji:'hai'},{ja:'はい',romaji:'hai'}],distractors:[{ja:'いいえ',romaji:'iie'}]},E.rng(1));assert.deepEqual(q.answer,['はい','はい']);assert.equal(new Set(q.tiles.map(t=>t.key)).size,3);
});
test('scenario shuffling always preserves the correct explanation',()=>{
  const item=[...ix.assessmentItems.values()][0];assert.ok(item);
  for(let seed=1;seed<30;seed++){const q=E.question(item,E.rng(seed));assert.equal(q.options[q.answer].text,item.options[item.answer].text);assert.equal(q.options[q.answer].why,item.options[item.answer].why);}
});
test('review badge requires completed review rather than in-lesson retrieval',()=>{
  const s=E.freshState();E.learn(s,'x','2026-11-01');E.grade(s,'x',true,'2026-11-02');assert.ok(!E.awardBadges(ix,s,'2026-11-02').some(b=>b.id==='first_review'));s.reviewSessions=1;assert.ok(E.awardBadges(ix,s,'2026-11-02').some(b=>b.id==='first_review'));
});
test('matching excludes duplicate writing and duplicate meanings',()=>{
  const s=E.freshState();for(const [id]of ix.items)E.learn(s,id,'2026-11-01');
  for(let seed=1;seed<20;seed++){const q=E.buildMatch(ix,s,'2026-11-02',seed);assert.ok(q);assert.equal(new Set(q.pairs.map(p=>E.norm(p.ja))).size,q.pairs.length);assert.equal(new Set(q.pairs.map(p=>E.norm(p.meaning))).size,q.pairs.length);}
});
test('kana includes all 46 basics in both scripts and unique identities',()=>{
  assert.equal(Kana.cards.length,208);assert.equal(Kana.select('hiragana','basic').length,46);assert.equal(Kana.select('katakana','basic').length,46);assert.equal(new Set(Kana.cards.map(c=>c.id)).size,208);assert.ok(Kana.cards.some(c=>c.ja==='きゃ'&&c.romaji==='kya'));assert.ok(Kana.cards.some(c=>c.ja==='キャ'&&c.romaji==='kya'));
});
test('kana introduces unknown symbols and reviews known symbols with distinct choices',()=>{
  const s=E.freshState(),steps=Kana.build(s,'hiragana','vowels','2026-11-13',1);assert.equal(steps.length,10);
  for(const q of steps.filter(q=>q.type==='kana-choice')){assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));Kana.grade(s,q.itemId,true,'2026-11-13');}
  assert.equal(Kana.build(s,'hiragana','vowels','2026-11-13',1).length,5);assert.equal(Object.keys(s.items).length,0);
});
test('kana early practice cannot postpone a due date',()=>{
  const s=E.freshState();Kana.grade(s,'kana-hiragana-vowels-0',true,'2026-11-01');Kana.grade(s,'kana-hiragana-vowels-0',true,'2026-11-02');const due=s.kanaProgress['kana-hiragana-vowels-0'].due;Kana.grade(s,'kana-hiragana-vowels-0',true,'2026-11-03');assert.equal(s.kanaProgress['kana-hiragana-vowels-0'].due,due);
});
test('the word list separates learned, class and all entries without repeats',()=>{
  const s=E.freshState();assert.deepEqual(E.vocabulary(ix,s,'learned'),{words:[],expressions:[]});
  const all=E.vocabulary(ix,s,'all'),sentence=all.expressions[0],[right,wrong]=all.words;
  E.grade(s,right.id,true,'2026-11-01');E.grade(s,wrong.id,false,'2026-11-01');E.grade(s,sentence.id,true,'2026-11-01');
  assert.deepEqual(E.vocabulary(ix,s,'learned'),{words:[right],expressions:[sentence]});
  for(const scope of ['classes','all']){const v=E.vocabulary(ix,s,scope),list=[...v.words,...v.expressions];assert.ok(v.words.length&&v.expressions.length);assert.equal(new Set(list.map(it=>E.norm(it.ja))).size,list.length);assert.ok(list.every(it=>!ix.assessmentItems.has(it.id)));}
  assert.ok(E.vocabulary(ix,s,'classes').words.every(it=>ix.location.get(it.id).unit.id==='u13'));
});
test('speak cards ask first, carry Risa\'s line and a model answer, and are self-graded',()=>{
  const it=ix.items.get('u13-23-1');assert.equal(it.kind,'speak');
  const q=E.question(it,E.rng(1),'transfer');
  assert.equal(q.type,'speak');assert.equal(q.mode,'answer');assert.equal(q.answer,'got');
  assert.ok(q.risa.ja&&q.risa.romaji&&q.model.ja&&q.model.romaji&&q.prompt);
  const shadow=[...ix.items.values()].find(x=>x.kind==='speak'&&x.mode==='shadow');
  assert.equal(E.question(shadow,E.rng(1)).mode,'shadow');
  const steps=E.buildLesson(ix,E.freshState(),'u13l23',1,0);
  assert.ok(!steps.some(s=>s.type==='teach'),'speak lessons never show the answer before asking');
  assert.ok(!steps.some(s=>s.retrieval&&s.type==='speak'),'no instant repeat of a speak card');
});
test('talk lessons open with at most three overdue cards from other lessons, only in the first sitting',()=>{
  const s=E.freshState(),today=E.dayKey();
  for(const id of ['u13-1-1','u13-2-1','u13-3-1','u13-4-1','u13-5-1'])s.items[id]={box:1,due:'2026-01-01',right:1,wrong:0};
  s.items['u13-23-2']={box:1,due:'2026-01-01',right:1,wrong:0};
  const first=E.buildLesson(ix,s,'u13l23',7,0),warm=first.filter(x=>x.label==='Warm-up: overdue card');
  assert.equal(warm.length,3);assert.ok(warm.every(x=>!x.itemId.startsWith('u13-23-')));
  assert.ok(first.indexOf(warm[2])<first.findIndex(x=>x.itemId?.startsWith('u13-23-')));
  assert.equal(E.buildLesson(ix,s,'u13l23',7,1).filter(x=>x.label==='Warm-up: overdue card').length,0);
  assert.equal(E.buildLesson(ix,s,'u13l1',7,0).filter(x=>x.label==='Warm-up: overdue card').length,0);
  for(const id of ['u13l34','u13l35','u13l36','u13l37','u13l38'])assert.equal(E.buildLesson(ix,s,id,7,0).filter(x=>x.label==='Warm-up: overdue card').length,3,id);
  assert.ok(today);
});

test('answer log: kept on repair, capped, and turned into weak spots', () => {
  const s=E.freshState();
  assert.deepEqual(s.log,[]);
  E.logAnswer(s,{id:'u13-1-1',lesson:'u13l1',type:'choice',ok:false,picked:'家族に会います (kazoku ni aimasu)',answer:'家族と会います (kazoku to aimasu)',ms:4000});
  E.logAnswer(s,{id:'u13-1-1',lesson:'u13l1',type:'choice',ok:false,picked:'家族に会います (kazoku ni aimasu)',answer:'家族と会います (kazoku to aimasu)',ms:3000});
  E.logAnswer(s,{id:'u13-1-2',type:'choice',ok:true,picked:'x',answer:'x',ms:2000});
  const back=E.repairState(JSON.parse(JSON.stringify(s)));
  assert.equal(back.log.length,3);
  assert.equal(back.log[0].picked,'家族に会います (kazoku ni aimasu)');
  assert.deepEqual(E.repairState({log:[{bad:1},{at:'2026-12-21T10:00:00Z',id:'a',ok:true}]}).log.length,1);
  for(let i=0;i<E.LOG_MAX+5;i++)E.logAnswer(s,{id:'a',ok:true});
  assert.equal(s.log.length,E.LOG_MAX);
  assert.deepEqual(E.confusion('行きます (ikimasu)','行きました (ikimashita)'),{kind:'verb endings',picked:'ikimasu',answer:'ikimashita'});
  assert.equal(E.confusion('しがつ (shi-gatsu)','よんがつ (yon-gatsu)').kind,'numbers and dates');
  const t=E.freshState();t.items['u13-1-1']={box:1,due:'2026-12-22',right:1,wrong:3};t.mistakes['u13-1-1']=3;
  E.logAnswer(t,{id:'u13-1-1',type:'choice',ok:false,picked:'家族に会います (kazoku ni aimasu)',answer:'家族と会います (kazoku to aimasu)'});
  const w=E.weakSpots(ix,t);
  assert.equal(w.confusions[0].kind,'particles');
  assert.equal(w.confusions[0].picked,'ni');
  assert.equal(w.missed[0].id,'u13-1-1');
  assert.ok(w.skills.length===1&&w.skills[0].accuracy===25);
  assert.ok(E.buildMistakes(ix,t,3).every(q=>q.itemId==='u13-1-1'));
  assert.match(E.weakReport(ix,t),/I said "ni" instead of "to"/);
});

test('study sessions: kept on repair and summed into minutes per day', () => {
  const s=E.freshState();
  E.logSession(s,{start:'2026-12-21T18:00:00.000Z',end:'2026-12-21T18:06:30.000Z',mode:'lesson',lesson:'u13l28',answered:12,right:10,finished:true});
  E.logSession(s,{start:'2026-12-21T20:00:00.000Z',end:'2026-12-21T23:00:00.000Z',mode:'review',answered:3,right:3}); // its answers are not in the log: capped at 60
  const back=E.repairState(JSON.parse(JSON.stringify(s)));
  assert.equal(back.sessions.length,2);
  assert.equal(back.sessions[0].finished,true);
  assert.deepEqual(E.studyMinutes(back),{'2026-12-21':66.5});
});

test('study time leaves out long pauses, also for sittings saved before active time existed', () => {
  const s=E.freshState(),day='2026-12-26T';
  for(const at of ['07:29:00','07:30:00'])E.logAnswer(s,{at:`${day}${at}.000Z`,id:'u13-1-1',ok:true});
  // one minute, one minute, then the phone lies open for six hours: 1 + 1 + 3
  const left={start:`${day}07:28:00.000Z`,end:`${day}13:53:00.000Z`,mode:'mistakes',lesson:null,answered:2,right:2,finished:false};
  E.logSession(s,left);
  assert.equal(s.sessions[0].active,5*6e4);
  assert.deepEqual(E.studyMinutes(s),{'2026-12-26':5});
  assert.equal(E.studySummary(s,'2026-12-26').total,5);
  // opened and never answered
  E.logSession(s,{start:`${day}15:00:00.000Z`,end:`${day}18:00:00.000Z`,mode:'lesson'});
  assert.equal(s.sessions[1].active,3*6e4);
  // classes and listening have no answers: they count from start to end
  E.logSession(s,{start:`${day}19:00:00.000Z`,end:`${day}19:10:00.000Z`,mode:'listen'});
  assert.equal(E.studyMinutes(s)['2026-12-26'],18);
  // an older save without active time gets it on repair, and keeps it once the answers leave the log
  const back=E.repairState({...JSON.parse(JSON.stringify(s)),sessions:[left]});
  assert.equal(back.sessions[0].active,5*6e4);
  assert.equal(E.repairState({...back,log:[]}).sessions[0].active,5*6e4);
});

test('study summary: lessons, reviews and logged classes by week, in local days', () => {
  const s=E.freshState(),at=(day,h,m=0)=>{const d=E.parseDay(day);d.setHours(h,m,0,0);return d.toISOString();};
  E.logSession(s,{start:at('2026-12-21',9),end:at('2026-12-21',9,12),mode:'lesson',answered:9,finished:true});
  E.logSession(s,{start:at('2026-12-21',20),end:at('2026-12-21',20,5),mode:'mistakes',answered:9,finished:true});
  E.logSession(s,{start:at('2026-12-15',9),end:at('2026-12-15',11),mode:'lesson',answered:9,finished:false}); // capped at 60
  E.logClass(s,'2026-12-16');
  const sum=E.studySummary(s,'2026-12-21',2);
  assert.equal(Math.round(sum.today),17);assert.equal(Math.round(sum.week),17);assert.equal(Math.round(sum.total),127);
  assert.deepEqual(sum.byKind,{lesson:72,review:5,class:50});
  assert.deepEqual(sum.weeks.map(w=>[w.week,Math.round(w.lesson),w.class]),[['2026-12-14',60,50],['2026-12-21',12,0]]);
  assert.deepEqual(sum.classes,[{day:'2026-12-16',minutes:50}]);
  assert.equal(sum.since,'2026-12-15');
  assert.ok(E.removeClass(s,'2026-12-16'));assert.equal(E.studySummary(s,'2026-12-21').classes.length,0);assert.equal(E.removeClass(s,'2026-12-16'),false);
});
