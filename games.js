/* Asser's Hero Adventure — mini games (levels 3–6).
   Each game: make(api) -> {hint(auto), destroy(), _auto()} ; api.win() when finished. */
(function(){
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const BULB='<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="#fff"/><path d="M9.5 18.5h5M10.5 21h3"/></svg>';
const ARROW=d=>`<svg viewBox="0 0 24 24"><path d="${{u:'M12 4 4 15h16z',d:'M12 20 4 9h16z',l:'M4 12 15 4v16z',r:'M20 12 9 4v16z'}[d]}" fill="#111"/></svg>`;
const SHAPE={star:'M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z',heart:'M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z',bolt:'M13 2 4 14h6l-1 8 9-12h-6z',moon:'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z'};
const shapeSVG=(s,f)=>`<svg viewBox="0 0 24 24"><path d="${SHAPE[s]}" fill="${f||'#111'}"/></svg>`;
function sparkles(host,x,y,n,colors){for(let i=0;i<(n||14);i++){const s=el('span','sparkle'),a=Math.random()*Math.PI*2,r=30+Math.random()*70;
  s.style.cssText=`left:${x}px;top:${y}px;--z:${8+Math.random()*14}px;--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px;--c:${pick(colors||['#ffd23f','#fff','#ff8fd1','#6ff7ff'])}`;host.appendChild(s);setTimeout(()=>s.remove(),1000)}}
const center=(e,host)=>{const a=e.getBoundingClientRect(),b=host.getBoundingClientRect();return[a.left-b.left+a.width/2,a.top-b.top+a.height/2]};

/* ======================= shell ======================= */
let cur=null;
function open(n,ctx,defOverride){
  close();const def=defOverride||GAMES[n];if(!def)return false;
  const root=el('div','game g-'+def.id);root.style.setProperty('--hc',ctx.hc);
  root.innerHTML=`<div class="gbg"></div><div class="gtop"><div class="gtitle"><b>${def.title(ctx)}</b><span class="gsub"></span></div></div>
    <button class="gback" aria-label="Back to the map"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>Map</button>
    <button class="ghint" aria-label="Show me a hint">${BULB}</button><button class="gskip" aria-label="Skip this level"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l6 6-6 6M13 6l6 6-6 6"/></svg></button><div class="garea"></div><div class="gtip" aria-live="polite"></div>`;
  ctx.stage.appendChild(root);ctx.stage.classList.add('game-on');
  let idleT=0,dead=false;const hb=root.querySelector('.ghint');
  const api={ctx,root,area:root.querySelector('.garea'),
    tip(t){const g=root.querySelector('.gtip');g.textContent=t;g.classList.remove('on');void g.offsetWidth;g.classList.add('on')},
    say(id){api.tip(window.VOICE?VOICE.text(id,{name:ctx.name}):id);ctx.vo(id)},
    sub(t){root.querySelector('.gsub').textContent=t},
    poke(){clearTimeout(idleT);hb.classList.remove('glow');if(!dead)idleT=setTimeout(()=>{if(dead)return;hb.classList.add('glow');inst.hint(true)},def.idle||9000)},
    get dead(){return dead},
    win(){if(dead)return;dead=true;clearTimeout(idleT);hb.classList.remove('glow');setTimeout(()=>celebrate(root,ctx,n,def),def.winDelay||1100)}
  };
  const inst=def.make(api);
  hb.onclick=()=>{ctx.sfx.tone(880,0,.12,'sine',.08);api.poke();inst.hint(false)};
  root.querySelector('.gback').onclick=()=>{close();ctx.onExit()};
  root.querySelector('.gskip').onclick=()=>{if(dead&&root.querySelector('.gwin'))return;close();ctx.onWin(n)};
  cur={n,inst,stop(){dead=true;clearTimeout(idleT);try{inst.destroy&&inst.destroy()}catch(e){}root.remove();ctx.stage.classList.remove('game-on')}};
  setTimeout(()=>{if(!dead){api.say(def.introId);api.poke()}},450);
  return true;
}
function close(){if(cur){cur.stop();cur=null}}
const POWERS=[{k:'fly',name:'Flying',say:'the power of FLYING',c:'#5ab8ff'},{k:'strength',name:'Super Strength',say:'SUPER STRENGTH',c:'#2fe07a'},{k:'speed',name:'Super Speed',say:'SUPER SPEED',c:'#ffd23f'}];
function showPowers(root,ctx,done){
  const w=el('div','gpow',`<p class="pcap">The Golden Crystal can give you ONE super power! Which one do you want, ${ctx.name}?</p><div class="pcards">${POWERS.map((p,i)=>`<button class="pcard" data-k="${p.k}" style="--pc:${p.c};--d:${-i*.6}s" aria-label="${p.name}"><video src="pw-${p.k}-loop.mp4" poster="pw-${p.k}.jpg" muted loop playsinline autoplay preload="auto"></video><b>${p.name}</b></button>`).join('')}</div>`);
  root.appendChild(w);ctx.sfx.fanfareSmall();
  w.querySelectorAll('video').forEach(v=>{v.muted=true;const pr=v.play&&v.play();if(pr&&pr.catch)pr.catch(()=>{})});
  setTimeout(()=>ctx.vo('powers-ask'),400);
  w.querySelector('.pcards').addEventListener('click',e=>{const b=e.target.closest('.pcard');if(!b||w.dataset.picked)return;w.dataset.picked=1;
    const p=POWERS.find(x=>x.k===b.dataset.k);b.classList.add('sel');w.classList.add('picked');ctx.sfx.chime();ctx.stopVo&&ctx.stopVo();
    ctx.powerName=p.say;if(ctx.onPower)ctx.onPower(p.k);setTimeout(()=>playPower(w,ctx,p,done),1100)});
}
function playPower(w,ctx,p,done){
  w.querySelectorAll('.pcard video').forEach(v=>v.pause());
  const v=el('div','gpv',`<video src="pw-${p.k}.mp4" playsinline preload="auto"></video><button class="gskip">Skip <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><div class="gpend"><div class="gwbox"><h3>You've got ${p.say}!</h3><p>Amazing, ${ctx.name}! Now you are a real super hero.</p><button class="cbtn">Awesome!</button></div></div>`);
  w.appendChild(v);const vid=v.querySelector('video');vid.muted=ctx.muted?ctx.muted():false;let ended=false;
  const end=()=>{if(ended)return;ended=true;v.classList.add('ended');ctx.sfx.fanfareSmall();setTimeout(()=>ctx.vo('power-'+p.k),300)};
  vid.addEventListener('ended',end);const pr=vid.play();if(pr&&pr.catch)pr.catch(()=>{vid.muted=true;vid.play().catch(end)});
  v.querySelector('.gskip').onclick=()=>{vid.pause();end()};
  v.querySelector('.gpend .cbtn').onclick=()=>{w.remove();done()};
}
function celebrate(root,ctx,n,def){
  def=def||GAMES[n];const rv=def.reveal&&def.reveal(ctx);
  if(rv&&!root.dataset.revealed){root.dataset.revealed=1;ctx.sfx.fanfare();
    const r=el('div','grev',`<img src="${rv.img}" alt=""><span class="grglow"></span><p class="cap">${VOICE.text(rv.capId,{name:ctx.name})}</p><button class="cbtn grnext">Hooray!</button>`);root.appendChild(r);
    setTimeout(()=>{const b=root.getBoundingClientRect();sparkles(r,b.width*.58,b.height*.22,28,['#ffd23f','#fff6c2','#fff'])},500);
    setTimeout(()=>ctx.vo(rv.capId),400);
    let done=false;const go=()=>{if(done)return;done=true;r.classList.add('out');setTimeout(()=>{r.remove();celebrate(root,ctx,n,def)},450)};
    r.querySelector('.grnext').onclick=go;setTimeout(go,12000);return}
  if(def.powers&&!root.dataset.powered){root.dataset.powered=1;showPowers(root,ctx,()=>celebrate(root,ctx,n,def));return}
  ctx.sfx.fanfare();
  const w=el('div','gwin',`<div class="conf"></div><img class="gwav" src="${ctx.asser||'asser.webp'}" alt=""><div class="gwbox"><div class="gstars"><i></i><i></i><i></i></div><h3>You did it, ${ctx.name}!</h3><p>${VOICE.text(def.winId,{name:ctx.name}).replace(/^You did it, [^!]+! /,'')}</p><button class="cbtn gnext">${def.then?def.nextLabel:'Back to the map'}</button></div>`);
  const cf=w.querySelector('.conf'),cols=['#ffd23f','#ff4757','#3b8cff','#2fe07a','#ff8fd1','#fff'];let h='';
  for(let i=0;i<70;i++)h+=`<i style="--x:${Math.random()*100}%;--w:${6+Math.random()*10}px;--c:${pick(cols)};--t:${2.2+Math.random()*2.5}s;--d:-${(Math.random()*4).toFixed(2)}s;--r:${Math.random()>.5?'':'-'}${360+Math.random()*540}deg"></i>`;
  cf.innerHTML=h;root.appendChild(w);
  setTimeout(()=>ctx.vo([def.winId,'cheer-'+ctx.hero]),500);
  w.querySelector('.gnext').onclick=()=>{if(def.then){open(n,ctx,def.then)}else{close();ctx.onWin(n)}};
}

/* ======================= level 3: maze ======================= */
const CRYS='<svg viewBox="0 0 60 90"><path d="M30 2 54 28 44 80 30 88 16 80 6 28z" fill="#ffd23f" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="M30 2v86M6 28h48M16 80l14-52 14 52" fill="none" stroke="#c98a0a" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 14 12 28h12z" fill="#fff6c2"/></svg>';
const MAZE={id:'maze',idle:8000,
  title:()=>'Find the Golden Crystal!',
  introId:'maze-intro',winId:'maze-win',
  winText:c=>`You found the missing Golden Crystal and got ${c.powerName||'a super power'}! ${c.heroName} is so proud of you.`,
  powers:true,
  reveal:c=>({img:`p4-crystal-${c.suit||'blue'}.jpg`,capId:'maze-crystal'}),
  make(api){
    const {area,ctx}=api,C=11,R=6,N=C*R,D={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},OPP={n:'s',s:'n',e:'w',w:'e'};
    // perfect maze, then knock out a few walls so there are fewer dead ends
    const W=Array.from({length:N},()=>({n:1,e:1,s:1,w:1})),seen=Array(N).fill(0),stk=[0];seen[0]=1;
    while(stk.length){const c=stk[stk.length-1],x=c%C,y=(c/C)|0,nb=[];
      if(y>0&&!seen[c-C])nb.push(['n',c-C]);if(x<C-1&&!seen[c+1])nb.push(['e',c+1]);if(y<R-1&&!seen[c+C])nb.push(['s',c+C]);if(x>0&&!seen[c-1])nb.push(['w',c-1]);
      if(!nb.length){stk.pop();continue}const [d,o]=pick(nb);W[c][d]=0;W[o][OPP[d]]=0;seen[o]=1;stk.push(o)}
    for(let k=0;k<3;k++){const c=Math.floor(Math.random()*N),x=c%C,y=(c/C)|0,opts=[];if(x<C-1&&W[c].e)opts.push(['e',c+1]);if(y<R-1&&W[c].s)opts.push(['s',c+C]);if(opts.length){const [d,o]=pick(opts);W[c][d]=0;W[o][OPP[d]]=0}}
    const goal=N-1;let me=0,moving=false;
    const bfs=(a,b)=>{const prev=Array(N).fill(-1),q=[a];prev[a]=a;while(q.length){const c=q.shift();if(c===b)break;const x=c%C,y=(c/C)|0;
      for(const d in D)if(!W[c][d]){const o=(y+D[d][1])*C+x+D[d][0];if(prev[o]<0){prev[o]=c;q.push(o)}}}
      const p=[];let c=b;while(c!==a){p.unshift(c);c=prev[c]}return p};
    const sol=bfs(0,goal),stars=new Set([sol[Math.floor(sol.length*.25)],sol[Math.floor(sol.length*.5)],sol[Math.floor(sol.length*.75)]]);let got=0;
    const mz=el('div','mz'),dp=el('div','dpad');area.append(mz,dp);
    dp.innerHTML=['u','l','r','d'].map(d=>`<button class="${d}" data-d="${d}" aria-label="Move ${{u:'up',d:'down',l:'left',r:'right'}[d]}">${ARROW(d)}</button>`).join('')+`<span class="c"><img src="${ctx.asser}" alt=""></span>`;
    const meEl=el('img','me');meEl.src=ctx.asser;meEl.alt='Asser';
    const gEl=el('span','goal crys');gEl.innerHTML=CRYS;gEl.setAttribute('aria-label','The Golden Crystal');
    const starEls={};let cs=40,ox=0,oy=0;
    const cx=c=>ox+(c%C+.5)*cs,cy=c=>oy+(((c/C)|0)+.5)*cs;
    function layout(){
      const w=area.clientWidth,h=area.clientHeight,b=parseFloat(getComputedStyle(dp).getPropertyValue('--b'))||Math.max(40,Math.min(84,h*.1)),bb=dp.querySelector('button').offsetWidth||b,dw=bb*3+8;
      cs=Math.floor(Math.min((w-dw-w*.08)/C,(h*.96)/R));const mw=cs*C,mh=cs*R;
      const left=Math.max(8,(w-dw-mw)/2.2);mz.style.cssText=`left:${left}px;top:${(h-mh)/2}px;width:${mw}px;height:${mh}px;--cs:${cs}px`;ox=0;oy=0;
      dp.style.left=(left+mw+Math.max(12,(w-left-mw-dw)/2))+'px';dp.style.top=((h-bb*3-8)/2)+'px';
      const t=cs*.2,t2=cs*.11;let s=`<svg viewBox="0 0 ${mw} ${mh}"><rect class="floor" x="0" y="0" width="${mw}" height="${mh}" rx="${cs*.25}"/>`;let L='';
      for(let c=0;c<N;c++){const x=(c%C)*cs,y=((c/C)|0)*cs;
        if(W[c].n)L+=`M${x} ${y}H${x+cs}`;if(W[c].w)L+=`M${x} ${y}V${y+cs}`;if(W[c].e&&(c%C===C-1||1))L+=`M${x+cs} ${y}V${y+cs}`;if(W[c].s)L+=`M${x} ${y+cs}H${x+cs}`}
      s+=`<path class="wall" d="${L}" stroke-width="${t}"/><path class="wall2" d="${L}" stroke-width="${t2}"/></svg>`;
      mz.innerHTML=s;mz.append(gEl,meEl);
      for(const c of stars)if(!starEls[c]||!starEls[c].got){const e=starEls[c]?.e||el('span','star');starEls[c]={e,got:false};e.style.left=cx(c)+'px';e.style.top=cy(c)+'px';mz.appendChild(e)}
      gEl.style.left=cx(goal)+'px';gEl.style.top=cy(goal)+'px';meEl.style.setProperty('--dur','0s');meEl.style.left=cx(me)+'px';meEl.style.top=(cy(me)+cs*.35)+'px';
    }
    const ro=new ResizeObserver(layout);ro.observe(area);layout();
    function openings(c){return ['n','e','s','w'].filter(d=>!W[c][d])}
    function move(dir){
      if(moving||api.dead)return;api.poke();const d={u:'n',d:'s',l:'w',r:'e'}[dir]||dir;
      if(W[me][d]){meEl.classList.remove('bump');void meEl.offsetWidth;meEl.classList.add('bump');ctx.sfx.tone(160,0,.12,'square',.05);if(Math.random()<.35)api.tip('Oops, a wall! Try another way.');return}
      const path=[];let c=me;
      do{c=c+D[d][0]+D[d][1]*C;path.push(c)}while(!W[c][d]&&openings(c).length===2&&!stars.has(c)&&c!==goal);
      moving=true;const dur=.16*path.length;meEl.style.setProperty('--dur',dur+'s');meEl.style.left=cx(c)+'px';meEl.style.top=(cy(c)+cs*.35)+'px';
      path.forEach((p,i)=>setTimeout(()=>{ctx.sfx.tone(500+i*30,0,.06,'triangle',.04);
        if(stars.has(p)&&!starEls[p].got){starEls[p].got=true;starEls[p].e.classList.add('got');got++;api.sub(`Stars: ${got} / 3`);ctx.sfx.chime();sparkles(mz,cx(p),cy(p),12)}},i*160));
      setTimeout(()=>{me=c;moving=false;if(me===goal){gEl.style.animation='none';gEl.classList.add('pop');sparkles(mz,cx(goal),cy(goal),24,['#ffd23f','#fff',getComputedStyle(api.root).getPropertyValue('--hc')]);api.win()}},dur*1000+40);
    }
    dp.addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(b)move(b.dataset.d)});
    let sx=0,sy=0,down=false;
    mz.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;sy=e.clientY});
    mz.addEventListener('pointerup',e=>{if(!down)return;down=false;let dx=e.clientX-sx,dy=e.clientY-sy;
      if(Math.hypot(dx,dy)<24){const r=mz.getBoundingClientRect();dx=e.clientX-r.left-cx(me);dy=e.clientY-r.top-cy(me);if(Math.hypot(dx,dy)<cs*.4)return}
      move(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'))});
    const key=e=>{const d={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(d){e.preventDefault();move(d)}};
    document.addEventListener('keydown',key);
    api.sub('Stars: 0 / 3');
    return{
      hint(auto){const p=bfs(me,goal).slice(0,6);p.forEach((c,i)=>{const f=el('span','fp');f.style.cssText=`left:${cx(c)}px;top:${cy(c)}px;--d:${i*.18}s`;mz.appendChild(f);setTimeout(()=>f.remove(),4200)});
        const first=p[0],dd=first===me+1?'right':first===me-1?'left':first<me?'up':'down';
        api.say('maze-hint');
        const b=dp.querySelector(`[data-d="${dd[0]}"]`);if(b){b.classList.add('pop');setTimeout(()=>b.classList.remove('pop'),400)}},
      destroy(){ro.disconnect();document.removeEventListener('keydown',key)},
      _auto(){const step=()=>{if(api.dead)return;if(moving)return setTimeout(step,120);const p=bfs(me,goal)[0];if(p==null)return;const d=p===me+1?'e':p===me-1?'w':p<me?'n':'s';move(d);setTimeout(step,200)};step()}
    };
  }};

/* ======================= level 4: robot wires ======================= */
const WIRES={id:'wires',idle:8000,
  title:()=>'Fix the Robot!',
  introId:'wires-intro',winId:'wires-win',
  winText:()=>'The robot is powered up and the bridge is fixed!',
  make(api){
    const {area,ctx}=api;
    const P=[{c:'#ff4757',n:'red',s:'star'},{c:'#3b8cff',n:'blue',s:'heart'},{c:'#ffd23f',n:'yellow',s:'bolt'},{c:'#2fe07a',n:'green',s:'moon'}];
    let order;do{order=shuffle([0,1,2,3])}while(order.every((v,i)=>v===i));
    const wr=el('div','wr');area.appendChild(wr);
    wr.innerHTML=`<svg class="robot" viewBox="0 0 200 262" aria-label="A sleepy robot"><line x1="100" y1="40" x2="100" y2="14" stroke="#111" stroke-width="6"/><circle class="ant" cx="100" cy="13" r="10" fill="#6b7390" stroke="#111" stroke-width="5"/>
      <rect x="18" y="70" width="20" height="34" rx="8" fill="#9aa6c2" stroke="#111" stroke-width="5"/><rect x="162" y="70" width="20" height="34" rx="8" fill="#9aa6c2" stroke="#111" stroke-width="5"/>
      <rect x="35" y="38" width="130" height="94" rx="28" fill="#dfe6f5" stroke="#111" stroke-width="6"/><rect x="52" y="54" width="96" height="62" rx="16" fill="#1b2340" stroke="#111" stroke-width="4"/>
      <circle class="eye l" cx="80" cy="80" r="11"/><circle class="eye r" cx="120" cy="80" r="11"/><path class="flat" d="M86 101h28" stroke="#6b7390" stroke-width="5" stroke-linecap="round"/><path class="smile" d="M82 97q18 15 36 0" fill="none" stroke="#6ff7ff" stroke-width="5" stroke-linecap="round"/>
      <rect x="18" y="150" width="34" height="18" rx="9" fill="#9aa6c2" stroke="#111" stroke-width="5"/><rect x="148" y="150" width="34" height="18" rx="9" fill="#9aa6c2" stroke="#111" stroke-width="5"/>
      <rect x="48" y="136" width="104" height="86" rx="24" fill="#dfe6f5" stroke="#111" stroke-width="6"/><path class="heart" d="M100 200s-20-12-20-26a10 10 0 0 1 20-4 10 10 0 0 1 20 4c0 14-20 26-20 26z" fill="#6b7390" stroke="#111" stroke-width="4"/>
      <rect x="58" y="222" width="32" height="30" rx="9" fill="#9aa6c2" stroke="#111" stroke-width="5"/><rect x="110" y="222" width="32" height="30" rx="9" fill="#9aa6c2" stroke="#111" stroke-width="5"/></svg>
      <div class="bat"><i></i><i></i><i></i><i></i></div><svg class="lines"></svg>`;
    const robot=wr.querySelector('.robot'),lines=wr.querySelector('svg.lines');
    const plugs=P.map((p,i)=>{const b=el('button','plug',shapeSVG(p.s));b.style.setProperty('--c',p.c);b.dataset.i=i;b.setAttribute('aria-label',`${p.n} ${p.s} plug`);wr.appendChild(b);return b});
    const socks=order.map((pi,j)=>{const b=el('button','sock',shapeSVG(P[pi].s,'rgba(0,0,0,.55)'));b.style.setProperty('--c',P[pi].c);b.dataset.i=pi;b.setAttribute('aria-label',`${P[pi].n} ${P[pi].s} socket`);wr.appendChild(b);return b});
    const done=new Set();let W=0,H=0,pw=50,drag=null,sel=null,ghost=null;
    const pPos=i=>[W*.1,H*(.14+i*.24)],sPos=i=>{const j=order.indexOf(i);return[W*.9,H*(.14+j*.24)]};
    const curve=(a,b)=>{const dx=(b[0]-a[0])*.45;return`M${a[0]} ${a[1]}C${a[0]+dx} ${a[1]+Math.abs(dx)*.25},${b[0]-dx} ${b[1]+Math.abs(dx)*.25},${b[0]} ${b[1]}`};
    function layout(){W=wr.clientWidth;H=wr.clientHeight;pw=Math.max(44,Math.min(H*.17,W*.08));wr.style.setProperty('--pw',pw+'px');wr.style.setProperty('--ww',Math.max(7,pw*.2)+'px');
      plugs.forEach((b,i)=>{const[x,y]=pPos(i);b.style.left=x+'px';b.style.top=y+'px'});socks.forEach((b)=>{const[x,y]=sPos(+b.dataset.i);b.style.left=x+'px';b.style.top=y+'px'});redraw()}
    function redraw(extra){let s='';for(const i of done){const d=curve(pPos(i),sPos(i));s+=`<path class="wire edge" d="${d}"/><path class="wire" d="${d}" stroke="${P[i].c}"/>`}
      if(extra)s+=extra;lines.setAttribute('viewBox',`0 0 ${W} ${H}`);lines.innerHTML=s}
    const ro=new ResizeObserver(layout);ro.observe(wr);layout();
    function rel(e){const r=wr.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
    function sockAt(pt){let best=null,bd=1e9;socks.forEach(s=>{const[x,y]=sPos(+s.dataset.i),d=Math.hypot(pt[0]-x,pt[1]-y);if(d<bd){bd=d;best=s}});return bd<pw*1.1?best:null}
    function tryConnect(i,s){
      const si=+s.dataset.i;
      if(si===i&&!done.has(i)){done.add(i);plugs[i].classList.add('done');s.classList.add('done');plugs[i].classList.remove('sel');sel=null;redraw();
        ctx.sfx.zap();ctx.sfx.chime();const[x,y]=sPos(i);sparkles(wr,x,y,14,[P[i].c,'#fff']);
        robot.classList.add('p'+done.size);wr.querySelectorAll('.bat i').forEach((b,k)=>b.classList.toggle('on',k<done.size));
        const cheers=['Great job!','Zap! It works!','Super!','Brilliant!'];api.tip(done.size<4?`${cheers[done.size-1]} ${4-done.size} more to go.`:'The robot is waking up!');
        if(done.size===4){robot.classList.add('dance');setTimeout(()=>sparkles(wr,W/2,H*.3,30),300);api.win()}
        return true}
      s.classList.remove('wiggle');void s.offsetWidth;s.classList.add('wiggle');plugs[i].classList.remove('wiggle');void plugs[i].offsetWidth;plugs[i].classList.add('wiggle');
      ctx.sfx.tone(170,0,.18,'square',.05);const right=socks.find(x=>+x.dataset.i===i);right.classList.add('hint');setTimeout(()=>right.classList.remove('hint'),2200);
      api.say('wires-oops');return false}
    plugs.forEach((b,i)=>{
      b.addEventListener('pointerdown',e=>{if(done.has(i)||api.dead)return;api.poke();b.setPointerCapture(e.pointerId);drag={i,start:rel(e),moved:false};b.classList.add('drag');ctx.sfx.tone(600,0,.06,'triangle',.05)});
      b.addEventListener('pointermove',e=>{if(!drag||drag.i!==i)return;const p=rel(e);if(Math.hypot(p[0]-drag.start[0],p[1]-drag.start[1])>8)drag.moved=true;
        const d=curve(pPos(i),p);redraw(`<path class="wire edge" d="${d}"/><path class="wire" d="${d}" stroke="${P[i].c}"/>`)});
      b.addEventListener('pointerup',e=>{if(!drag||drag.i!==i)return;b.classList.remove('drag');const p=rel(e),moved=drag.moved;drag=null;redraw();
        if(!moved){plugs.forEach(x=>x.classList.remove('sel'));sel=i;b.classList.add('sel');api.tip(`Now tap the ${P[i].n} ${P[i].s} socket!`);return}
        const s=sockAt(p);if(s)tryConnect(i,s);else ctx.sfx.tone(300,0,.1,'triangle',.04)});
      b.addEventListener('pointercancel',()=>{drag=null;b.classList.remove('drag');redraw()});
    });
    socks.forEach(s=>s.addEventListener('click',()=>{api.poke();if(sel==null){api.tip('Start with a plug on the left side!');const n=[0,1,2,3].find(i=>!done.has(i));plugs[n].classList.add('wiggle');setTimeout(()=>plugs[n].classList.remove('wiggle'),500);return}tryConnect(sel,s)}));
    return{
      hint(auto){const i=[0,1,2,3].find(k=>!done.has(k));if(i==null)return;const s=socks.find(x=>+x.dataset.i===i);
        s.classList.add('hint');plugs[i].classList.add('sel');sel=i;redraw(`<path class="ghost" d="${curve(pPos(i),sPos(i))}"/>`);
        clearTimeout(ghost);ghost=setTimeout(()=>{s.classList.remove('hint');redraw()},3500);
        api.say('wires-hint')},
      destroy(){ro.disconnect();clearTimeout(ghost)},
      _auto(){let k=0;const t=()=>{if(api.dead||k>3)return;tryConnect(k,socks.find(x=>+x.dataset.i===k));k++;setTimeout(t,500)};t()}
    };
  }};

/* ======================= level 5: crystal memory ======================= */
const GEM='<svg viewBox="0 0 64 64"><path d="M14 8h36l12 16-30 34L2 24z" fill="#b46bff" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M2 24h60M14 8l8 16 10-16 10 16 8-16M22 24l10 34 10-34" fill="none" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 12l-6 10h10z" fill="#e8d4ff"/></svg>';
const STAR='<svg viewBox="0 0 64 64"><path d="M32 4l8.5 18 19.5 2.2-14.6 13.3 4.2 19.3L32 47 14.4 56.8l4.2-19.3L4 24.2 23.5 22z" fill="#ffd23f" stroke="#111" stroke-width="3" stroke-linejoin="round"/><circle cx="25" cy="30" r="3" fill="#111"/><circle cx="39" cy="30" r="3" fill="#111"/><path d="M26 38q6 5 12 0" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/></svg>';
const BOLT='<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#3b8cff" stroke="#111" stroke-width="3"/><path d="M35 8 16 36h14l-3 20 21-30H34z" fill="#ffd23f" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>';
const CRYSTAL_BACK='<svg viewBox="0 0 64 64"><path d="M32 4l14 18-14 38-14-38z" fill="#c9a7ff" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/><path d="M18 22h28M32 4v56" stroke="#fff" stroke-width="2" opacity=".6"/></svg>';
const MEMORY={id:'memory',idle:10000,
  title:()=>'Crystal Memory',
  introId:'mem-intro',winId:'mem-win',
  winText:()=>'You found every matching pair. What a super memory!',
  make(api){
    const {area,ctx}=api;
    const FACES={hero:`<img src="${ctx.heroTok}" alt="">`,asser:`<img class="as" src="${ctx.asser}" alt="">`,gem:GEM,star:STAR,bolt:BOLT,
      other:`<img src="${ctx.others[0]}" alt="">`};
    const ids=shuffle(['hero','asser','gem','star','bolt','other'].flatMap(k=>[k,k]));
    const mm=el('div','mm'),g=el('div','mgrid');mm.appendChild(g);area.appendChild(mm);
    const cards=ids.map((k,i)=>{const c=el('button','card up',`<span class="in"><span class="b">${CRYSTAL_BACK}</span><span class="f">${FACES[k]}</span></span>`);c.dataset.k=k;c.setAttribute('aria-label','Magic card');g.appendChild(c);return c});
    function layout(){const w=area.clientWidth,h=area.clientHeight,cw=Math.floor(Math.min((w*.92)/(4+3*.12),(h*.9)/(3*1.15+2*.12)));g.style.setProperty('--cw',cw+'px')}
    const ro=new ResizeObserver(layout);ro.observe(area);layout();
    let first=null,lock=true,matched=0,miss=0,tries=0;
    setTimeout(()=>{if(api.dead)return;cards.forEach(c=>c.classList.remove('up'));lock=false;api.tip('Now find the pairs! Tap two cards.');ctx.sfx.tone(700,0,.1,'sine',.06)},3400);
    function flip(c){
      if(lock||c.classList.contains('up')||c.classList.contains('ok')||api.dead)return;api.poke();
      c.classList.add('up');ctx.sfx.tone(620,0,.08,'triangle',.05);cards.forEach(x=>x.classList.remove('hint'));
      if(!first){first=c;return}
      const a=first,b=c;first=null;tries++;
      if(a.dataset.k===b.dataset.k){a.classList.add('ok');b.classList.add('ok');matched++;miss=0;ctx.sfx.chime();
        const[x,y]=center(b,api.root);sparkles(api.root,x,y,14);api.sub(`Pairs: ${matched} / 6`);
        if(matched<6)api.tip(pick(['A match!','Yes! Great memory!','You found a pair!','Super!']));else api.win();
      }else{lock=true;miss++;setTimeout(()=>{a.classList.remove('up');b.classList.remove('up');a.classList.add('no');b.classList.add('no');setTimeout(()=>{a.classList.remove('no');b.classList.remove('no')},420);lock=false;
        if(miss>=2){miss=0;hint(true)}else api.tip('Not a match. Try again!')},950)}
    }
    g.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)flip(c)});
    function hint(auto){
      if(lock||api.dead)return;
      if(first){const mate=cards.find(c=>c!==first&&c.dataset.k===first.dataset.k);mate.classList.add('hint');api.say('mem-mate');return}
      const left=cards.filter(c=>!c.classList.contains('ok')),k=pick(left).dataset.k,pair=left.filter(c=>c.dataset.k===k);
      lock=true;pair.forEach(c=>c.classList.add('up'));api.say('mem-peek');
      setTimeout(()=>{pair.forEach(c=>{c.classList.remove('up');c.classList.add('hint')});lock=false;setTimeout(()=>pair.forEach(c=>c.classList.remove('hint')),4000)},1500);
    }
    api.sub('Pairs: 0 / 6');
    return{hint,destroy(){ro.disconnect()},
      _auto(){const t=()=>{if(api.dead)return;if(lock)return setTimeout(t,300);const left=cards.filter(c=>!c.classList.contains('ok'));if(!left.length)return;const k=left[0].dataset.k;const pr=left.filter(c=>c.dataset.k===k);flip(pr[0]);setTimeout(()=>{flip(pr[1]);setTimeout(t,400)},250)};t()}};
  }};

