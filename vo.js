/* Asser's Hero Adventure — voice lines.
   Every spoken line has an ID. When a recorded file vo/<ID>.mp3 is added to RECORDED below,
   it plays instead of the device voice. Speakers: nar (narrator), asser, hulk, ironman, spidey. */
(function(){
const L={
 // ---- cover + magic boxes
 'cover':['nar',"Welcome to Asser's Hero Adventure! Tap the big play button to start."],
 'box-question':['nar',"{name}, which magical box will you open?"],
 // ---- green box: Hulk
 'g1-cap':['nar',"The green box burst open, and a magic portal started to spin!"],
 'g1-wow':['asser',"WOW!"],
 'g2-cap':['nar',"And out of the portal stepped... HULK!"],
 'g2-hero':['hulk',"Hi, {name}! Do you want to be my partner for a super-strong mission?"],
 'g3-cap':['nar',"But oh no... the magic Golden Crystal is missing!"],
 'g3-hero':['hulk',"We need the Golden Crystal to power our missions. Will you help me find it, {name}?"],
 // ---- red box: Iron Man
 'r1-cap':['nar',"The red box burst open, and something BIG is coming out!"],
 'r2-cap':['nar',"And out flew... IRON MAN!"],
 'r2-hero':['ironman',"Hi, {name}! Thumbs up! Do you want to be my partner for a high-flying mission?"],
 'r3-cap':['nar',"But oh no... the magic Golden Crystal is missing!"],
 'r3-hero':['ironman',"We need the Golden Crystal to power our missions. Will you help me find it, {name}?"],
 // ---- blue box: Spider-Man
 'b1-cap':['nar',"The blue box burst open, and someone is stepping out!"],
 'b2-cap':['nar',"And out swung... SPIDER-MAN!"],
 'b2-hero':['spidey',"Hey, {name}! Do you want to swing into a super mission with me?"],
 'b3-cap':['nar',"But oh no... the magic Golden Crystal is missing!"],
 'b3-hero':['spidey',"We need the Golden Crystal to power our missions. Will you help me find it, {name}?"],
 // ---- super suit
 'suit-ask':['nar',"Every hero needs a super suit! Choose yours, {name}!"],
 'suit-red':['nar',"Wow, the red suit! You look super, {name}! Now let's go find the Golden Crystal!"],
 'suit-blue':['nar',"Wow, the blue suit! You look super, {name}! Now let's go find the Golden Crystal!"],
 'suit-green':['nar',"Wow, the green suit! You look super, {name}! Now let's go find the Golden Crystal!"],
 // ---- adventure map
 'map-hello':['nar',"Here is your adventure map, {name}! Tap the glowing level to start."],
 'map-next':['nar',"Level complete! Let's walk to the next level!"],
 'map-exit':['nar',"Tap the glowing level when you're ready, {name}!"],
 'lvl-1':['nar',"Level 1: The Magic Boxes. You opened a magic box and found your superhero!"],
 'lvl-2-green':['nar',"Level 2: The Green Portal. A magic portal opened and Hulk came to meet you!"],
 'lvl-2-red':['nar',"Level 2: The Red Portal. A magic portal opened and Iron Man flew in to meet you!"],
 'lvl-2-blue':['nar',"Level 2: The Blue Portal. A magic portal opened and Spider-Man swung in to meet you!"],
 'lvl-3':['nar',"Level 3: The Golden Crystal. The missing Golden Crystal is hidden at the end of the maze. Can you find it?"],
 'lvl-4':['nar',"Level 4: The Robot Bridge. Bolt-Bot hid a magic gem under a cup. Can you find it?"],
 'lvl-5':['nar',"Level 5: The Crystal Cave. Find the matching crystal cards!"],
 'lvl-6':['nar',"Level 6: The Golden Gem. Save the animals stuck on the rooftops!"],
 'lvl-7':['nar',"Level 7: The Space Mission. Fly your spaceship and stop the aliens!"],
 'lvl-8':['nar',"Level 8: The Birthday Cake. A very special cake is waiting for you!"],
 'lvl-9':['nar',"Level 9: The Hero Party. The biggest surprise of all is hiding in here!"],
 'lvl-mystery':['nar',"A mysterious surprise is waiting here. It opens soon!"],
 'lvl-locked':['nar',"Locked! Finish the glowing level first to unlock this one."],
 'lvl-other':['nar',"This road belongs to a different hero. Go back to the magic boxes to try it!"],
 // ---- level 3: maze + crystal + powers
 'maze-intro':['nar',"The missing Golden Crystal is hidden at the end of this maze! Tap the yellow arrows, or swipe, to help {name} find it. Grab the stars on the way!"],
 'maze-hint':['nar',"Follow the glowing dots!"],
 'maze-crystal':['nar',"You found the Golden Crystal, {name}! It is glowing with super power!"],
 'powers-ask':['nar',"The Golden Crystal can give you one super power! Flying, super strength, or super speed. Tap the one you want, {name}!"],
 'power-fly':['nar',"You've got the power of flying, {name}!"],
 'power-strength':['nar',"You've got super strength, {name}!"],
 'power-speed':['nar',"You've got super speed, {name}!"],
 'maze-win':['nar',"You did it, {name}! You found the Golden Crystal and got your very own super power!"],
 // ---- level 4: cups, then wires
 'cups-intro':['nar',"Bolt-Bot the robot hid your magic gem under one of the cups! Watch carefully, then tap the cup with the gem."],
 'cups-watch':['nar',"Watch the gem!"],
 'cups-where':['nar',"Where is the gem? Tap a cup!"],
 'cups-yes':['nar',"You found it! Super eyes!"],
 'cups-no':['nar',"Oops! It was over here. Let's try again!"],
 'cups-round2':['nar',"Round two! The cups will move faster!"],
 'cups-round3':['nar',"Last round! Now there are four cups. You can do it!"],
 'cups-hint':['nar',"Keep your eyes on the glowing cup!"],
 'cups-win':['nar',"You did it, {name}! You found the gem every time! But oh no, Bolt-Bot's wires got all mixed up from the shuffling. Let's fix him!"],
 'wires-intro':['nar',"Bolt-Bot's wires got all mixed up! Drag each plug to the socket with the same colour and shape to fix him, {name}!"],
 'wires-hint':['nar',"Drag the glowing plug along the dotted line to the matching socket."],
 'wires-oops':['nar',"Almost! Match the same colour and shape. Look, the right one is glowing!"],
 'wires-win':['nar',"You did it, {name}! Bolt-Bot is fixed and happy now. He wants to be your friend!"],
 // ---- level 5: memory
 'mem-intro':['nar',"Look carefully at the magic cards and remember them, {name}! Then find the matching pairs."],
 'mem-mate':['nar',"Psst! The matching card is glowing. Tap it!"],
 'mem-peek':['nar',"Here is a secret peek! Remember these two."],
 'mem-win':['nar',"You did it, {name}! You found every matching pair. What a super memory!"],
 // ---- level 6: rescue
 'res-intro':['nar',"Help! Animals are stuck on the rooftops. Tap each one so {name} can fly up and save them!"],
 'res-hint':['nar',"Tap the animal under the yellow arrow!"],
 'res-gem':['nar',"You saved everyone! Now catch the Golden Gem!"],
 'res-win':['nar',"You did it, {name}! You saved all the animals and won the Golden Gem!"],
 // ---- level 7: space mission
 'space-intro':['nar',"Aliens and space rocks are heading for Hero City! Move your spaceship with the arrows. It fires all by itself!"],
 'space-wave2':['nar',"Here come the space rocks!"],
 'space-wave3':['nar',"Watch out! The big alien ship is here! Keep shooting!"],
 'space-hint':['nar',"Move your ship under the aliens to hit them!"],
 'space-home':['nar',"Mission complete! {name} flew back to the Hero Lab!"],
 'space-win':['nar',"You did it, {name}! You saved Hero City from the aliens!"],
 // ---- level 8: birthday cake
 'cake-intro':['nar',"Happy birthday, {name}! Tap each candle to blow it out, then make a wish!"],
 'cake-hint':['nar',"Tap a candle with a flame to blow it out!"],
 'cake-win':['nar',"You did it, {name}! All the candles are out. Happy birthday, super hero!"],
 // ---- level 9: treasure chest
 'chest-intro':['nar',"This is the treasure chest! Tap it three times to open the magic lock!"],
 'chest-hint':['nar',"Tap the treasure chest to open it!"],
 'chest-win':['nar',"You did it, {name}! You finished the whole Hero Adventure! Happy birthday from all your super hero friends!"],
 // ---- heroes cheering (played after each win)
 'cheer-green':['hulk',"Hulk is so proud of you, {name}!"],
 'cheer-red':['ironman',"Great job, partner! That was awesome!"],
 'cheer-blue':['spidey',"Amazing, {name}! You're a real super hero!"]
};
// Every line has a studio recording at vo/<ID>.mp3 (Magnific / ElevenLabs voices, recorded with the name "Asser").
const RECORDED=new Set(Object.keys(L));
// One reusable audio element, unlocked on the first tap, so phones keep playing lines that start after a timer.
const player=new Audio();player.preload='auto';
const SILENT='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA/+M4wAAAAAAAAAAAAEluZm8AAAAPAAAABQAAAkAAgICAgICAgICAgICAgICAgICAgKCgoKCgoKCgoKCgoKCgoKCgoKCgwMDAwMDAwMDAwMDAwMDAwMDAwMDg4ODg4ODg4ODg4ODg4ODg4ODg4P//////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEUAAAAAAAAAJAvfcVLgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+MYxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxDsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxLEAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
let unlocked=false;
function unlock(){if(unlocked)return;unlocked=true;try{player.src=SILENT;const p=player.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
['pointerdown','touchend','keydown','click'].forEach(ev=>addEventListener(ev,unlock,true));
const cache={};function warm(id){if(cache[id]||!RECORDED.has(id))return;const a=new Audio();a.preload='auto';a.src='vo/'+id+'.mp3';cache[id]=a}

let voices=[],picked={};
const MALE=/(daniel|arthur|oliver|george|ryan|guy|thomas|aaron|alex\b|fred|rishi|david|mark|james|tom\b|gordon|lee\b|reed|eddy|rocko|ralph|junior|male|christopher|eric|roger|brian|andrew|william|liam)/i;
const FEMALE=/(samantha|victoria|karen|moira|tessa|fiona|veena|zira|susan|female|kate|serena|allison|ava\b|nicky|catherine|martha|sandy|shelley|flo\b|grandma|kathy|princess|jenny|aria|emma|libby|sonia|natasha|zoe|joanna|salli|kimberly|ivy|amy\b|olivia|hazel|heera)/i;
function load(){try{voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));picked={}}catch(e){voices=[]}}
if('speechSynthesis' in window){load();try{speechSynthesis.onvoiceschanged=load}catch(e){}}
function choose(kind){
  if(picked[kind]!==undefined)return picked[kind];
  const males=voices.filter(v=>MALE.test(v.name)&&!FEMALE.test(v.name)),neutral=voices.filter(v=>!FEMALE.test(v.name));
  const pref={nar:/(daniel|arthur|oliver|george|ryan|uk english male|guy|christopher)/i,hulk:/(fred|rocko|ralph|eddy|reed|tom\b|aaron|david)/i,ironman:/(alex\b|aaron|guy|andrew|thomas|david|mark)/i,spidey:/(rishi|junior|eric|liam|aaron|alex\b)/i,asser:/(junior|rishi|eric)/i}[kind];
  let v=males.find(x=>pref&&pref.test(x.name))||null;
  if(!v){const pool=males.length?males:neutral;const order=['nar','hulk','ironman','spidey','asser'];v=pool[order.indexOf(kind)%Math.max(1,pool.length)]||pool[0]||null}
  if(kind!=='nar'&&v&&picked.nar&&v===picked.nar){const alt=(males.length?males:neutral).find(x=>x!==picked.nar);if(alt)v=alt}
  return picked[kind]=v;
}
const TONE={nar:{p:1,r:.93},asser:{p:1.5,r:1.02},hulk:{p:.55,r:.84},ironman:{p:.9,r:1},spidey:{p:1.2,r:1.08}};
let queue=[],playing=null,audio=null,gen=0,curRes=null;
function text(id,vars){const l=L[id];if(!l)return id;return l[1].replace(/\{(\w+)\}/g,(m,k)=>(vars&&vars[k]!=null)?vars[k]:m)}
function stop(){gen++;queue=[];try{speechSynthesis.cancel()}catch(e){}try{player.pause()}catch(e){}audio=null;if(curRes){const r=curRes;curRes=null;r()}}
function useRec(id){return RECORDED.has(id)&&!!L[id]}
function tts(id,vars,spk,res){return res(); // robot (browser) voice switched off: every line has a studio recording

  if(!('speechSynthesis' in window))return res();
  try{const u=new SpeechSynthesisUtterance(text(id,vars).replace(/\s+/g,' ').trim());const v=choose(spk),t=TONE[spk]||TONE.nar;
    if(v)u.voice=v;u.lang=(v&&v.lang)||'en-US';u.pitch=t.p;u.rate=t.r;u.onend=u.onerror=()=>res();speechSynthesis.speak(u);
    setTimeout(res,Math.max(2500,u.text.length*95))}catch(e){res()}}
function playOne(id,vars,my){return new Promise(res0=>{
  let done=false;const res=()=>{if(done)return;done=true;if(curRes===res)curRes=null;res0()};
  if(my!==gen)return res();curRes=res;const l=L[id];const spk=l?l[0]:'nar';
  if(useRec(id)){
    audio=player;let failed=false;
    const fail=()=>{if(failed||done||my!==gen)return;failed=true;try{player.pause()}catch(e){}tts(id,vars,spk,res)};
    player.onended=()=>res();player.onerror=fail;
    try{player.src='vo/'+id+'.mp3';player.currentTime=0;const p=player.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='AbortError')return;fail()})}catch(e){fail()}
    setTimeout(()=>{if(!done&&!failed&&my===gen&&player.paused)res()},15000);
    return}
  tts(id,vars,spk,res)
})}
async function say(ids,vars,on){stop();const my=gen;ids=[].concat(ids);ids.slice(1).forEach(warm);for(const id of ids){if(my!==gen)return;if(on&&!on())return;await playOne(id,vars,my);await new Promise(r=>setTimeout(r,180))}}
window.VOICE={say,stop,text,warm,_p:player,lines:L,speaker:id=>L[id]&&L[id][0]};
})();
