const test = require('node:test');
const assert = require('node:assert/strict');
const {loadUnits} = require('../src/course.js');
const {Engine:E} = require('../src/engine.js');
const units=loadUnits(), ix=E.indexCourse(units);

test('the complete course retains a substantial path, speaking missions and separate transfer tasks',()=>{
 const course=units.filter(u=>u.id!=='u13'),tutor=units.find(u=>u.id==='u13');
 assert.equal(course.length,12);
 assert.equal(course.flatMap(u=>u.lessons).length,60);
 assert.ok(tutor&&tutor.lessons.length>=1,'Lessons chapter (live tutor classes) present');
 assert.ok([...ix.items.values()].filter(i=>['word','character'].includes(i.kind)).length>=240);
 for(const u of units){
  if(u.id!=='u13')assert.equal(u.lessons.length,5,u.id);
  assert.ok(u.assessment.length>=2,`${u.id}: held-out transfer tasks`);
  for(const a of u.assessment)assert.ok(a.transfer&&a.kind==='scenario');
  for(const l of u.lessons){
   assert.ok(l.scene&&l.mission,`${l.id}: situated speaking task`);
   assert.ok(l.items.some(i=>i.kind==='sentence'),`${l.id}: sentence production`);
   assert.ok(l.items.some(i=>i.kind==='scenario'),`${l.id}: transfer in context`);
  }
 }
});

test('all sittings across twenty seeds expose every intended item with valid, bounded questions',()=>{
 for(const l of ix.lessons){
  const sittings=E.lessonSittings(ix,l.id);
  assert.deepEqual(sittings.flat(),l.items.map(i=>i.id),`${l.id}: items lost or duplicated`);
  assert.ok(sittings.every(s=>s.length>=3&&s.length<=5),`${l.id}: unbalanced sitting lengths ${sittings.map(s=>s.length)}`);
  for(let seed=1;seed<=20;seed++) for(let j=0;j<sittings.length;j++){
   const steps=E.buildLesson(ix,E.freshState(),l.id,seed,j);
   assert.ok(steps.length>=(l.warmup?sittings[j].length:5)&&steps.length<=24,`${l.id} sitting ${j}: unbounded step count`);
   for(const id of sittings[j])assert.ok(steps.some(s=>s.itemId===id&&s.type!=='teach'&&!s.guess),`${id}: no actual retrieval`);
   for(const q of steps){
    if(q.type==='choice'){
     assert.ok(q.options.includes(q.answer),q.itemId);
     assert.equal(new Set(q.options.map(E.norm)).size,q.options.length,q.itemId);
    }
    if(q.type==='scenario')assert.ok(q.options[q.answer]?.why,q.itemId);
    if(q.type==='tiles')for(const token of new Set(q.answer))assert.ok(q.tiles.filter(t=>t.ja===token).length>=q.answer.filter(t=>t===token).length,q.itemId);
    if(q.transfer)assert.ok(!steps.some(s=>s.itemId===q.itemId&&s.type==='teach'),`${q.itemId}: transfer answer pre-taught`);
   }
  }
 }
});

test('held-out tasks never leak into ordinary daily, speed or due-review pools even after import',()=>{
 const s=E.freshState();
 for(const [id]of ix.items)E.learn(s,id,'2026-11-01');
 for(const q of [...E.buildDaily(ix,s,'2026-11-03'),...E.buildReview(ix,s,'2026-11-03',8,9999),...E.buildSpeed(ix,s,'2026-11-03',9)])assert.ok(!ix.assessmentItems.has(q.itemId),q.itemId);
 for(const u of units){const qs=E.buildAssessment(ix,s,u.id,18);assert.equal(qs.length,u.assessment.length,u.id);for(const q of qs)assert.ok(ix.assessmentItems.has(q.itemId),q.itemId);}
});

test('lessons after a live class: every part has a line to say, short, and made of taught words',()=>{
 const {classLessonProblems}=require('../tools/validate.js');
 const word=(id,romaji)=>({id,kind:'word',romaji}),say=(id,romaji)=>({id,kind:'speak',mode:'answer',answer:{romaji}});
 const good={items:[word('a','mizu'),word('b','kudasai'),say('c','Mizu o kudasai.')]};
 assert.deepEqual(classLessonProblems(good,new Set(['o'])),[]);
 assert.match(classLessonProblems(good,new Set())[0],/not taught before: o/);
 assert.match(classLessonProblems({items:[...good.items,...['d','e','f'].map(x=>word(x,x))]},new Set(['o']))[0],/part 2 has no line to say/);
 assert.match(classLessonProblems({items:[word('a','mizu'),say('b','mizu mizu mizu mizu mizu mizu mizu')]},new Set())[0],/longer than 6/);
});