/* ======================= level 6: city rescue ======================= */
const KITTY=(c1,c2)=>`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="96" rx="26" ry="5" fill="rgba(0,0,0,.35)"/><path d="M28 92c0-18 10-28 22-28s22 10 22 28z" fill="${c1}" stroke="#111" stroke-width="4"/><path d="M70 82c14 0 18-14 10-20" fill="none" stroke="#111" stroke-width="9" stroke-linecap="round"/><path d="M70 82c14 0 18-14 10-20" fill="none" stroke="${c1}" stroke-width="4" stroke-linecap="round"/>
  <path d="M24 30 20 6l20 14M76 30l4-24-20 14" fill="${c1}" stroke="#111" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="40" r="26" fill="${c1}" stroke="#111" stroke-width="4"/><path d="M24 12l12 10M76 12 64 22" stroke="${c2}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="40" cy="38" rx="5" ry="7" fill="#111"/><ellipse cx="60" cy="38" rx="5" ry="7" fill="#111"/><circle cx="42" cy="35" r="2" fill="#fff"/><circle cx="62" cy="35" r="2" fill="#fff"/><path d="M47 48h6l-3 4z" fill="#ff7aa8" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M50 52q-5 6-9 2M50 52q5 6 9 2" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/><path d="M30 46h-12M30 51l-11 3M70 46h12M70 51l11 3" stroke="#111" stroke-width="2" stroke-linecap="round"/></svg>`;
