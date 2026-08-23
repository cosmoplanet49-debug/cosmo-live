
(()=>{
 // V14 deliberately does NOT hide or replace the site's existing upgraded pages.
 // It adds one isolated working control layer and removes only known duplicate legacy bars.
 document.querySelectorAll('#cosmo-command-bar,#cosmo-unified-dock,#cosmo-v12-ui,#cosmo-v13-root,#v13-bar,#cosmo-v14-root').forEach(x=>x.remove());

 const root=document.createElement('div');root.id='cosmo-v14-root';
 root.innerHTML=`
 <button id="v14-menu">☰</button>
 <div id="v14-drawer"><div class="v14-title">COSMO // QUICK ACCESS</div><div class="v14-grid">
 <button class="v14-card" data-find="personal"><b>◈</b><span>Personal</span></button>
 <button class="v14-card" data-find="void memory"><b>⌁</b><span>Void Memory</span></button>
 <button class="v14-card" data-find="archive"><b>▣</b><span>Archive</span></button>
 <button class="v14-card" id="v14-dream"><b>☾</b><span>Cozy Dream</span></button>
 </div></div>
 <button id="v14-star"><i class="v14-line"></i><i class="v14-line l2"></i><i class="v14-line l3"></i><i class="v14-line l4"></i><i class="v14-dot"></i></button>
 <div id="v14-galaxy"><div class="v14-g"><i class="v14-arm"></i><i class="v14-arm a2"></i><i class="v14-arm a3"></i><i class="v14-arm a4"></i><i class="v14-center"></i></div></div>
 <div id="v14-message"><div class="v14-words">cosmo has no limits</div></div>
 <div id="v14-bar"><button class="v14-btn" id="v14-void">✦ Void</button><button class="v14-btn" id="v14-stars">☄ Stars</button><button class="v14-btn" id="v14-dream2">☾ Dream</button><button class="v14-btn" id="v14-sound">♫ Calm</button></div>`;
 document.body.append(root);

 const menu=document.getElementById('v14-menu'),drawer=document.getElementById('v14-drawer'),star=document.getElementById('v14-star'),galaxy=document.getElementById('v14-galaxy'),msg=document.getElementById('v14-message');
 let open=false,busy=false,voidOn=false;
 menu.onclick=()=>{if(busy)return;open=!open;drawer.classList.toggle('show',open);star.classList.toggle('show',open);menu.classList.toggle('open',open);menu.textContent=open?'×':'☰';};
 function dream(){msg.classList.add('show');setTimeout(()=>msg.classList.remove('show'),6000)}
 document.getElementById('v14-dream').onclick=dream;document.getElementById('v14-dream2').onclick=dream;
 document.querySelectorAll('.v14-card[data-find]').forEach(b=>b.onclick=()=>{const q=b.dataset.find;const t=[...document.querySelectorAll('section,article,main div')].find(x=>(x.innerText||'').toLowerCase().includes(q));t?.scrollIntoView({behavior:'smooth',block:'start'});open=false;drawer.classList.remove('show');star.classList.remove('show');});
 document.getElementById('v14-void').onclick=e=>{voidOn=!voidOn;e.currentTarget.classList.toggle('on',voidOn);document.body.style.transition='background 1s ease';document.body.style.background=voidOn?'radial-gradient(circle at 50% 35%,#2c1264,#071427 55%,#02040a)':''};
 document.getElementById('v14-stars').onclick=()=>{for(let i=0;i<30;i++){let s=document.createElement('i');s.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:${Math.random()*45}vh;width:${35+Math.random()*90}px;height:2px;background:linear-gradient(90deg,transparent,#fff,transparent);box-shadow:0 0 10px #fff;transform:rotate(-35deg);z-index:2147482800;pointer-events:none;animation:v14shoot 1.4s ease-out forwards`;document.body.append(s);setTimeout(()=>s.remove(),1500)}};let st=document.createElement('style');st.textContent='@keyframes v14shoot{from{translate:0 0;opacity:0}15%{opacity:1}to{translate:-38vw 62vh;opacity:0}}';document.head.append(st);
 star.onclick=()=>{if(busy)return;busy=true;open=false;drawer.classList.remove('show');star.classList.remove('show');galaxy.classList.add('show');setTimeout(()=>{galaxy.style.transition='opacity 1.5s ease';galaxy.style.opacity='0'},6500);setTimeout(()=>{galaxy.classList.remove('show');galaxy.style.opacity='';msg.classList.add('show')},8200);setTimeout(()=>{msg.classList.remove('show');busy=false},14200)};
 let ctx=null,oscs=[],on=false;document.getElementById('v14-sound').onclick=async e=>{on=!on;e.currentTarget.classList.toggle('on',on);if(on){ctx=new (window.AudioContext||window.webkitAudioContext)();let g=ctx.createGain();g.gain.value=.035;g.connect(ctx.destination);[174,220,261.63,329.63].forEach((f,i)=>{let o=ctx.createOscillator(),gg=ctx.createGain();o.type='sine';o.frequency.value=f;gg.gain.value=.15/(i+1);o.connect(gg);gg.connect(g);o.start();oscs.push(o)});await ctx.resume();e.currentTarget.textContent='♫ ON'}else{oscs.forEach(o=>{try{o.stop()}catch(_){}});oscs=[];ctx?.close();ctx=null;e.currentTarget.textContent='♫ Calm'}};
})();
