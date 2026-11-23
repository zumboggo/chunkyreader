import fs from 'node:fs'
import assert from 'node:assert/strict'
import {compileStory,replayStory,advanceStory} from '../../src/story2/engine/story-engine.js'
const callbacks={
 'the-red-sock-v1':[['bag','A hat in a bag.','No sock on the rug now!'],['call','The cat gets up.','The cat rolls over.'],['mat','A bed for you.','A nap for you.']],
 'tap-tap-v1':[['pot','No tap in the pot. A hen','A tap at the door. A hen'],['ask','Mama opens the door a bit.','Mama comes to the door.'],['dish','Mama fills the dish.','Mama tips a cup']],
 'the-red-cup-v1':[['lid','A lid on our cup now!','Just us on the mat now!'],['back','We go to Mama, away','We wait far'],['wash','Mama helps us wash','Mama gets a new cup.']]
}
for(const [id,checks] of Object.entries(callbacks)) {
 const p=JSON.parse(fs.readFileSync(`public/stories/adventures/v1/${id}.json`))
 const {story,errors}=compileStory(p.script,p.assets);assert.deepEqual(errors,[])
 const lengths=[];let routes=0
 function visit(steps=[],choices=[]) {
  assert(steps.length<45)
  const s=replayStory(story,steps,1)
  if(s.ended){
   routes++;assert.equal(choices.length,3)
   const prose=s.history.map(h=>h.text).join(' ')
   checks.forEach(([option,yes,no],i)=>assert(prose.includes(choices[i]===option?yes:no),`${id}: missing branch response`))
   const words=prose.match(/[A-Za-z]+/g).filter(w=>!['Anna','Sarah','Leah','Mama'].includes(w))
   assert(words.length<180);assert(words.filter(w=>w.length<=5).length/words.length>.95)
   // Digraphs (sh/ch/th/ck) are not consonant blends. Audit actual harder words manually in the outline.
   lengths.push(words.length)
   return
  }
  assert.deepEqual(Object.keys(s.stage.actors).sort(),['Anna','Leah','Sarah'])
  const n=story.nodes[s.cursor]
  if(n.type==='say'){
   assert(p.audio[n.text],n.text)
   if(n.actor!=='I'){assert(s.stage.actors[n.actor]);assert(p.dialogueAudio[n.actor]?.[n.text])}
   assert.deepEqual(advanceStory(story,s,null),replayStory(story,[...steps,null],1))
   visit([...steps,null],choices)
  } else {
   assert.equal(n.type,'choice');assert.equal(n.options.length,2)
   assert(p.audio[n.options.map(o=>o.text).join(' ')])
   for(const o of n.options){assert.deepEqual(advanceStory(story,s,o.id),replayStory(story,[...steps,o.id],1));visit([...steps,o.id],[...choices,o.id])}
  }
 }
 visit();assert.equal(routes,8);assert.equal(p.focusWords.length,5)
 for(const w of p.focusWords)assert(p.audio[w])
 let bytes=Buffer.byteLength(JSON.stringify(p))
 const files=new Set([p.cover,p.intro.src,...Object.values(p.audio),...Object.values(p.dialogueAudio).flatMap(Object.values),...Object.values(p.assets.characters).flatMap(c=>Object.values(c.expressions).map(a=>a.src))])
 for(const file of files){assert(fs.existsSync('public/'+file),file);bytes+=fs.statSync('public/'+file).size}
 assert(bytes<5_000_000)
 for(const file of new Set(Object.values(p.audio))){const meta=JSON.parse(fs.readFileSync('public/'+file.replace(/mp3$/,'json')));assert.equal(meta.provider,'Microsoft Edge');assert.equal(meta.rate,'-8%');assert(fs.existsSync('public/'+file.replace(/mp3$/,'ssml')))}
 console.log(`${id}: eight routes, callbacks, resume at every beat, short words, cached Edge audio; ${Math.min(...lengths)}–${Math.max(...lengths)} words excluding names; ${(bytes/1e6).toFixed(2)} MB`)
}
// Host appearance overlay keeps old package/progress IDs while bypassing stale cached art.
const host=fs.readFileSync('src/AdventureReader.tsx','utf8')
assert(host.includes('leah-baby-v2-$1.svg'))
const art=['neutral','happy','curious','sad','proud'].map(e=>fs.readFileSync(`public/stories/adventures/v1/leah-baby-v2-${e}.svg`,'utf8'))
for(const svg of art)assert(svg.includes('viewBox="0 0 240 600"'))
assert.equal(new Set(art).size,5)