const PUPPY=(c1,c2)=>`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="96" rx="26" ry="5" fill="rgba(0,0,0,.35)"/><path d="M28 92c0-18 10-28 22-28s22 10 22 28z" fill="${c1}" stroke="#111" stroke-width="4"/><circle cx="50" cy="40" r="25" fill="${c1}" stroke="#111" stroke-width="4"/>
  <path d="M27 24c-12 2-14 22-6 30 6-4 8-16 6-30zM73 24c12 2 14 22 6 30-6-4-8-16-6-30z" fill="${c2}" stroke="#111" stroke-width="4" stroke-linejoin="round"/><ellipse cx="50" cy="51" rx="13" ry="10" fill="#fff" stroke="#111" stroke-width="3"/>
  <ellipse cx="41" cy="36" rx="4.5" ry="6" fill="#111"/><ellipse cx="59" cy="36" rx="4.5" ry="6" fill="#111"/><circle cx="43" cy="33" r="1.8" fill="#fff"/><circle cx="61" cy="33" r="1.8" fill="#fff"/><ellipse cx="50" cy="47" rx="5" ry="3.5" fill="#111"/><path d="M50 51v4M44 56q6 5 12 0" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/><path d="M47 58q3 7 6 0" fill="#ff7aa8" stroke="#111" stroke-width="2"/></svg>`;
