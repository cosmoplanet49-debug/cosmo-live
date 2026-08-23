
(()=>{
 const clickSound=()=>{
   try{const C=window.AudioContext||window.webkitAudioContext,ctx=new C(),o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(520,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(180,ctx.currentTime+.06);g.gain.setValueAtTime(.0001,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.04,ctx.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.09);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.1);setTimeout(()=>ctx.close(),200)}catch(e){}
 };
 document.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,[data-cosmo-action]'))clickSound()});

 // Upgrade title
 const title=[...document.querySelectorAll('h1,h2,.logo,.brand,.site-title,.hero-title')].find(x=>/cosmo/i.test(x.textContent||''));
 if(title&&!title.dataset.upgraded){title.dataset.upgraded=1;title.classList.add('cosmo-title-upgrade');title.innerHTML='<span class="cs-mark">CS</span><span>COSMO</span>'}

 // Star field
 const stars=document.createElement('div');stars.id='cosmo-stars';
 for(let i=0;i<90;i++){let p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.top=Math.random()*100+'%';p.style.setProperty('--t',(2+Math.random()*5)+'s');stars.appendChild(p)}
 document.body.prepend(stars);

 // Dream layer
 const dl=document.createElement('div');dl.id='cosmo-dream-layer';
 [['18%','20%',180,'#7b8cff'],['70%','15%',220,'#d69bff'],['55%','70%',240,'#77dfff'],['10%','75%',160,'#ffc8e9']].forEach((v,i)=>{const o=document.createElement('i');o.className='dream-orb';o.style.left=v[0];o.style.top=v[1];o.style.width=o.style.height=v[2]+'px';o.style.background=v[3];o.style.animationDelay=(-i*2)+'s';dl.appendChild(o)});
 document.body.append(dl);
 const dm=document.createElement('div');dm.className='dream-message';dm.textContent='☾ ENTERING THE COSMO DREAM';document.body.append(dm);

 // Windows
 const win=(id,title,kicker,text,meta,buttons=[])=>{
   const w=document.createElement('div');w.id=id;w.className='cosmo-window';
   w.innerHTML=`<div class="cosmo-panel"><button class="cosmo-close">×</button><div class="panel-kicker">${kicker}</div><h2>${title}</h2><p>${text}</p><div class="system-grid">${buttons.map(([ic,n,a])=>`<button data-action="${a}">${ic} ${n}</button>`).join('')}</div><div class="panel-meta">${meta}</div></div>`;
   w.querySelector('.cosmo-close').onclick=()=>w.classList.remove('open');w.onclick=e=>{if(e.target===w)w.classList.remove('open')};document.body.append(w);return w
 };
 const personal=win('cosmo-personal-window','PERSONAL SYSTEM','◈ PERSONAL CORE','Your COSMO identity center. Open your personal files, activity systems and visual controls from one place.','OWNER ACCESS // PERSONAL CORE ONLINE',[['◈','COSMO ID','id'],['⌁','ARCHIVE','archive'],['◉','LIVE SCAN','scan'],['✦','SPECIALS','specials']]);
 const voidw=win('cosmo-void-window','VOID SYSTEM','✦ COSMIC VOID CORE','Control the atmosphere of COSMO. Turn the star field and Void Pulse into a full cosmic environment.','VOID ENGINE // STABLE',[['🌌','VOID PULSE','void'],['✦','STAR FIELD','stars'],['☾','DREAM MODE','dream'],['⌁','NORMAL MODE','normal']]);
 const info=win('cosmo-info-window','COSMO ID','IDENTITY FILE','COSMO is your personal cosmic space for live activity, music, games and memories.','CS MARK // PERSONAL PROFILE');

 // Controls
 const hud=document.createElement('div');hud.id='cosmo-system-hud';hud.innerHTML='<span class="dot"></span><b>COSMO SYSTEM</b><span>ONLINE</span>';document.body.append(hud);
 const personalBtn=document.createElement('button');personalBtn.className='cosmo-fab';personalBtn.style.right='18px';personalBtn.style.bottom='18px';personalBtn.innerHTML='◈ PERSONAL';document.body.append(personalBtn);
 const voidBtn=document.createElement('button');voidBtn.className='cosmo-fab';voidBtn.style.right='132px';voidBtn.style.bottom='18px';voidBtn.innerHTML='✦ VOID';document.body.append(voidBtn);
 personalBtn.onclick=()=>personal.classList.add('open');voidBtn.onclick=()=>voidw.classList.add('open');

 // Existing data actions
 document.addEventListener('click',e=>{
   const a=e.target.closest('[data-cosmo-action]');if(a){const k=a.dataset.cosmoAction;if(k==='COSMO ID'){e.preventDefault();info.querySelector('h2').textContent='COSMO ID';info.querySelector('p').textContent='Your personal COSMO identity file.';info.classList.add('open')} if(k==='SYSTEM ARCHIVE'){e.preventDefault();info.querySelector('h2').textContent='COSMO ARCHIVE';info.querySelector('p').textContent='A place for future memories, logs, tracks and activity.';info.classList.add('open')} if(k==='LIVE SCAN'){e.preventDefault();info.querySelector('h2').textContent='LIVE SCAN';info.querySelector('p').textContent='Connection center for Discord, Spotify and Roblox activity.';info.classList.add('open')}}
   const b=e.target.closest('[data-action]');if(!b)return;const x=b.dataset.action;
   if(x==='id'){info.querySelector('h2').textContent='COSMO ID';info.querySelector('p').textContent='Your personal COSMO identity file.';info.classList.add('open')}
   if(x==='archive'){info.querySelector('h2').textContent='COSMO ARCHIVE';info.querySelector('p').textContent='A place for memories, logs, favorite tracks and future activity.';info.classList.add('open')}
   if(x==='scan'){info.querySelector('h2').textContent='LIVE SCAN';info.querySelector('p').textContent='Connection center for Discord, Spotify and Roblox activity.';info.classList.add('open')}
   if(x==='specials'){document.getElementById('cosmo-info-window').classList.remove('open');voidw.classList.add('open')}
   if(x==='void'||x==='stars'){document.body.classList.add('cosmo-void')}
   if(x==='dream'){document.body.classList.add('cosmo-dream');dl.classList.add('on');dm.classList.add('on');setTimeout(()=>dm.classList.remove('on'),4000)}
   if(x==='normal'){document.body.classList.remove('cosmo-void','cosmo-dream');dl.classList.remove('on');dm.classList.remove('on')}
 });
})();
