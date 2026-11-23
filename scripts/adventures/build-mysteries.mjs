import fs from 'node:fs'
import {compileStory} from '../../src/story2/engine/story-engine.js'
const root='public/stories/adventures/v1'
const prior=JSON.parse(fs.readFileSync(`${root}/leahs-big-day-v1.json`))
const stage=scene=>`scene ${scene}\nshow Anna curious left\nshow Sarah curious right\nshow Leah neutral center\ncamera wide cut`
const defs=[{
id:'the-red-sock-v1',title:'The Red Sock',description:'One red sock is gone. Can a cat help?',scene:'family-box-boat',focusWords:['sock','cat','rug','bag','red'],script:`story 2
variable bag = false hidden
${stage('family-box-boat')}
I: Sarah has one red sock.
Sarah [sad]: I need two.
Anna [curious]: A bag. A rug. We can look.
choice look
option bag "In the bag." -> bag ; bag = true
option rug "On the rug." -> rug
label bag
react Anna reach
Anna [curious]: A hat. No sock.
Sarah [curious]: Not in the bag.
goto clue
label rug
react Sarah crouch
Sarah [curious]: A cat. No sock.
Anna [curious]: The cat is on the rug.
goto clue
label clue
I: The cat has a red bit by a paw.
Sarah [happy]: My sock!
Anna [curious]: Let us see.
choice see
option call "Call the cat." -> call
option sit "Sit by the cat." -> sit
label call
Sarah [happy]: Here, cat!
I: The cat gets up.
goto found
label sit
react Anna crouch
Anna [happy]: I can sit. You can nap.
I: The cat rolls over.
goto found
label found
I: A red sock! The cat had a soft bed.
camera listener Sarah cut
Anna [happy]: You saw it, Sarah.
Sarah [happy]: I did! Two red socks.
camera wide cut
choice bed
option mat "A mat for the cat." -> mat
option lap "A lap for the cat." -> lap
label mat
I: Mama puts a mat by the cat.
Sarah [happy]: A bed for you.
goto last
label lap
I: Mama has a lap for the cat.
Sarah [happy]: A nap for you.
goto last
label last
if bag == true -> bagend else rugend
label bagend
Anna [happy]: A hat in a bag. A cat on a bed.
goto done
label rugend
Anna [happy]: No sock on the rug now!
goto done
label done
I: Sarah pats the cat. Leah pats her toes.
end`
},{id:'tap-tap-v1',title:'Tap, Tap!',description:'A tap at the door. Who can it be?',scene:'leah-toy-garden',focusWords:['tap','hen','door','pot','sun'],script:`story 2
variable pot = false hidden
${stage('leah-toy-garden')}
I: Anna has a book. Tap, tap!
Anna [curious]: I hear a tap.
Sarah [curious]: A tap at the door!
Anna [curious]: A pot is by it, too.
choice hear
option door "By the door." -> door
option pot "By the pot." -> pot ; pot = true
label door
react Sarah point
Sarah [curious]: Tap, tap! It is here.
Anna [curious]: Who is there?
goto clue
label pot
react Anna crouch
Anna [curious]: No tap in the pot.
Sarah [curious]: It is at the door!
goto clue
label clue
I: A red head bobs up.
Sarah [curious]: A hen?
Anna [curious]: Mama can help us see.
choice see
option ask "Ask Mama." -> ask
option wave "Wave to Mama." -> wave
label ask
Anna [happy]: Mama, who is there?
I: Mama opens the door a bit.
goto hen
label wave
react Sarah wave
Sarah [happy]: Mama! Come see!
I: Mama comes to the door.
goto hen
label hen
I: A hen taps the door with her beak.
Sarah [happy]: It is a hen!
I: A dish by the hen is dry.
Anna [curious]: She needs a sip.
camera listener Anna cut
Sarah [happy]: Our book can wait.
Anna [happy]: Yes. A sip for her.
camera wide cut
choice help
option dish "Get her dish." -> dish
option cup "Get a cup." -> cup
label dish
I: Mama fills the dish. The hen has a sip.
goto last
label cup
I: Mama tips a cup into the dish. Sip, sip!
goto last
label last
if pot == true -> potend else doorend
label potend
Anna [happy]: No tap in the pot. A hen at the door!
goto done
label doorend
Sarah [happy]: A tap at the door. A hen in the sun!
goto done
label done
I: Anna reads by the hen. Leah waves.
end`
},{id:'the-red-cup-v1',title:'The Red Cup',description:'A cup tips over. What is in it?',scene:'family-red-hen',focusWords:['cup','bug','lid','tip','mat'],script:`story 2
variable lid = false hidden
${stage('family-red-hen')}
I: Anna sets a red cup on a mat.
Sarah [happy]: Tea for my doll!
I: Tip! The cup falls over.
Sarah [curious]: Who did it?
Anna [curious]: A lid is here. A mat, too.
choice look
option lid "Look by the lid." -> lid ; lid = true
option mat "Look on the mat." -> mat
label lid
react Anna point
Anna [curious]: No one by the lid.
Sarah [curious]: Just us?
goto clue
label mat
react Sarah crouch
Sarah [curious]: No one on the mat.
Anna [curious]: Not a cat?
goto clue
label clue
I: A buzz comes out of the cup.
Anna [curious]: Let us ask Mama.
Sarah [curious]: Mama! A buzz!
I: Mama sees a bee in the cup.
choice room
option back "Go to Mama." -> back
option wait "Wait here." -> wait
label back
I: We go to Mama, away from the cup.
Anna [happy]: Room for the bee.
goto out
label wait
I: We wait far from the cup.
Sarah [curious]: Can it get out?
goto out
label out
I: The bee flies out. Buzz! Off it goes.
Anna [happy]: The bee made it tip!
camera listener Sarah cut
Anna [happy]: No one was bad.
Sarah [happy]: Just a bug in a cup.
camera wide cut
choice tea
option wash "Wash the cup." -> wash
option new "Get a new cup." -> new
label wash
I: Mama helps us wash the cup.
Sarah [happy]: Tea for my doll at last!
goto last
label new
I: Mama gets a new cup.
Sarah [happy]: A cup for my doll. Tea at last!
goto last
label last
if lid == true -> lidend else matend
label lidend
Anna [happy]: A lid on our cup now!
goto done
label matend
Sarah [happy]: Just us on the mat now!
goto done
label done
I: Leah waves bye to the bee.
end`
}]
for(const d of defs){
 const file=`${root}/${d.id}.json`;if(fs.existsSync(file))throw Error(`Refusing overwrite ${file}`)
 const image=`stories/adventures/v1/${d.scene}.webp`
 const pack={format:2,id:d.id,title:d.title,description:d.description,version:1,cover:image,castLabel:'Anna, Sarah & Leah',profile:'growing-reader',sceneLayout:'full',intro:{kind:'still',src:image,alt:d.description},notice:'A make-believe family mystery with Anna, Sarah and Leah. Read and choose, or listen together.',focusWords:d.focusWords,script:d.script,assets:{characters:structuredClone(prior.assets.characters),backgrounds:{[d.scene]:{src:image}}},quiz:[],sources:[],audio:{}}
 const result=compileStory(pack.script,pack.assets);if(result.errors.length)throw Error(JSON.stringify(result.errors))
 fs.writeFileSync(file,JSON.stringify(pack,null,2)+'\n')
}
