
(()=>{
 const body=document.body;
 const v=document.createElement('div');v.id='cosmo-vfx';body.append(v);
 for(let i=0;i<38;i++){let s=document.createElement('i');s.className='cosmo-star';s.style.left=Math.random()*100+'%';s.style.animationDuration=(8+Math.random()*14)+'s';s.style.animationDelay=(-Math.random()*20)+'s';v.append(s)}
 const dock=document.createElement('div');dock.className='cosmo-dock';
 dock.innerHTML='<button title="Home">⌂</button><button title="Live status">◉</button><button title="Music">♫</button><button title="Profile">◆</button><button title="Commands">⌘</button>';
 body.append(dock);
 const modal=document.createElement('div');modal.className='cosmo-modal';
 modal.innerHTML='<div class="modal-card"><h2 id="cmTitle">COSMO</h2><div id="cmBody"></div><p><button id="cmClose">CLOSE</button></p></div>';body.append(modal);
 const show=(title,html)=>{modal.querySelector('#cmTitle').textContent=title;modal.querySelector('#cmBody').innerHTML=html;modal.classList.add('show')};
 modal.querySelector('#cmClose').onclick=()=>modal.classList.remove('show');
 modal.onclick=e=>{if(e.target===modal)modal.classList.remove('show')};
 dock.children[0].onclick=()=>scrollTo({top:0,behavior:'smooth'});
 dock.children[1].onclick=()=>document.getElementById('cosmo-live-panel')?.scrollIntoView({behavior:'smooth'});
 dock.children[2].onclick=()=>location.href='/spotify/login';
 dock.children[3].onclick=()=>show('COSMO IDENTITY','<p>✦ COSMO</p><ul><li>185 CM</li><li>20 YEARS</li><li>IDENTITY: COSMIC VOID</li><li>15,000+ YEARS OF LIVING</li></ul>');
 dock.children[4].onclick=()=>show('COSMO COMMANDS','<p>⌂ Home &nbsp; ◉ Live &nbsp; ♫ Spotify &nbsp; ◆ Profile</p><p>Every live service connects through the private COSMO backend. No secret is exposed to visitors.</p>');
 document.addEventListener('click',e=>{let x=document.createElement('i');x.className='cosmo-click';x.style.left=e.clientX+'px';x.style.top=e.clientY+'px';body.append(x);setTimeout(()=>x.remove(),750)});
 const strip=document.createElement('div');strip.className='cosmo-status-strip';strip.textContent='✦ COSMO CORE / INITIALIZING';body.append(strip);
 window.cosmoSetCore=t=>strip.textContent='✦ COSMO CORE / '+t;
})();
