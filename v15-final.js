
(()=>{
 // Delete song boxes by content as well as selectors.
 const killSongs=()=>[...document.querySelectorAll('div,section,aside')].forEach(el=>{
   const t=(el.innerText||'').trim().toLowerCase(), c=(el.className||'').toString().toLowerCase(), id=(el.id||'').toLowerCase();
   if((c.includes('music')||c.includes('song')||id.includes('music')||id.includes('song')) && el.offsetHeight<300) el.remove();
   if((/now playing|song player|background music/.test(t)) && el.offsetHeight<300) el.remove();
 });
 killSongs();

 const root=document.createElement('div');root.id='cosmo-v15';
 root.innerHTML=`
 <button id="v15-menu">☰</button>
 <section id="v15-panel"><div class="v15-head">COSMO // ORBITAL CONTROL</div><div class="v15-sub">PERSONAL SYSTEM • EFFECTS • MEMORY</div><div class="v15-grid">
 <button class="v15-tile" data-go="personal"><b>◈</b><span>Personal System</span></button>
 <button class="v15-tile" data-go="void memory"><b>⌁</b><span>Void Memory</span></button>
 <button class="v15-tile" data-go="archive"><b>▣</b><span>Archive</span></button>
 <button class="v15-tile" id="v15-dream-menu"><b>☾</b><span>Cozy Dream</span></button>
 </div><div class="v15-foot"><span>CORE <i>● LIVE</i></span><span>V15</span></div></section>
 <button id="v15-star"><i class="v15-ray"></i><i class="v15-ray r2"></i><i class="v15-ray r3"></i><i class="v15-ray r4"></i><i class="v15-ring"></i><i class="v15-ring b"></i><i class="v15-core"></i></button>
 <div id="v15-galaxy"><div class="v15-gcore"><i class="v15-arm"></i><i class="v15-arm a2"></i><i class="v15-arm a3"></i><i class="v15-arm a4"></i><i class="v15-arm a5"></i><i class="v15-center"></i></div></div>
 <div id="v15-dream"></div><div id="v15-text"><div class="v15-words">cosmo has no limits</div></div>
 <nav id="v15-dock"><button class="v15-btn" id="v15-void">✦ Void Pulse</button><button class="v15-btn" id="v15-stars">☄ Star Shower</button><button class="v15-btn" id="v15-dream-btn">☾ Cozy Dream</button></nav>`;
 document.body.append(root);

 const menu=document.getElementById('v15-menu'), panel=document.getElementById('v15-panel'), star=document.getElementById('v15-star'), galaxy=document.getElementById('v15-galaxy'), text=document.getElementById('v15-text'), dream=document.getElementById('v15-dream');
 let open=false,busy=false,voidOn=false,dreamOn=false;

 menu.onclick=()=>{if(busy)return;open=!open;panel.classList.toggle('show',open);star.classList.toggle('show',open);menu.classList.toggle('open',open);menu.textContent=open?'×':'☰'};
 function closeMenu(){open=false;panel.classList.remove('show');star.classList.remove('show');menu.classList.remove('open');menu.textContent='☰'}

 function cozy(){
   dreamOn=!dreamOn;dream.classList.toggle('show',dreamOn);document.getElementById('v15-dream-btn').classList.toggle('on',dreamOn);
   if(dreamOn){for(let i=0;i<42;i++){let d=document.createElement('i');d.className='v15-dust';d.style.left=Math.random()*100+'%';d.style.bottom=(-10+Math.random()*25)+'%';d.style.setProperty('--dx',(-80+Math.random()*160)+'px');d.style.animationDelay=Math.random()*1.8+'s';dream.append(d);setTimeout(()=>d.remove(),9000)}} else dream.innerHTML='';
 }
 document.getElementById('v15-dream-btn').onclick=cozy;document.getElementById('v15-dream-menu').onclick=cozy;
 document.getElementById('v15-void').onclick=e=>{voidOn=!voidOn;e.currentTarget.classList.toggle('on',voidOn);document.body.style.transition='background 1.2s ease';document.body.style.background=voidOn?'radial-gradient(circle at 50% 35%,#34126f 0%,#08172d 52%,#02040a 100%)':''};
 document.getElementById('v15-stars').onclick=()=>{for(let i=0;i<44;i++){let s=document.createElement('i');s.style.cssText=`position:fixed;left:${Math.random()*110}vw;top:${Math.random()*48}vh;width:${45+Math.random()*115}px;height:2px;background:linear-gradient(90deg,transparent,#fff,transparent);box-shadow:0 0 13px #fff;transform:rotate(-35deg);z-index:2147482700;pointer-events:none;animation:v15shoot ${.9+Math.random()*.8}s ease-out ${Math.random()*1.8}s forwards`;document.body.append(s);setTimeout(()=>s.remove(),4000)}};const st=document.createElement('style');st.textContent='@keyframes v15shoot{from{translate:0 0;opacity:0}12%{opacity:1}to{translate:-42vw 68vh;opacity:0}}';document.head.append(st);
 document.querySelectorAll('.v15-tile[data-go]').forEach(b=>b.onclick=()=>{let q=b.dataset.go,t=[...document.querySelectorAll('section,article,main div')].find(x=>(x.innerText||'').toLowerCase().includes(q));t?.scrollIntoView({behavior:'smooth',block:'start'});closeMenu()});

 star.onclick=()=>{
   if(busy)return;busy=true;const r=star.getBoundingClientRect(),n=document.createElement('div');n.id='v15-nova';n.style.left=(r.left+r.width/2)+'px';n.style.top=(r.top+r.height/2)+'px';document.body.append(n);closeMenu();
   setTimeout(()=>galaxy.classList.add('show'),180);
   setTimeout(()=>{galaxy.style.transition='opacity 1.8s ease,filter 1.8s ease';galaxy.style.opacity='0';galaxy.style.filter='blur(3px) brightness(1.35)'},7200);
   setTimeout(()=>{galaxy.classList.remove('show');galaxy.style.opacity='';galaxy.style.filter='';text.classList.add('show')},9100);
   setTimeout(()=>{text.classList.remove('show');n.remove();busy=false},16200);
 };
})();
