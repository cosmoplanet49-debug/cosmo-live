
(()=>{
 const page=document.createElement('section');page.id='cosmo-v18-observatory';
 page.innerHTML=`<div class="v18-kicker">PAGE 04 // LIVE SYSTEM</div><h1 class="v18-title">COSMO <span>OBSERVATORY</span></h1><p class="v18-desc">A live control room for COSMO. This page is ready to display your Discord presence once the secure tracker endpoint is linked.</p><div class="v18-grid"><article class="v18-card"><div class="v18-live"><div class="v18-ring"><i id="v18-dot"></i></div><div><div class="v18-status-name">LIVE PRESENCE</div><div class="v18-status-text" id="v18-status">Waiting for tracker link</div></div></div><div class="v18-orbit-map"><i class="v18-planet"></i></div><div class="v18-scan"><i></i></div></article><article class="v18-card v18-mini"><div class="v18-row"><span>Discord</span><b id="v18-discord">NOT LINKED</b></div><div class="v18-row"><span>Status</span><b id="v18-state">—</b></div><div class="v18-row"><span>Last update</span><b id="v18-time">—</b></div><div class="v18-row"><span>Tracker</span><b id="v18-track">READY</b></div><button class="v18-secret" id="v18-secret">✧ ACTIVATE OBSERVATORY SIGNAL</button></article></div>`;
 document.body.append(page);
 const msg=document.createElement('div');msg.className='v18-message';msg.textContent='THE COSMOS IS WATCHING.';document.body.append(msg);
 document.querySelector('#v18-secret').onclick=()=>{msg.classList.add('show');setTimeout(()=>msg.classList.remove('show'),3600)};
 const endpoint=window.COSMO_STATUS_ENDPOINT||"";
 async function refresh(){
   const dot=document.querySelector('#v18-dot'), status=document.querySelector('#v18-status'), state=document.querySelector('#v18-state'), time=document.querySelector('#v18-time'), disc=document.querySelector('#v18-discord');
   if(!endpoint){status.textContent='Waiting for secure tracker link';state.textContent='NOT LINKED';disc.textContent='NOT LINKED';return}
   try{const r=await fetch(endpoint,{cache:'no-store'});if(!r.ok)throw Error();const d=await r.json();const s=['online','idle','dnd'].includes(d.status)?d.status:'offline';dot.className=s==='offline'?'':' '+s;status.textContent=s.toUpperCase();state.textContent=s.toUpperCase();disc.textContent='CONNECTED';time.textContent=new Date().toLocaleTimeString();document.querySelector('#v18-track').textContent='LIVE'}catch(e){status.textContent='Tracker unavailable';state.textContent='OFFLINE';document.querySelector('#v18-track').textContent='RETRYING'}}
 refresh();setInterval(refresh,15000);
})();
