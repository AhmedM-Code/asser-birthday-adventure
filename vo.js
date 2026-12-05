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
/* Lines play through Web Audio: once the first tap unlocks it, every later line can start on a timer,
   in Safari, in a home-screen app on iPhone/iPad, and on Android. An <audio> element is the fallback. */
const SILENT='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA/+M4wAAAAAAAAAAAAEluZm8AAAAPAAAABQAAAkAAgICAgICAgICAgICAgICAgICAgKCgoKCgoKCgoKCgoKCgoKCgoKCgwMDAwMDAwMDAwMDAwMDAwMDAwMDg4ODg4ODg4ODg4ODg4ODg4ODg4P//////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEUAAAAAAAAAJAvfcVLgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+MYxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxDsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxLEAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
const isIOS=/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function AC(){try{if(!window.__AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;window.__AC=new C()}return window.__AC}catch(e){return null}}
let htmlUnlocked=false,keepAlive=null;
const DBG=/[?&]debug/.test(location.search);let dbgBox=null;const dbgLines=[];
function dbg(m){if(!DBG)return;dbgLines.push(m);if(dbgLines.length>7)dbgLines.shift();
  if(!dbgBox){dbgBox=document.createElement('pre');dbgBox.style.cssText='position:fixed;left:6px;top:6px;z-index:99999;margin:0;padding:6px 8px;max-width:70vw;background:rgba(0,0,0,.78);color:#7CFC8A;font:11px/1.35 monospace;border-radius:6px;pointer-events:none;white-space:pre-wrap';(document.querySelector('.player')||document.documentElement).appendChild(dbgBox)}
  const a=window.__AC;dbgBox.textContent='sound engine: '+(a?a.state:'none')+'  |  voices from: '+(VBASE||'main folder')+'\n'+dbgLines.join('\n')}
function unlock(e){
  // iPhone/iPad: play even with the ring/silent switch on (set before any sound starts)
  try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(err){}
  const a=AC();
  if(a){if(a.state!=='running'){try{const p=a.resume();if(p&&p.then)p.then(()=>dbg('engine started on '+(e&&e.type)),err=>dbg('engine blocked: '+err))}catch(err){}}
    try{const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(err){}}
  if(htmlUnlocked)return;htmlUnlocked=true;
  if(isIOS&&!navigator.audioSession){try{keepAlive=new Audio(SILENT);keepAlive.loop=true;keepAlive.setAttribute('playsinline','');const p=keepAlive.play();if(p&&p.catch)p.catch(()=>{})}catch(err){}}
  try{player.src=SILENT;const p=player.play();if(p&&p.catch)p.catch(()=>{})}catch(err){}
}
['touchend','click','keydown'].forEach(ev=>addEventListener(ev,unlock,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{const a=window.__AC;if(!document.hidden&&a&&a.state!=='running'){try{a.resume()}catch(e){}}});
const player=new Audio();player.preload='auto';
const bufs={},loading={};let VBASE='vo/';
function loadBuf(id){
  if(bufs[id])return Promise.resolve(bufs[id]);if(loading[id])return loading[id];
  const a=AC();if(!a||!window.fetch)return Promise.reject(new Error('no web audio'));
  // voice files normally live in a "vo" folder; if they were uploaded next to index.html instead, use them from there
  const get=base=>fetch(base+id+'.mp3').then(r=>{if(!r.ok)throw new Error(r.status);VBASE=base;return r.arrayBuffer()});
  loading[id]=get(VBASE).catch(e=>{const alt=VBASE==='vo/'?'':'vo/';return get(alt)})
    .then(b=>new Promise((res,rej)=>{const p=a.decodeAudioData(b,res,rej);if(p&&p.catch)p.catch(rej)}))
    .then(buf=>{bufs[id]=buf;return buf}).catch(e=>{delete loading[id];dbg('could not load '+id+': '+(e&&e.message||e));throw e});
  return loading[id]}
function warm(id){if(RECORDED.has(id))loadBuf(id).catch(()=>{})}
let gen=0,curRes=null,src=null;
function text(id,vars){const l=L[id];if(!l)return id;return l[1].replace(/\{(\w+)\}/g,(m,k)=>(vars&&vars[k]!=null)?vars[k]:m)}
function stop(){gen++;if(src){try{src.onended=null;src.stop()}catch(e){}src=null}try{player.pause()}catch(e){}if(curRes){const r=curRes;curRes=null;r()}}
function viaElement(id,my,res){
  player.onended=()=>res();player.onerror=()=>res();
  try{player.src=VBASE+id+'.mp3';player.currentTime=0;const p=player.play();if(p&&p.catch)p.catch(e=>{if(!(e&&e.name==='AbortError'))res()})}catch(e){res()}
  setTimeout(()=>{if(my===gen&&player.paused)res()},15000)}
function playOne(id,vars,my){return new Promise(res0=>{
  let done=false;const res=()=>{if(done)return;done=true;if(curRes===res)curRes=null;res0()};
  if(my!==gen||!RECORDED.has(id))return res();curRes=res;dbg('line '+id);
  loadBuf(id).then(buf=>{
    if(done||my!==gen)return res();
    const a=AC();if(a.state!=='running'){try{a.resume()}catch(e){}}
    const s=a.createBufferSource();s.buffer=buf;s.connect(a.destination);s.onended=()=>{if(src===s)src=null;res()};
    src=s;s.start(0);dbg('playing '+id+' ('+buf.duration.toFixed(1)+'s)');setTimeout(res,(buf.duration+2)*1000);
  }).catch(()=>{if(!done&&my===gen)viaElement(id,my,res)});
})}
async function say(ids,vars,on){stop();const my=gen;ids=[].concat(ids);ids.forEach(warm);for(const id of ids){if(my!==gen)return;if(on&&!on())return;await playOne(id,vars,my);await new Promise(r=>setTimeout(r,180))}}
window.VOICE={say,stop,text,warm,dbg,_p:player,lines:L,speaker:id=>L[id]&&L[id][0]};
})();