const GOLDGEM='<svg viewBox="0 0 100 90"><path d="M22 4h56l20 26-48 56L2 30z" fill="#ffd23f" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="M2 30h96M22 4l12 26L50 4l16 26L78 4M34 30l16 56 16-56" fill="none" stroke="#b9820a" stroke-width="3" stroke-linejoin="round"/><path d="M26 10l-8 16h14z" fill="#fff6c2"/></svg>';
const RESCUE={id:'rescue',idle:6000,
  title:()=>'City Rescue!',
  introId:'res-intro',winId:'res-win',
  winText:()=>'You saved all the animals and won the Golden Gem!',
  make(api){
    const {root,ctx}=api,GOAL=5;
    const SPOTS=shuffle([[55,47],[69,48],[81,76],[56,64],[91,46],[22,64],[38,84]]).slice(0,GOAL);
    const PETS=[['kitty','#ffad4a','#c96a12'],['puppy','#c98b55','#6b3f1f'],['kitty','#9aa0b5','#4b5168'],['puppy','#f4e3c3','#a26a3c'],['kitty','#f5f5f5','#ff9ac0']];
    const rs=el('div','rs');root.insertBefore(rs,root.querySelector('.gtop'));
    rs.innerHTML=`<div class="saved-bar" aria-label="Animals saved">${'<i></i>'.repeat(GOAL)}</div>`;
    const home=[10,95],fly=el('img','flyer');fly.src=ctx.asser;fly.alt='Asser';fly.style.left=home[0]+'%';fly.style.top=home[1]+'%';rs.appendChild(fly);
    let saved=0,busy=false,active=null,arrow=null,hintT=0;
    function spawn(){if(api.dead)return;const [x,y]=SPOTS[saved],[t,c1,c2]=PETS[saved];
      const p=el('button','pet',(t==='kitty'?KITTY:PUPPY)(c1,c2)+'<span class="help">HELP!</span>');p.style.left=x+'%';p.style.top=y+'%';p.setAttribute('aria-label',`Rescue the ${t==='kitty'?'kitten':'puppy'}`);
      rs.appendChild(p);active=p;ctx.sfx.meow();p.addEventListener('click',()=>rescue(p,x,y));
      clearTimeout(hintT);hintT=setTimeout(()=>{if(active===p&&!busy)showArrow(p,true)},4500);
      if(saved>0)api.tip(pick(['Another one needs help!','Look! Someone else is stuck!','Quick, over there!']))}
    function showArrow(p,auto){hideArrow();arrow=el('div','arrowh','<svg viewBox="0 0 40 50"><path d="M12 2h16v26h10L20 48 2 28h10z" fill="#ffd23f" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>');
      arrow.style.left=p.style.left;arrow.style.top=`calc(${p.style.top} - clamp(44px,8.5cqw,110px) - 2cqh)`;rs.appendChild(arrow);
      api.say('res-hint')}
    function hideArrow(){if(arrow){arrow.remove();arrow=null}}
    function flyTo(from,to,ms){const mid=[(from[0]+to[0])/2,Math.min(from[1],to[1])-18];fly.style.transform=to[0]<from[0]?'scaleX(-1)':'';
      return fly.animate([{left:from[0]+'%',top:from[1]+'%'},{left:mid[0]+'%',top:mid[1]+'%',offset:.5},{left:to[0]+'%',top:to[1]+'%'}],{duration:ms,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>{fly.style.left=to[0]+'%';fly.style.top=to[1]+'%'})}
    function rescue(p,x,y){if(busy||api.dead||p!==active)return;busy=true;api.poke();clearTimeout(hintT);hideArrow();ctx.sfx.whoosh();
      flyTo(home,[x,y+2],900).then(()=>{p.classList.add('saved');ctx.sfx.chime();const[cx,cy]=center(p,root);sparkles(root,cx,cy,14);
        p.animate([{scale:1},{scale:.6,opacity:.9}],{duration:300,fill:'forwards'});
        const ride=p;return flyTo([x,y+2],home,900).then(()=>ride)}).then(ride=>{ride.remove();saved++;rs.querySelectorAll('.saved-bar i').forEach((b,k)=>b.classList.toggle('on',k<saved));
        ctx.sfx.tone(880,0,.15,'sine',.08);api.sub(`Saved: ${saved} / ${GOAL}`);busy=false;active=null;
        if(saved<GOAL){api.tip(pick(['Saved! You are a real hero!','Safe and sound!','Hooray, rescued!']));setTimeout(spawn,900)}else finale()})}
    function finale(){api.say('res-gem');ctx.sfx.fanfareSmall();
      const g=el('button','gem',GOLDGEM);g.setAttribute('aria-label','Golden gem');rs.appendChild(g);active=g;
      hintT=setTimeout(()=>{if(!api.dead)showArrow(g,false)},5000);
      g.addEventListener('click',()=>{if(api.dead)return;clearTimeout(hintT);hideArrow();const[cx,cy]=center(g,root);sparkles(root,cx,cy,30,['#ffd23f','#fff6c2','#fff']);g.animate([{scale:1},{scale:1.6,opacity:0}],{duration:500,fill:'forwards'});api.win()})}
    api.sub(`Saved: 0 / ${GOAL}`);setTimeout(spawn,1600);
    return{
      hint(auto){if(busy)return;if(active)showArrow(active,auto)},
      destroy(){clearTimeout(hintT)},
      _auto(){const t=()=>{if(api.dead)return;if(active&&!busy)active.click();setTimeout(t,600)};t()}
    };
  }};


/* ======================= level 4: robot rumble (fight) ======================= */
const BOLTBOT=`<svg class="bot" viewBox="0 0 220 280" aria-label="Bolt-Bot, a grumpy robot">
  <g class="botb"><path d="M110 8l10 26h-20z" fill="#ff4757" stroke="#111" stroke-width="5" stroke-linejoin="round"/><circle cx="110" cy="8" r="8" fill="#ffd23f" stroke="#111" stroke-width="4"/>
  <rect x="38" y="34" width="144" height="96" rx="22" fill="#6c5ce7" stroke="#111" stroke-width="6"/><rect x="54" y="52" width="112" height="56" rx="14" fill="#1b1340" stroke="#111" stroke-width="4"/>
  <g class="angry"><path d="M66 70l30 10M154 70l-30 10" stroke="#ff4757" stroke-width="8" stroke-linecap="round"/><circle cx="84" cy="88" r="9" fill="#ff4757"/><circle cx="136" cy="88" r="9" fill="#ff4757"/></g>
  <g class="ko"><path d="M74 78l20 20M94 78l-20 20M126 78l20 20M146 78l-20 20" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/></g>
  <rect x="80" y="112" width="60" height="10" rx="4" fill="#ff4757" opacity=".7"/>
  <path d="M24 66h14v40H24zM182 66h14v40h-14z" fill="#a29bfe" stroke="#111" stroke-width="5"/>
  <rect x="48" y="136" width="124" height="96" rx="20" fill="#6c5ce7" stroke="#111" stroke-width="6"/><circle cx="110" cy="184" r="20" fill="#2d2357" stroke="#111" stroke-width="5"/><path d="M114 168l-12 18h10l-4 14 12-18h-10z" fill="#ffd23f"/>
  <g class="arm l"><rect x="6" y="146" width="44" height="22" rx="10" fill="#a29bfe" stroke="#111" stroke-width="5"/><path d="M6 140l-4 14 14-4M6 174l-4-14 14 4" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/></g>
  <g class="arm r"><rect x="170" y="146" width="44" height="22" rx="10" fill="#a29bfe" stroke="#111" stroke-width="5"/><path d="M214 140l4 14-14-4M214 174l4-14-14 4" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/></g>
  <rect x="44" y="236" width="132" height="34" rx="17" fill="#2d2357" stroke="#111" stroke-width="6"/><circle cx="70" cy="253" r="9" fill="#a29bfe"/><circle cx="110" cy="253" r="9" fill="#a29bfe"/><circle cx="150" cy="253" r="9" fill="#a29bfe"/></g></svg>`;
const PMOVE={fly:{name:'Sky Kick',fx:'ZOOM!',cls:'m-fly',icon:'<path d="M3 13c4-1 7-4 9-9 1 5 4 8 9 9-5 1-8 4-9 9-2-5-5-8-9-9z"/>'},
  strength:{name:'Mega Smash',fx:'SMASH!',cls:'m-str',icon:'<path d="M7 11V6a2 2 0 0 1 4 0v4-6a2 2 0 0 1 4 0v6-4a2 2 0 0 1 4 0v8c0 4-3 7-7 7h-1c-3 0-5-2-6-4l-2-4a2 2 0 0 1 3-2l1 2z"/>'},
  speed:{name:'Lightning Dash',fx:'WHOOSH!',cls:'m-spd',icon:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>'}};
const FIGHT={id:'fight',idle:5000,
  title:()=>'Robot Rumble!',
  intro:c=>`Oh no! Bolt-Bot is blocking the bridge! Use your super powers to beat him, ${c.name}! Tap the big buttons to fight!`,
  winText:c=>`You beat Bolt-Bot with ${c.powerName||'your super powers'}! But wait... his wires are all mixed up. Let's fix him so he can be your friend!`,
  nextLabel:'Fix the robot!',
  make(api){
    const {area,ctx}=api,pw=PMOVE[ctx.power]||PMOVE.strength,BOT=100;let bot=BOT,me=100,charge=0,busy=false,warn=false,shielded=false,coolP=0,attT=0,warnT=0,over=false;
    const f=el('div','fg');area.appendChild(f);
    f.innerHTML=`<div class="hp me"><b>${ctx.name}</b><span><i></i></span></div><div class="hp bt"><b>Bolt-Bot</b><span><i></i></span></div>
      <div class="arena"><div class="fme"><img src="${ctx.asser}" alt="${ctx.name}"><span class="aura"></span><span class="shield"></span></div><div class="fbot">${BOLTBOT}<span class="warn">!</span><span class="kostars">★ ★ ★</span></div></div>
      <div class="fbtns">
        <button class="fb punch" data-a="punch" style="--fc:#ff4757"><svg viewBox="0 0 24 24"><path d="M7 11V6a2 2 0 0 1 4 0v4-6a2 2 0 0 1 4 0v6-4a2 2 0 0 1 4 0v8c0 4-3 7-7 7h-1c-3 0-5-2-6-4l-2-4a2 2 0 0 1 3-2l1 2z" fill="#fff" stroke="#111" stroke-width="1.6"/></svg><b>Punch</b></button>
        <button class="fb pwr" data-a="power" style="--fc:${ctx.power==='fly'?'#2f7fe0':ctx.power==='speed'?'#ffb800':'#2fe07a'}"><svg viewBox="0 0 24 24"><g fill="#fff" stroke="#111" stroke-width="1.6">${pw.icon}</g></svg><b>${pw.name}</b><i class="cool"></i></button>
        <button class="fb shieldb" data-a="shield" style="--fc:#3b8cff"><svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#fff" stroke="#111" stroke-width="1.6"/></svg><b>Shield</b></button>
        <button class="fb hlp" data-a="hero" style="--fc:var(--hc)" disabled><img src="${ctx.heroTok}" alt=""><b>${ctx.heroName}</b><i class="chg"></i></button>
      </div>`;
    const meEl=f.querySelector('.fme'),botEl=f.querySelector('.fbot'),B=a=>f.querySelector(`[data-a="${a}"]`);
    function bars(){f.querySelector('.hp.me i').style.width=me+'%';f.querySelector('.hp.bt i').style.width=Math.max(0,bot/BOT*100)+'%';
      f.querySelector('.fb.hlp .chg').style.setProperty('--p',Math.min(100,charge)+'%');const h=B('hero');h.disabled=charge<100||over;h.classList.toggle('ready',charge>=100&&!over)}
    function word(t,x,y,col){const w=el('span','fword',t);w.style.cssText=`left:${x}%;top:${y}%;--wc:${col||'#ffd23f'}`;f.appendChild(w);setTimeout(()=>w.remove(),900)}
    function hitBot(d,t,col){bot-=d;charge+=d*1.6;botEl.classList.remove('bhit');void botEl.offsetWidth;botEl.classList.add('bhit');word(t,64+Math.random()*12,30+Math.random()*20,col);
      ctx.sfx.thump();const[x,y]=center(botEl,api.root);sparkles(api.root,x,y,10,['#fff','#ffd23f',col||'#ff8fd1']);bars();
      if(bot<=0&&!over){over=true;clearTimeout(attT);clearTimeout(warnT);warn=false;botEl.classList.remove('warning');botEl.classList.add('down');f.querySelectorAll('.fb').forEach(b=>b.disabled=true);
        setTimeout(()=>{ctx.sfx.fanfareSmall();word('K.O.!',70,22,'#fff');api.say(`You did it! Bolt-Bot is knocked out!`)},600);setTimeout(()=>api.win(),1600)}}
    function lunge(cls,ms){meEl.classList.remove('lunge','m-fly','m-str','m-spd');void meEl.offsetWidth;meEl.classList.add(cls);return new Promise(r=>setTimeout(()=>{meEl.classList.remove(cls);r()},ms))}
    function act(a){
      if(over||api.dead)return;api.poke();
      if(a==='shield'){if(warn){shielded=true;meEl.classList.add('shielding');ctx.sfx.tone(900,0,.15,'sine',.08)}else{meEl.classList.add('shielding');setTimeout(()=>meEl.classList.remove('shielding'),500);api.tip('Save your shield for when Bolt-Bot shows the red !')}return}
      if(busy)return;
      if(a==='punch'){busy=true;ctx.sfx.whoosh();lunge('lunge',380).then(()=>busy=false);setTimeout(()=>hitBot(7,pick(['POW!','BAM!','BOP!']),'#ff4757'),190)}
      else if(a==='power'){if(Date.now()<coolP){api.tip('Your power is charging... use Punch!');return}busy=true;coolP=Date.now()+2600;const c=B('power');c.classList.remove('cooling');void c.offsetWidth;c.classList.add('cooling');
        ctx.sfx.zap();lunge(pw.cls,900).then(()=>busy=false);setTimeout(()=>{hitBot(14,pw.fx,'#6ff7ff');if(ctx.power==='strength'){f.classList.remove('quake');void f.offsetWidth;f.classList.add('quake')}},520)}
      else if(a==='hero'){if(charge<100)return;busy=true;charge=0;bars();const h=el('img','fhero');h.src=ctx.heroTok;f.appendChild(h);ctx.sfx.fanfareSmall();api.say(`${ctx.heroName} is here to help!`);
        setTimeout(()=>{hitBot(24,'TEAM-UP!','#fff');},900);setTimeout(()=>{h.remove();busy=false},1600)}
    }
    f.querySelector('.fbtns').addEventListener('click',e=>{const b=e.target.closest('.fb');if(b&&!b.disabled)act(b.dataset.a)});
    const key=e=>{const k={' ':'punch',p:'punch',x:'power',s:'shield',h:'hero'}[e.key];if(k){e.preventDefault();act(k)}};document.addEventListener('keydown',key);
    function schedule(){if(over||api.dead)return;attT=setTimeout(()=>{if(over||api.dead)return;warn=true;shielded=false;botEl.classList.add('warning');B('shield').classList.add('glow');ctx.sfx.tone(300,0,.12,'square',.05);ctx.sfx.tone(300,.18,.12,'square',.05);
        if(Math.random()<.6)api.tip('Bolt-Bot is getting ready to zap! Tap SHIELD!');
        warnT=setTimeout(()=>{if(over||api.dead)return;warn=false;botEl.classList.remove('warning');B('shield').classList.remove('glow');botEl.classList.add('zap');setTimeout(()=>botEl.classList.remove('zap'),450);
          if(shielded){word('BLOCKED!',26,26,'#6ff7ff');ctx.sfx.chime();bot-=4;charge+=15;bars();api.tip(pick(['Great block!','Blocked! Super shield!','Nothing gets past you!']));if(bot<=0)hitBot(0,'BONK!')}
          else{me=Math.max(40,me-12);bars();meEl.classList.remove('ouch');void meEl.offsetWidth;meEl.classList.add('ouch');ctx.sfx.tone(140,0,.25,'sawtooth',.05);word('ZAP!',24,30,'#ff4757');api.tip('Ouch! Next time tap SHIELD when you see the red !')}
          setTimeout(()=>meEl.classList.remove('shielding'),300);schedule()},1900)},3600+Math.random()*2200)}
    bars();setTimeout(schedule,3500);
    return{
      hint(auto){if(over)return;if(warn){B('shield').classList.add('pop');api.say('Quick! Tap the blue SHIELD button!');return}
        if(charge>=100){B('hero').classList.add('pop');api.say(`Your hero is ready! Tap ${ctx.heroName} to call for help!`);return}
        const b=Date.now()>=coolP?B('power'):B('punch');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
        api.say(Date.now()>=coolP?`Use your super power! Tap ${pw.name}!`:'Tap the red PUNCH button to hit Bolt-Bot!')},
      destroy(){clearTimeout(attT);clearTimeout(warnT);document.removeEventListener('keydown',key)},
      _auto(){const t=()=>{if(over||api.dead)return;if(warn)act('shield');else if(charge>=100)act('hero');else if(Date.now()>=coolP)act('power');else act('punch');setTimeout(t,450)};t()}
    };
  }};
/* ======================= level 4: cup shuffle ======================= */
const GEMC={green:['#2fe07a','#0f7a3c','#b8ffd2'],red:['#ff4757','#a3101b','#ffc2c8'],blue:['#3b8cff','#123f9e','#cfe2ff']};
const CUPSVG='<svg viewBox="0 0 100 110"><defs><linearGradient id="cupg" x1="0" x2="1"><stop offset="0" stop-color="#5a2fc0"/><stop offset=".45" stop-color="#8b5cff"/><stop offset="1" stop-color="#4a23a8"/></linearGradient></defs><path d="M20 98 31 14Q50 6 69 14L80 98Z" fill="url(#cupg)" stroke="#111" stroke-width="5" stroke-linejoin="round"/><path d="M26 56h48M23 78h54" stroke="#ffd23f" stroke-width="6"/><path d="M50 30l3 7 8 .6-6 5 2 8-7-4-7 4 2-8-6-5 8-.6z" fill="#ffd23f" stroke="#111" stroke-width="1.5"/><ellipse cx="50" cy="98" rx="33" ry="8" fill="#3a1a8a" stroke="#111" stroke-width="5"/><ellipse cx="50" cy="13" rx="19" ry="5" fill="#a98bff" stroke="#111" stroke-width="4"/></svg>';
const gemSVG=c=>`<svg viewBox="0 0 60 50"><path d="M12 2h36l10 14-28 32L2 16z" fill="${c[0]}" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/><path d="M2 16h56M12 2l8 14 10-14 10 14 8-14M20 16l10 32 10-32" fill="none" stroke="${c[1]}" stroke-width="2.4" stroke-linejoin="round"/><path d="M15 6l-6 9h9z" fill="${c[2]}"/></svg>`;
const CUPS={id:'cups',idle:9000,title:()=>'Find the Gem!',introId:'cups-intro',winId:'cups-win',nextLabel:'Fix Bolt-Bot!',
  make(api){
    const {area,ctx}=api,gc=GEMC[ctx.hero]||GEMC.blue;
    const ROUNDS=[{n:3,swaps:5,ms:560},{n:3,swaps:8,ms:430},{n:4,swaps:10,ms:400}];
    let r=0,miss=0,state='idle',cw=[],slot=[],gemCup=0,timers=[];
    const z=el('div','cupz',`<div class="ctable"></div><div class="cdots">${ROUNDS.map(()=>'<i></i>').join('')}</div>`);area.appendChild(z);
    const wait=ms=>new Promise(res=>timers.push(setTimeout(res,ms)));
    const X=(s,n)=>(s+.5)/n*100*.84+8;
    function build(n){cw.forEach(c=>c.remove());cw=[];slot=[];
      for(let i=0;i<n;i++){const c=el('button','cw',`<span class="cgem">${gemSVG(gc)}</span><span class="cup">${CUPSVG}</span>`);c.setAttribute('aria-label','Cup '+(i+1));c.style.left=X(i,n)+'%';c.style.setProperty('--w',(n===4?16:19)+'%');z.appendChild(c);cw.push(c);slot.push(i)}
      gemCup=Math.floor(n/2);cw.forEach((c,i)=>c.classList.toggle('has',i===gemCup))}
    function lift(c,up){c.classList.toggle('up',up)}
    function swap(a,b,ms){const n=cw.length,ca=cw[a],cb=cw[b],xa=X(slot[a],n),xb=X(slot[b],n),mid=(xa+xb)/2;
      ca.style.zIndex=3;cb.style.zIndex=2;
      const p1=ca.animate([{left:xa+'%',transform:'translateY(0) scale(1)'},{left:mid+'%',transform:'translateY(10%) scale(1.06)',offset:.5},{left:xb+'%',transform:'translateY(0) scale(1)'}],{duration:ms,easing:'ease-in-out'}).finished;
      const p2=cb.animate([{left:xb+'%',transform:'translateY(0) scale(1)'},{left:mid+'%',transform:'translateY(-26%) scale(.92)',offset:.5},{left:xa+'%',transform:'translateY(0) scale(1)'}],{duration:ms,easing:'ease-in-out'}).finished;
      ctx.sfx.tone(380+Math.random()*120,0,.08,'triangle',.04);
      return Promise.all([p1,p2]).then(()=>{ca.style.left=xb+'%';cb.style.left=xa+'%';[slot[a],slot[b]]=[slot[b],slot[a]]})}
    async function round(){
      if(api.dead)return;const R=ROUNDS[r],slow=miss>=2?1.35:1;build(R.n);state='show';
      z.querySelectorAll('.cdots i').forEach((d,k)=>d.classList.toggle('on',k<r));api.sub(`Round ${r+1} of 3`);
      await wait(500);lift(cw[gemCup],true);ctx.sfx.chime();api.say(r===0?'cups-watch':r===1?'cups-round2':'cups-round3');
      await wait(r===0?2200:2600);lift(cw[gemCup],false);await wait(600);if(api.dead)return;
      state='shuffle';if(miss>=2)cw[gemCup].classList.add('glowc');
      for(let k=0;k<R.swaps;k++){if(api.dead)return;let a,b;const n=R.n;
        if(Math.random()<.65){a=gemCup;do{b=Math.floor(Math.random()*n)}while(b===a)}else{a=Math.floor(Math.random()*n);do{b=Math.floor(Math.random()*n)}while(b===a)}
        await swap(a,b,R.ms*slow);await wait(70)}
      cw[gemCup].classList.remove('glowc');state='pick';cw.forEach(c=>c.classList.add('pickable'));api.say('cups-where');api.poke()}
    async function pick(i){if(state!=='pick'||api.dead)return;state='reveal';api.poke();cw.forEach(c=>c.classList.remove('pickable'));lift(cw[i],true);
      if(i===gemCup){ctx.sfx.chime();const[x,y]=center(cw[i],api.root);sparkles(api.root,x,y,18,[gc[0],'#fff','#ffd23f']);api.say('cups-yes');r++;miss=0;
        z.querySelectorAll('.cdots i').forEach((d,k)=>d.classList.toggle('on',k<r));await wait(2000);if(r>=ROUNDS.length){api.win();return}round()}
      else{miss++;ctx.sfx.tone(200,0,.2,'square',.05);await wait(500);lift(cw[gemCup],true);cw[gemCup].classList.add('glowc');api.say('cups-no');await wait(2400);cw[gemCup].classList.remove('glowc');lift(cw[i],false);lift(cw[gemCup],false);await wait(700);round()}}
    z.addEventListener('click',e=>{const c=e.target.closest('.cw');if(c)pick(cw.indexOf(c))});
    timers.push(setTimeout(round,3800));api.sub('Round 1 of 3');
    return{
      hint(){if(state==='shuffle'||state==='pick'){const c=cw[gemCup];c.classList.add('glowc');api.say('cups-hint');timers.push(setTimeout(()=>c.classList.remove('glowc'),1800))}},
      destroy(){timers.forEach(clearTimeout)},
      _auto(){const t=()=>{if(api.dead)return;if(state==='pick')pick(gemCup);timers.push(setTimeout(t,400))};t()}
    };
  }};
const WIRES2=Object.assign({},WIRES,{title:()=>'Fix Bolt-Bot!',introId:'wires-intro',winId:'wires-win'});
CUPS.then=WIRES2;

/* ======================= level 7: space mission ======================= */
const SPACE={id:'space',idle:7000,title:()=>'Space Mission!',introId:'space-intro',winId:'space-win',winDelay:1600,
  reveal:()=>({img:'p4-mission2.jpg',capId:'space-home'}),
  make(api){
    const {root,ctx}=api,hc=getComputedStyle(root).getPropertyValue('--hc').trim()||'#3b8cff';
    const HC={green:'#2fe07a',red:'#ff4757',blue:'#3b8cff'}[ctx.hero]||'#3b8cff';
    const wrap=el('div','spz',`<canvas></canvas><button class="spb l" aria-label="Move left">${ARROW('l')}</button><button class="spb r" aria-label="Move right">${ARROW('r')}</button>`);
    root.insertBefore(wrap,root.querySelector('.gtop'));
    const cv=wrap.querySelector('canvas'),g=cv.getContext('2d'),face=new Image();face.src=ctx.asser;
    let W=0,H=0,dpr=1,ship={x:.5,tx:null},dir=0,bul=[],ens=[],parts=[],words=[],stars=[],drops=[],wave=0,boss=null,t0=performance.now(),last=t0,fireT=0,triple=0,raf=0,done=false,auto=false,banner=null,assist=0;
    function size(){const r=wrap.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
    const ro=new ResizeObserver(size);ro.observe(wrap);size();
    for(let i=0;i<120;i++)stars.push({x:Math.random(),y:Math.random(),s:Math.random()*1.8+.4,v:.02+Math.random()*.08});
    const S=()=>Math.min(W*.1,H*.17);
    function startWave(n){wave=n;banner={t:['','Wave 1: Aliens!','Wave 2: Space Rocks!','Wave 3: The Big Alien Ship!'][n],until:performance.now()+2200};
      if(n===2)api.say('space-wave2');if(n===3)api.say('space-wave3');api.sub(`Wave ${n} of 3`);
      if(n===1){const cols=6,rows=2,cl=['#7dff6a','#ff8fd1','#9b8cff','#ffd23f'];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)ens.push({k:'al',hx:(c+.5)/cols,hy:.14+r*.12,x:0,y:-.2-r*.1,hp:1,col:cl[(r*cols+c)%cl.length],ph:Math.random()*6,r:.035})}
      if(n===2){for(let i=0;i<10;i++)ens.push({k:'rock',x:.08+Math.random()*.84,y:-.1-i*.12,vy:.07+Math.random()*.04,hp:2,r:.035+Math.random()*.02,rot:Math.random()*6,vr:(Math.random()-.5)*2})}
      if(n===3){boss={x:.5,y:-.25,ty:.18,hp:30,max:30,ph:0,flash:0};ens.push(boss);boss.k='boss';boss.r=.13}}
    function boom(x,y,col,n){for(let i=0;i<(n||16);i++){const a=Math.random()*Math.PI*2,v=.1+Math.random()*.35;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,col:col||pick(['#ffd23f','#fff','#ff8fd1',HC])})}}
    function word(t,x,y){words.push({t,x,y,life:1})}
    function nearest(){let b=null,bd=9;ens.forEach(e=>{if(e.y<0)return;const d=Math.abs(e.x-ship.x)+(1-e.y)*.1;if(d<bd){bd=d;b=e}});return b}
    function update(dt){
      const sp=.9;if(dir)ship.tx=null;
      if(auto||assist>performance.now()){const n=nearest();if(n)ship.tx=n.x}
      if(ship.tx!=null){const d=ship.tx-ship.x;ship.x+=Math.sign(d)*Math.min(Math.abs(d),sp*dt)}else ship.x+=dir*sp*dt;
      ship.x=Math.max(.06,Math.min(.94,ship.x));
      fireT-=dt;if(fireT<=0&&wave>0&&!done){fireT=.23;const sx=ship.x,sy=.82;bul.push({x:sx,y:sy,vx:0});if(triple>performance.now()){bul.push({x:sx,y:sy,vx:-.12});bul.push({x:sx,y:sy,vx:.12})}ctx.sfx.tone(900,0,.04,'square',.012)}
      bul.forEach(b=>{b.y-=1.25*dt;b.x+=b.vx*dt});bul=bul.filter(b=>b.y>-.05);
      const tt=performance.now()/1000;
      ens.forEach(e=>{if(e.k==='al'){e.x+=((e.hx+Math.sin(tt*.8+e.hy*4)*.06)-e.x)*Math.min(1,dt*3);e.y+=((e.hy+Math.min(.25,(tt%40)*.006))-e.y)*Math.min(1,dt*2);e.ph+=dt*4}
        else if(e.k==='rock'){e.y+=e.vy*dt;e.rot+=e.vr*dt;if(e.y>1.1){e.y=-.1;e.x=.08+Math.random()*.84}}
        else if(e.k==='boss'){e.y+=(e.ty-e.y)*Math.min(1,dt*1.5);e.ph+=dt;e.x=.5+Math.sin(e.ph*.7)*.32;e.flash=Math.max(0,e.flash-dt*4)}});
      const R=Math.min(W,H);
      bul.forEach(b=>{ens.forEach(e=>{if(e.hp<=0||b.hit)return;const dx=(b.x-e.x)*W,dy=(b.y-e.y)*H,rr=e.r*(e.k==='boss'?W*.9:R*1.6);
        if(dx*dx+dy*dy<rr*rr*(e.k==='boss'?.45:1)){b.hit=1;e.hp--;if(e.k==='boss'){e.flash=1;ctx.sfx.tone(260,0,.06,'square',.03);boom(b.x,b.y,'#fff',4)}
          if(e.hp<=0){boom(e.x,e.y,e.k==='rock'?'#c98b55':e.col,e.k==='boss'?60:18);ctx.sfx.thump();if(Math.random()<.5)word(pick(['POP!','ZAP!','BOOM!','WOW!']),e.x,e.y);
            if(e.k!=='boss'&&Math.random()<.18)drops.push({x:e.x,y:e.y});
            if(e.k==='boss'){done=true;word('YOU WIN!',.5,.35);ctx.sfx.fanfareSmall();for(let k=0;k<4;k++)setTimeout(()=>boom(.3+Math.random()*.4,.15+Math.random()*.3,null,30),k*250);setTimeout(()=>api.win(),1400)}}}})});
      bul=bul.filter(b=>!b.hit);ens=ens.filter(e=>e.hp>0);
      drops.forEach(d=>{d.y+=.25*dt;if(Math.abs(d.x-ship.x)<.06&&Math.abs(d.y-.84)<.06){d.got=1;triple=performance.now()+7000;word('TRIPLE SHOT!',ship.x,.7);ctx.sfx.chime()}});drops=drops.filter(d=>!d.got&&d.y<1.05);
      if(!ens.length&&!done&&wave<3)startWave(wave+1);
      parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.4});parts=parts.filter(p=>p.life>0);
      words.forEach(w=>{w.y-=.08*dt;w.life-=dt*.9});words=words.filter(w=>w.life>0);
      stars.forEach(s=>{s.y+=s.v*dt*(done?4:1);if(s.y>1){s.y=0;s.x=Math.random()}});
    }
    function alien(e){const x=e.x*W,y=e.y*H,r=Math.min(W,H)*e.r*1.3,bob=Math.sin(e.ph)*r*.08;g.save();g.translate(x,y+bob);
      g.strokeStyle='#111';g.lineWidth=Math.max(2,r*.09);g.beginPath();g.moveTo(-r*.4,-r*.6);g.lineTo(-r*.6,-r*1.1);g.moveTo(r*.4,-r*.6);g.lineTo(r*.6,-r*1.1);g.stroke();
      g.fillStyle='#ffd23f';[[-.6,-1.1],[.6,-1.1]].forEach(([a,b])=>{g.beginPath();g.arc(a*r,b*r,r*.16,0,7);g.fill();g.stroke()});
      g.fillStyle=e.col;g.beginPath();g.ellipse(0,0,r,r*.85,0,0,7);g.fill();g.stroke();
      g.fillStyle='#fff';[[-.35],[.35]].forEach(([a])=>{g.beginPath();g.ellipse(a*r,-r*.1,r*.24,r*.3,0,0,7);g.fill();g.stroke()});
      g.fillStyle='#111';[[-.32],[.38]].forEach(([a])=>{g.beginPath();g.arc(a*r,-r*.05,r*.11,0,7);g.fill()});
      g.beginPath();g.arc(0,r*.3,r*.25,.1,Math.PI-.1);g.stroke();g.restore()}
    function rock(e){const x=e.x*W,y=e.y*H,r=Math.min(W,H)*e.r*1.4;g.save();g.translate(x,y);g.rotate(e.rot);g.fillStyle=e.hp>1?'#8a6a4a':'#b07a4a';g.strokeStyle='#111';g.lineWidth=Math.max(2,r*.09);
      g.beginPath();for(let i=0;i<9;i++){const a=i/9*Math.PI*2,rr=r*(.82+((i*37)%7)/30);g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();
      g.fillStyle='rgba(0,0,0,.25)';[[-.3,-.2,.22],[.3,.25,.16],[.1,-.4,.12]].forEach(([a,b,c])=>{g.beginPath();g.arc(a*r,b*r,c*r,0,7);g.fill()});g.restore()}
    function ufo(e){const x=e.x*W,y=e.y*H,w=W*.26,h=w*.32;g.save();g.translate(x,y);g.strokeStyle='#111';g.lineWidth=4;
      g.fillStyle='rgba(160,230,255,.75)';g.beginPath();g.ellipse(0,-h*.35,w*.24,h*.7,0,Math.PI,0);g.fill();g.stroke();
      alien({x:x/W,y:(y-h*.45)/H,r:.03,col:'#7dff6a',ph:e.ph*3});
      g.fillStyle=e.flash>0?'#fff':'#9aa6c2';g.beginPath();g.ellipse(0,0,w*.5,h*.38,0,0,7);g.fill();g.stroke();
      for(let i=0;i<7;i++){g.fillStyle=(Math.floor(e.ph*4)+i)%2?'#ffd23f':'#ff4757';g.beginPath();g.arc((i-3)*w*.12,h*.05,h*.09,0,7);g.fill()}
      g.restore();const bw=W*.3;g.fillStyle='#111';g.fillRect(W/2-bw/2-3,H*.035-3,bw+6,16);g.fillStyle='#ff4757';g.fillRect(W/2-bw/2,H*.035,bw*Math.max(0,e.hp/e.max),10)}
    function drawShip(){const x=ship.x*W,y=.84*H,s=S();g.save();g.translate(x,y);
      g.fillStyle=`rgba(255,${150+Math.random()*80},60,.9)`;g.beginPath();g.moveTo(-s*.18,s*.42);g.lineTo(0,s*(.75+Math.random()*.25));g.lineTo(s*.18,s*.42);g.fill();
      g.strokeStyle='#111';g.lineWidth=Math.max(2.5,s*.05);
      g.fillStyle=HC;g.beginPath();g.moveTo(-s*.62,s*.42);g.lineTo(-s*.28,-s*.05);g.lineTo(-s*.2,s*.42);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(s*.62,s*.42);g.lineTo(s*.28,-s*.05);g.lineTo(s*.2,s*.42);g.closePath();g.fill();g.stroke();
      g.fillStyle='#e8eefc';g.beginPath();g.moveTo(0,-s*.7);g.bezierCurveTo(s*.34,-s*.4,s*.34,s*.2,s*.24,s*.46);g.lineTo(-s*.24,s*.46);g.bezierCurveTo(-s*.34,s*.2,-s*.34,-s*.4,0,-s*.7);g.fill();g.stroke();
      g.fillStyle=HC;g.fillRect(-s*.24,s*.3,s*.48,s*.1);
      const cr=s*.2;g.save();g.beginPath();g.arc(0,-s*.18,cr,0,7);g.fillStyle='#bfe9ff';g.fill();g.clip();
      if(face.complete&&face.naturalWidth){const fw=face.naturalWidth,fh=face.naturalHeight;g.drawImage(face,fw*.12,fh*.02,fw*.76,fh*.36,-cr*1.1,-s*.18-cr*.95,cr*2.2,cr*2.1)}
      g.restore();g.beginPath();g.arc(0,-s*.18,cr,0,7);g.stroke();
      if(triple>performance.now()){g.strokeStyle='rgba(255,210,63,.8)';g.lineWidth=3;g.beginPath();g.arc(0,0,s*.8,0,7);g.stroke()}
      g.restore()}
    function draw(){const tt=performance.now()/1000;g.clearRect(0,0,W,H);
      const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#05061a');gr.addColorStop(1,'#1b1150');g.fillStyle=gr;g.fillRect(0,0,W,H);
      g.fillStyle='rgba(120,80,255,.18)';g.beginPath();g.arc(W*.8,H*.25,H*.3,0,7);g.fill();g.fillStyle='rgba(255,120,200,.12)';g.beginPath();g.arc(W*.15,H*.6,H*.25,0,7);g.fill();
      stars.forEach(s=>{g.fillStyle='rgba(255,255,255,'+(.5+.5*Math.sin(tt*3+s.x*40))+')';g.fillRect(s.x*W,s.y*H,s.s,s.s*(done?6:1))});
      g.fillStyle='#ffd23f';g.shadowColor='#ffd23f';g.shadowBlur=8;bul.forEach(b=>{g.beginPath();g.ellipse(b.x*W,b.y*H,3,9,0,0,7);g.fill()});g.shadowBlur=0;
      drops.forEach(d=>{g.save();g.translate(d.x*W,d.y*H);g.rotate(tt*2);g.fillStyle='#ffd23f';g.strokeStyle='#111';g.lineWidth=2;g.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,rr=i%2?7:16;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();g.restore()});
      ens.forEach(e=>e.k==='al'?alien(e):e.k==='rock'?rock(e):ufo(e));
      if(!done||Math.floor(tt*8)%2)drawShip();
      parts.forEach(p=>{g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x*W,p.y*H,3+4*p.life,0,7);g.fill()});g.globalAlpha=1;
      g.textAlign='center';g.lineJoin='round';
      words.forEach(w=>{g.globalAlpha=Math.max(0,Math.min(1,w.life*1.5));g.font=`${Math.round(Math.min(W,H)*.075)}px Bangers, sans-serif`;g.lineWidth=6;g.strokeStyle='#111';g.strokeText(w.t,w.x*W,w.y*H);g.fillStyle='#ffd23f';g.fillText(w.t,w.x*W,w.y*H)});g.globalAlpha=1;
      if(banner&&performance.now()<banner.until){g.font=`${Math.round(Math.min(W,H)*.09)}px Bangers, sans-serif`;g.lineWidth=7;g.strokeStyle='#111';g.strokeText(banner.t,W/2,H*.48);g.fillStyle='#fff';g.fillText(banner.t,W/2,H*.48)}
      if(assist>performance.now()){const n=nearest();if(n){g.strokeStyle='rgba(255,255,255,.7)';g.setLineDash([6,8]);g.lineWidth=3;g.beginPath();g.moveTo(ship.x*W,.8*H);g.lineTo(n.x*W,n.y*H+20);g.stroke();g.setLineDash([])}}
    }
    function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!api.dead||done){update(dt);draw()}raf=requestAnimationFrame(loop)}
    raf=requestAnimationFrame(loop);setTimeout(()=>{if(!api.dead)startWave(1)},3200);
    const hold=(b,d)=>{const on=e=>{e.preventDefault();dir=d;api.poke()},off=()=>{if(dir===d)dir=0};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)};
    hold(wrap.querySelector('.spb.l'),-1);hold(wrap.querySelector('.spb.r'),1);
    let dragging=false;cv.addEventListener('pointerdown',e=>{dragging=true;cv.setPointerCapture(e.pointerId);const r=cv.getBoundingClientRect();ship.tx=(e.clientX-r.left)/r.width;api.poke()});
    cv.addEventListener('pointermove',e=>{if(!dragging)return;const r=cv.getBoundingClientRect();ship.tx=(e.clientX-r.left)/r.width});
    cv.addEventListener('pointerup',()=>{dragging=false});
    const kd=e=>{if(e.key==='ArrowLeft'){dir=-1;e.preventDefault();api.poke()}else if(e.key==='ArrowRight'){dir=1;e.preventDefault();api.poke()}},ku=e=>{if(e.key==='ArrowLeft'&&dir<0||e.key==='ArrowRight'&&dir>0)dir=0};
    document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
    return{hint(){assist=performance.now()+2500;api.say('space-hint')},
      destroy(){cancelAnimationFrame(raf);ro.disconnect();document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku)},
      _auto(){auto=true}};
  }};

