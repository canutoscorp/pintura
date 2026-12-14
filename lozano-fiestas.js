/* Efectos locales y breves: sin fotos, servicios externos ni consultas. */
(()=>{
 let offered=[],scene=null,raf=0,timer=null,activeKey='',activeRows=[],lastTime=0;const seen=new Set();const reduced=()=>window.matchMedia?.('(prefers-reduced-motion:reduce)').matches;

 const themes={
  women:{mode:'flowers',icons:['🌷','♀','✦'],colors:['#dcafff','#f0b4dd','#dcc8ff'],wish:'Reconocimiento, respeto e igualdad para todas las mujeres.'},
  children:{mode:'bubbles',icons:['🎈','🪁','⭐'],colors:['#8deaf5','#ffb9d9','#ffe18a'],wish:'Que nunca falten los juegos, las sonrisas y los sueños.'},
  painters:{mode:'paint',icons:['🖌️','🎨','🏠'],colors:['#70d9ed','#a7a1f2','#ffcf85'],wish:'¡Gracias por poner talento y color en cada casa!'},
  mothers:{mode:'hearts',icons:['🌹','💐','♥'],colors:['#f3a6c5','#ffc1b9','#fbd899'],wish:'Con todo nuestro cariño para las mamás y sus familias.'},
  fathers:{mode:'stars',icons:['👨‍👧','🏅','⭐'],colors:['#f1d28d','#9bc7ec','#f5e9c7'],wish:'Gracias por su amor, esfuerzo y dedicación a la familia.'},
  engineers:{mode:'blueprint',icons:['⚙','📐','🏗️'],colors:['#94e7f5','#a6c5fb','#d5faff'],wish:'Ideas, precisión y talento que construyen el futuro.'},
  usa:{mode:'fireworks',icons:['🇺🇸','★','🎆'],colors:['#ff9299','#f5f8ff','#82bcff'],wish:'Un feliz Día de la Independencia junto a sus familias.'},
  mexico:{mode:'ribbons',icons:['🇲🇽','✦','🎉'],colors:['#8de0b5','#fff8dc','#f58e98'],wish:'¡Celebramos nuestras raíces con orgullo y alegría!'},
  men:{mode:'orbits',icons:['🤝','✦','🧭'],colors:['#8bd6ce','#e9bf83','#b3e8db'],wish:'Por su bienestar, su esfuerzo y el respeto en nuestro equipo.'},
  labor:{mode:'sparks',icons:['🛠️','⚙','🏠'],colors:['#ffc780','#94c9eb','#ffe7b4'],wish:'Un reconocimiento al trabajo que hacemos juntos cada día.'},
  thanksgiving:{mode:'leaves',icons:['🍂','🎃','🍁'],colors:['#eeb171','#e39164','#f5d799'],wish:'Gracias por formar parte de esta gran familia de trabajo.'},
  innocents:{mode:'confetti',icons:['😄','🎭','🎊'],colors:['#d6b3fc','#8fe5ec','#ffdca1'],wish:'Que hoy no falten las sonrisas y el buen humor.'},
  'clock-forward':{mode:'sun',icons:['☀','🕒','↗'],colors:['#f7d88a','#97d7f2','#fff3c1'],wish:'Hoy adelantamos una hora: de 2:00 a. m. a 3:00 a. m.'},
  'clock-back':{mode:'moon',icons:['☾','🕒','↶'],colors:['#b9baf0','#9edbeb','#ede0a2'],wish:'Hoy atrasamos una hora: de 2:00 a. m. a 1:00 a. m.'},
  'christmas-eve':{mode:'twinkle',icons:['⭐','🕯️','✨'],colors:['#f6d68d','#e5f4f5','#e8c490'],wish:'Una Nochebuena de paz. Mañana celebramos Navidad.'},
  'new-year-eve':{mode:'orbits',icons:['🥂','⌛','✦'],colors:['#f6d99a','#cab9fa','#f4e7c0'],wish:'Mañana comienza un nuevo año lleno de oportunidades.'}
 };
 function describe(rows){const effects=rows.filter(r=>r.effect);const kind=['christmas','new-year','guadalupe','birthday'].find(k=>effects.some(r=>r.effect===k))||effects[0]?.effect;return {kind,theme:themes[kind]||null,family:effects.find(r=>r.signature),primary:effects.find(r=>r.effect===kind)||effects[0]};}

 const key=rows=>'lozano-screen-party-v1:'+rows.map(r=>r.date+':'+r.id).join('|');
 const remembered=k=>{try{return seen.has(k)||localStorage.getItem(k)==='1';}catch{return seen.has(k);}};
 const remember=k=>{seen.add(k);try{localStorage.setItem(k,'1');}catch{}};
 function eligible(){const box=document.getElementById('connectedHolidayNotice');return !document.hidden&&!document.body.classList.contains('lp-access-gated')&&!document.body.classList.contains('connected-new-view')&&box?.getClientRects().length&&box.childElementCount&&!document.querySelector('dialog[open]');}
 function stop(){cancelAnimationFrame(raf);raf=0;clearTimeout(timer);timer=null;scene?.remove();scene=null;activeKey='';activeRows=[];}
 function play(rows,manual=false){const effects=rows.filter(r=>r.effect);if(!effects.length||!eligible()||reduced())return false;const today=window.LozanoCalendar?.dateParts(new Date()).key;if(today&&rows.some(r=>r.date!==today))return false;const id=key(rows);if(scene&&activeKey===id&&!manual)return false;if(!manual&&remembered(id))return false;stop();remember(id);activeKey=id;
  const {kind,theme,family,primary}=describe(rows),year=(rows[0].date||'').slice(0,4);activeRows=rows;
  scene=document.createElement('section');scene.id='lozanoFestiveScene';scene.className='festive-scene festive-'+kind;scene.setAttribute('aria-label','Animación de celebración');const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');scene.appendChild(canvas);
  const greeting=document.createElement('div');greeting.className='festive-greeting';const label=document.createElement('span');label.className='festive-eyebrow';label.textContent=kind==='birthday'?'UN DÍA MUY ESPECIAL':'LOZANO PAINTING';const title=document.createElement('strong');title.textContent=kind==='christmas'?'¡Feliz Navidad!':kind==='new-year'?'¡Feliz '+year+'!':kind==='guadalupe'?'Virgen de Guadalupe':theme?primary.title:family?.title||'¡Feliz cumpleaños!';greeting.append(label,title);
  const wish=document.createElement('p');wish.textContent=family&&kind!=='birthday'?family.title:theme?theme.wish:kind==='guadalupe'?'Con fe, gratitud y esperanza. Que nunca falten la paz y la unión en nuestras familias.':kind==='christmas'?'Que la paz y la alegría iluminen tu hogar.':kind==='new-year'?'Un nuevo año, nuevos sueños por cumplir.':'Que hoy te rodeen el amor y las sonrisas.';greeting.appendChild(wish);if(family){const signature=document.createElement('small');signature.textContent='Con todo el cariño de tu papá';greeting.appendChild(signature);}scene.appendChild(greeting);
  const close=document.createElement('button');close.type='button';close.className='festive-skip';close.textContent='× Cerrar animación';close.onclick=stop;scene.appendChild(close);
  if(kind==='christmas'){const lights=document.createElement('div');lights.className='festive-lights';lights.setAttribute('aria-hidden','true');for(let i=0;i<18;i++){const bulb=document.createElement('i');bulb.style.setProperty('--bulb',String(i%4));bulb.style.animationDelay=(i%5)*.3+'s';lights.appendChild(bulb);}scene.appendChild(lights);const tree=document.createElement('div');tree.className='festive-tree';tree.setAttribute('aria-hidden','true');tree.innerHTML='<span>★</span><i></i><i></i><i></i><b></b><em>✦ · ✦ · ✦</em>';scene.appendChild(tree);}
  if(kind==='guadalupe'){const roses=document.createElement('div');roses.className='festive-roses';roses.setAttribute('aria-hidden','true');roses.innerHTML='<span>🌹</span><span>🌹</span><span>✦</span><span>✦</span>';scene.appendChild(roses);const candles=document.createElement('div');candles.className='festive-candles';candles.setAttribute('aria-hidden','true');candles.innerHTML='<i></i><i></i><i></i>';scene.appendChild(candles);}
  if(kind==='birthday'||kind==='children'||family){const balloons=document.createElement('div');balloons.className='festive-balloons';balloons.setAttribute('aria-hidden','true');for(let i=0;i<6;i++){const b=document.createElement('i');b.style.setProperty('--balloon',String(i));balloons.appendChild(b);}scene.appendChild(balloons);}
  if(theme){
   scene.classList.add('festive-themed');theme.colors.forEach((c,i)=>scene.style.setProperty('--theme-'+i,c));
   const ornaments=document.createElement('div');ornaments.className='festive-ornaments';ornaments.setAttribute('aria-hidden','true');for(let i=0;i<6;i++){const token=document.createElement('span');token.textContent=theme.icons[i%theme.icons.length];token.style.setProperty('--ornament',i);ornaments.appendChild(token);}scene.appendChild(ornaments);
   const emblem=document.createElement('div');emblem.className='festive-emblem';emblem.setAttribute('aria-hidden','true');emblem.textContent=theme.icons[0];greeting.prepend(emblem);
   if(kind==='painters'){const roller=document.createElement('div');roller.className='festive-roller';roller.setAttribute('aria-hidden','true');roller.innerHTML='<i></i><b></b><span></span>';scene.appendChild(roller);}
   if(kind==='engineers'){const grid=document.createElement('div');grid.className='festive-blueprint';grid.setAttribute('aria-hidden','true');grid.innerHTML='<i></i><i></i><i></i><span>⚙</span>';scene.appendChild(grid);}
   if(kind==='usa'||kind==='mexico'){const flag=document.createElement('div');flag.className='festive-flag flag-'+kind;flag.setAttribute('aria-hidden','true');flag.textContent=kind==='mexico'?'🇲🇽':'🇺🇸';scene.appendChild(flag);}
   if(kind==='fathers'||kind==='men'){const medal=document.createElement('div');medal.className='festive-medal';medal.setAttribute('aria-hidden','true');medal.textContent=kind==='fathers'?'★':'✦';scene.appendChild(medal);}
   if(kind==='clock-forward'||kind==='clock-back'||kind==='new-year-eve'){const clock=document.createElement('div');clock.className='festive-clock';clock.setAttribute('aria-hidden','true');clock.innerHTML='<i></i><b></b><span></span>';const face=clock.querySelector('span');face.textContent=kind==='clock-forward'?'+1 h':kind==='clock-back'?'−1 h':String(Number(year)+1);scene.appendChild(clock);}
  }
  if(rows.length>1){const other=rows.filter(r=>r.id!==primary?.id&&!r.signature);if(other.length){const extra=document.createElement('p');extra.className='festive-also';extra.textContent=other.map(r=>r.icon+' '+r.title).join(' · ');greeting.appendChild(extra);}}
  document.body.appendChild(scene);let paint;try{paint=canvas.getContext('2d');}catch{}if(!paint){stop();return false;}let width=0,height=0,dpr=1;
  function resize(){width=window.innerWidth;height=window.innerHeight;dpr=Math.min(window.devicePixelRatio||1,1.5);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);paint.setTransform(dpr,0,0,dpr,0,0);}
  resize();const flakes=Array.from({length:width<600?55:95},()=>({x:Math.random()*width,y:Math.random()*height,r:Math.random()*2+.7,s:Math.random()*35+22,phase:Math.random()*6.28}));let particles=[],lastBurst=-1000,start=performance.now();lastTime=start;
  const colors=theme?theme.colors:kind==='new-year'?['#ffdc79','#76e6ff','#d7a3ff','#ff9bb6']:['#ffd87c','#e899ff','#8ce6ed','#ff9dca'];
  function burst(now){const x=width*(.15+Math.random()*.7),y=height*(.12+Math.random()*.45),color=colors[Math.floor(Math.random()*colors.length)],count=width<600?40:65;for(let i=0;i<count;i++){const angle=i/count*Math.PI*2,speed=35+Math.random()*105;particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,decay:.45+Math.random()*.28,color});}lastBurst=now;}
  function drawTheme(now,dt){
   const mode=theme.mode;
   if(mode==='blueprint'){const points=flakes.slice(0,24);for(let i=0;i<points.length;i++){const f=points[i],y=f.y+Math.sin(now/1800+f.phase)*12;paint.strokeStyle='#9be9f244';paint.fillStyle='#b0eeff';paint.lineWidth=1;paint.beginPath();paint.arc(f.x,y,2,0,Math.PI*2);paint.fill();if(i&&Math.abs(f.x-points[i-1].x)<180){paint.beginPath();paint.moveTo(f.x,y);paint.lineTo(points[i-1].x,points[i-1].y);paint.stroke();}}return;}
   for(let i=0;i<flakes.length;i++){const f=flakes[i],rise=['stars','orbits','bubbles','sun','moon'].includes(mode);f.y+=f.s*dt*(rise?-1:1);f.x+=Math.sin(now/1700+f.phase)*14*dt;if(f.y>height+15)f.y=-15;if(f.y<-15)f.y=height+15;if(f.x>width+20)f.x=-20;if(f.x<-20)f.x=width+20;paint.save();paint.translate(f.x,f.y);paint.rotate(f.phase+now/2800);paint.fillStyle=colors[i%colors.length];paint.strokeStyle=colors[i%colors.length];paint.lineWidth=1.1;
    if(mode==='hearts'){paint.scale(f.r*1.7,f.r*1.7);paint.beginPath();paint.moveTo(0,1);paint.bezierCurveTo(-4,-2,-2,-4,0,-2);paint.bezierCurveTo(2,-4,4,-2,0,1);paint.fill();}
    else if(mode==='flowers'){for(let n=0;n<5;n++){paint.rotate(Math.PI*2/5);paint.beginPath();paint.ellipse(0,-f.r*1.6,f.r*.9,f.r*1.7,0,0,Math.PI*2);paint.fill();}paint.fillStyle='#fff0bf';paint.beginPath();paint.arc(0,0,f.r*.7,0,Math.PI*2);paint.fill();}
    else if(mode==='leaves'){paint.beginPath();paint.ellipse(0,0,f.r*2.6,f.r*1.3,0,0,Math.PI*2);paint.fill();paint.strokeStyle='#885b3c';paint.beginPath();paint.moveTo(-f.r*2,0);paint.lineTo(f.r*2,0);paint.stroke();}
    else if(mode==='bubbles'||mode==='orbits'){paint.globalAlpha=.65;paint.beginPath();paint.arc(0,0,f.r*(mode==='bubbles'?3:2),0,Math.PI*2);paint.stroke();paint.fillRect(-f.r,-f.r,1,1);}
    else if(mode==='stars'||mode==='sun'||mode==='moon'||mode==='twinkle'){const r=f.r*2;paint.globalAlpha=.5+.5*Math.sin(now/1100+f.phase)**2;paint.beginPath();paint.moveTo(0,-r);paint.lineTo(r*.35,-r*.3);paint.lineTo(r,0);paint.lineTo(r*.35,r*.3);paint.lineTo(0,r);paint.lineTo(-r*.35,r*.3);paint.lineTo(-r,0);paint.lineTo(-r*.35,-r*.3);paint.closePath();paint.fill();}
    else if(mode==='sparks'){paint.beginPath();paint.moveTo(-f.r*3,0);paint.lineTo(f.r*3,0);paint.stroke();}
    else if(mode==='paint'){paint.globalAlpha=.65;paint.beginPath();if(paint.roundRect)paint.roundRect(-f.r*2,-f.r*5,f.r*4,f.r*10,3);else paint.rect(-f.r*2,-f.r*5,f.r*4,f.r*10);paint.fill();}
    else{paint.fillRect(-f.r,-f.r*2,f.r*2,f.r*4);}
    paint.restore();
   }
  }
  function frame(now){if(!scene)return;if(document.hidden||!eligible()||reduced()){stop();return;}const dt=Math.min((now-lastTime)/1000,.05);lastTime=now;paint.clearRect(0,0,width,height);
   if(kind==='christmas'||kind==='guadalupe'){for(const f of flakes){f.y+=f.s*dt;f.x+=Math.sin(now/1300+f.phase)*12*dt;if(f.y>height+4){f.y=-4;f.x=Math.random()*width;}paint.beginPath();paint.fillStyle=kind==='guadalupe'?(f.phase>3?'rgba(255,212,128,.8)':'rgba(244,159,184,.8)'):'rgba(235,251,255,.8)';if(kind==='guadalupe')paint.ellipse(f.x,f.y,f.r*1.5,f.r*.8,f.phase+now/2400,0,Math.PI*2);else paint.arc(f.x,f.y,f.r,0,Math.PI*2);paint.fill();}}
   else if(theme&&theme.mode!=='fireworks'){drawTheme(now,dt);}
   else{if(now-lastBurst>(kind==='new-year'?800:1150))burst(now);particles=particles.filter(p=>p.life>0);for(const p of particles){p.life-=p.decay*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=24*dt;p.vx*=.99;paint.globalAlpha=Math.max(0,p.life);paint.fillStyle=p.color;if(kind==='birthday')paint.fillRect(p.x,p.y,3,6);else{paint.beginPath();paint.arc(p.x,p.y,1.7,0,Math.PI*2);paint.fill();}}paint.globalAlpha=1;}
   if(now-start>9500){stop();return;}raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);timer=setTimeout(stop,10000);return true;
 }
 function offer(rows){if(scene&&activeRows.some(a=>!rows.some(r=>a.id===r.id&&a.date===r.date)))stop();offered=rows;if(!scene)play(rows);}
 function check(){if(scene&&!eligible())stop();else if(!scene)play(offered);}
 window.LozanoFestive={offer,play,stop,describe};document.addEventListener('visibilitychange',check);window.addEventListener('lozano-auth-closed',stop);window.addEventListener('lozano-auth-ready',()=>queueMicrotask(check));window.addEventListener('keydown',e=>{if(e.key==='Escape')stop();});window.addEventListener('resize',stop);window.addEventListener('pagehide',stop);
 // Solo observa cambios locales de pantalla/acceso y diálogos; no hace solicitudes.
 if(typeof MutationObserver!=='undefined'){let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;check();});}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class','open','hidden']});}
 window.matchMedia?.('(prefers-reduced-motion:reduce)').addEventListener?.('change',e=>{if(e.matches)stop();});
})();
