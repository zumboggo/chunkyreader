import fs from 'node:fs'
import sharp from 'sharp'
const root='stories/anne/images/repeat-readers-v1'
const defs=[
 {id:'in-the-box-v1',title:'In the Box',sheet:'box',description:'A toy, a toy, one more toy… and a furry surprise.',texts:[
 'Here is a box.\nIt is a big box.',
 ...['red ball','toy bus','doll','book','sock','hat','toy pig'].map(x=>`Put in the ${x}.\nIn it goes.`),
 'Look in the box.\nIs that all?',
 'No! Cat is in the box.\nCat has a bed!'],
 scenes:['Anna and Sarah show an empty open cardboard box.','Sarah puts a red ball into the box.','Anna adds a blue toy bus.','Sarah adds a rag doll.','Anna adds a green book.','Sarah adds a yellow sock.','Anna adds a red hat.','Sarah adds a pink toy pig.','The sisters look at the full box, thinking they have finished.','An orange cat sits happily among the toys in the box; the sisters laugh.']},
 {id:'a-bed-for-cat-v1',title:'A Bed for Cat',sheet:'cat',description:'So many places for a nap. Which bed will Cat pick?',texts:[
 ...['on the mat','on the rug','on the bed','in the cot','in the bag','in the box','on the chair','on my lap'].map(x=>`Cat can nap ${x}.\nBut Cat will not nap.`),
 'Dad has a nap.\nCat has a look.',
 'Now Cat can nap.\nDad is a bed!'],
 scenes:['Anna offers a green mat; Cat stays beside it, awake.','Sarah offers a pink rug; Cat stays beside it, awake.','Anna offers a bed; Cat stays on the floor.','Sarah offers an empty cot; Cat stays outside.','Anna offers a soft bag; Cat turns away.','Sarah offers an empty box; Cat ignores it.','Anna offers a blue chair; Cat stays on the floor.','Sarah pats her empty lap; Cat walks past.','Dad sleeps on the sofa; Cat looks up at him.','Cat naps on sleeping Dad while Anna and Sarah quietly giggle.']},
 {id:'wash-wash-v1',title:'Wash, Wash!',sheet:'wash',description:'Rub, rub, rub! The toys are clean. Then Dog comes by…',texts:[
 ...['cup','car','pig','ball','doll','duck','boat','pot'].map(x=>`Wash the ${x}.\nRub, rub, rub!`),
 'Look! It is all done.\nTime for a hug.',
 'Oh, no! Here is Dog.\nWash us, too!'],
 scenes:['Anna and Sarah wash a red cup in a shallow blue basin.','They wash a blue toy car.','They wash a pink toy pig.','They wash a red ball.','They wash a waterproof doll.','They wash a rubber duck.','They wash a toy boat.','They wash a purple pot.','The clean toys sit on a towel; the girls open their arms for a hug.','A muddy dog shakes mud onto the surprised, laughing girls.']}
]
const sourceDir='content/repeat-readers-v1'
const negativePrompt='No text, letters, captions, page numbers, speech balloons, logos, extra panels or objects crossing the grid gutters.'
const common='Built-in imagegen: one contact sheet per story, exactly ten equal cells in a two-column five-row grid, row-major order, narrow white gutters. Soft pastel preschool cartoon, clear outlines, sparse backgrounds. Anna has long brown hair and a pink dress; Sarah has a brown bob and a purple dress. Keep identities consistent. No text in artwork.'
const catalog='public/stories/anne-stories.json'
const stories=JSON.parse(fs.readFileSync(catalog))
if(defs.some(s=>stories.some(old=>old.id===s.id)))throw Error('Refusing to overwrite an existing story')
fs.mkdirSync(`public/${root}`,{recursive:true})
const created=[]
for(const d of defs){
 const sheet=`${sourceDir}/${d.sheet}-sheet.webp`
 const {width,height}=await sharp(sheet).metadata()
 const pages=[]
 for(let i=0;i<10;i++){
  const col=i%2,row=Math.floor(i/2)
  const left=Math.round(col*width/2)+6,top=Math.round(row*height/5)+6
  const right=Math.round((col+1)*width/2)-6,bottom=Math.round((row+1)*height/5)-6
  const image=`${root}/${d.id}-${i+1}.webp`
  await sharp(sheet).extract({left,top,width:right-left,height:bottom-top}).webp({quality:90}).toFile(`public/${image}`)
  pages.push({pageNumber:i+1,text:d.texts[i],image,altText:d.scenes[i],imagePrompt:`${common} Panel ${i+1}: ${d.scenes[i]}`,negativePrompt,audio:`stories/anne/audio/repeat-readers-v1/${d.id}-${i+1}.mp3`})
 }
 created.push({id:d.id,title:d.title,series:'Little Words, Big Giggles',readingLevel:'repetitive beginner',description:d.description,coverImage:pages[0].image,sourceType:'manual',pages})
}
fs.writeFileSync(catalog,JSON.stringify([...created,...stories],null,2)+'\n')
fs.writeFileSync(`${sourceDir}/story-plan.json`,JSON.stringify({commonPrompt:common,negativePrompt,grid:{columns:2,rows:5,insetPixels:6},stories:defs},null,2)+'\n')
fs.mkdirSync('.migration',{recursive:true})
fs.writeFileSync('.migration/repeat-reader-audio.json',JSON.stringify(created.flatMap(s=>s.pages.map(p=>({text:p.text,voice:'en-US-JennyNeural',audio:p.audio}))),null,2)+'\n')