/* ======================= level 8: birthday cake ======================= */
const CAKE={id:'cake',idle:7000,title:c=>`Happy Birthday, ${c.name}!`,introId:'cake-intro',winId:'cake-win',
  make(api){
    const {area,ctx}=api,N=6;let out=0,timers=[];
    const z=el('div','ckz');area.appendChild(z);
    z.innerHTML=`<svg class="cake" viewBox="0 0 400 330" aria-label="Birthday cake">
      <ellipse cx="200" cy="312" rx="190" ry="16" fill="rgba(0,0,0,.3)"/><ellipse cx="200" cy="298" rx="180" ry="22" fill="#fff" stroke="#111" stroke-width="5"/>
      <path d="M40 210h320v80c0 14-72 24-160 24S40 304 40 290z" fill="#ff8fd1" stroke="#111" stroke-width="6"/><path d="M40 210c20 28 40 0 60 22s40-6 60 18 40-10 60 16 40-8 60 14 40-12 60 4v-60H40z" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
      <path d="M70 140h260v74H70z" fill="#8b5cff" stroke="#111" stroke-width="6"/><path d="M70 140c16 22 32 0 48 16s32-4 48 14 32-8 48 12 32-6 48 10 32-10 46 2v-54H70z" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
      ${[100,160,220,280,140,250].map((x,i)=>`<circle cx="${x}" cy="${i<4?240:186}" r="9" fill="${['#ffd23f','#2fe07a','#3b8cff','#ff4757','#ffd23f','#2fe07a'][i]}" stroke="#111" stroke-width="3"/>`).join('')}
      <text x="200" y="292" text-anchor="middle" font-family="Bangers,sans-serif" font-size="34" fill="#111" letter-spacing="2">${ctx.name.toUpperCase()}</text></svg>
      <div class="candles">${Array.from({length:N},(_,i)=>`<button class="candle" data-i="${i}" aria-label="Blow out candle ${i+1}" style="--c:${['#ff4757','#3b8cff','#2fe07a','#ffd23f','#ff8fd1','#8b5cff'][i]}"><span class="flame"></span><span class="stick"></span><span class="puff"></span></button>`).join('')}</div>`;
    const cs=[...z.querySelectorAll('.candle')];
    function blow(c){if(c.classList.contains('out')||api.dead)return;api.poke();c.classList.add('out');out++;ctx.sfx.whoosh();api.sub(`Candles: ${out} / ${N}`);
      if(out===N){timers.push(setTimeout(()=>{song();z.classList.add('party')},500));timers.push(setTimeout(()=>api.win(),7200))}}
    function song(){const n={G:392,A:440,B:494,C:523,D:587,E:659,F:698,G2:784},M=[['G',.75],['G',.25],['A',1],['G',1],['C',1],['B',2],['G',.75],['G',.25],['A',1],['G',1],['D',1],['C',2]];let t=0;M.forEach(([k,d])=>{ctx.sfx.tone(n[k],t*.42,d*.4,'triangle',.09);t+=d})}
    z.addEventListener('click',e=>{const c=e.target.closest('.candle');if(c)blow(c)});
    z.addEventListener('pointerover',e=>{const c=e.target.closest('.candle');if(c&&e.buttons)blow(c)});
    api.sub(`Candles: 0 / ${N}`);
    return{hint(){const c=cs.find(x=>!x.classList.contains('out'));if(c){c.classList.add('pop');setTimeout(()=>c.classList.remove('pop'),500)}api.say('cake-hint')},destroy(){timers.forEach(clearTimeout)},
      _auto(){cs.forEach((c,i)=>timers.push(setTimeout(()=>blow(c),300*i)))}};
  }};

/* ======================= level 9: treasure chest ======================= */
const CHEST={id:'chest',idle:6000,title:()=>'The Treasure Chest',introId:'chest-intro',winId:'chest-win',winDelay:4200,
  make(api){
    const {area,ctx}=api,NEED=3;let taps=0,open=false;
    const z=el('div','chz');area.appendChild(z);
    z.innerHTML=`<button class="chest" aria-label="Treasure chest"><svg viewBox="0 0 300 260"><ellipse cx="150" cy="246" rx="140" ry="12" fill="rgba(0,0,0,.35)"/>
      <rect x="30" y="120" width="240" height="120" rx="14" fill="#a0612b" stroke="#111" stroke-width="7"/><rect x="30" y="150" width="240" height="18" fill="#ffd23f" stroke="#111" stroke-width="5"/><rect x="60" y="120" width="22" height="120" fill="#ffd23f" stroke="#111" stroke-width="5"/><rect x="218" y="120" width="22" height="120" fill="#ffd23f" stroke="#111" stroke-width="5"/>
      <g class="lid"><path d="M30 122V90c0-46 54-70 120-70s120 24 120 70v32z" fill="#b8742f" stroke="#111" stroke-width="7"/><rect x="60" y="30" width="22" height="92" fill="#ffd23f" stroke="#111" stroke-width="5"/><rect x="218" y="30" width="22" height="92" fill="#ffd23f" stroke="#111" stroke-width="5"/></g>
      <g class="lock"><rect x="128" y="104" width="44" height="50" rx="8" fill="#ffd23f" stroke="#111" stroke-width="5"/><circle cx="150" cy="124" r="7" fill="#111"/><path d="M147 128h6v14h-6z" fill="#111"/></g></svg><span class="clight"></span></button>
      <div class="cgift"><div class="gmsg"><b>Happy Birthday, ${ctx.name}!</b><p>${ctx.giftMsg||'Your real present is waiting for you. Go and find it!'}</p></div></div>`;
    const ch=z.querySelector('.chest');
    ch.addEventListener('click',()=>{if(open||api.dead)return;api.poke();taps++;ch.classList.remove('shake');void ch.offsetWidth;ch.classList.add('shake');ctx.sfx.thump();api.sub(`Taps: ${taps} / ${NEED}`);
      if(taps>=NEED){open=true;ch.classList.add('opened');ctx.sfx.fanfare();setTimeout(()=>{z.classList.add('shown');const[x,y]=center(ch,api.root);sparkles(api.root,x,y,40,['#ffd23f','#fff','#ff8fd1'])},700);api.win()}});
    api.sub(`Taps: 0 / ${NEED}`);
    return{hint(){ch.classList.add('pop');setTimeout(()=>ch.classList.remove('pop'),500);api.say('chest-hint')},destroy(){},_auto(){let k=0;const t=()=>{if(k++<NEED){ch.click();setTimeout(t,400)}};t()}};
  }};

const GAMES={3:MAZE,4:CUPS,5:MEMORY,6:RESCUE,7:SPACE,8:CAKE};

window.HeroGames={open,close,has:n=>!!GAMES[n],info:(n,ctx)=>GAMES[n]&&{title:GAMES[n].title(ctx)},debug:()=>cur&&cur.inst};
})();
