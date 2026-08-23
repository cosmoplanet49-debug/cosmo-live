/* COSMO V19 enhancement layer — clean edition, no quick system panel */
(()=>{
  const endpoint = window.COSMO_STATUS_ENDPOINT;
  const body = document.body;

  const scan = document.createElement('div');
  scan.className = 'v19-scan';
  document.body.appendChild(scan);

  function runScan(){
    scan.classList.remove('active'); void scan.offsetWidth; scan.classList.add('active');
  }
  function runPulse(){
    body.classList.remove('v19-pulse'); void body.offsetWidth; body.classList.add('v19-pulse');
    setTimeout(()=>body.classList.remove('v19-pulse'),1200);
  }

  document.getElementById('void-pulse-btn')?.addEventListener('click',runPulse);
  document.getElementById('live-scan-btn')?.addEventListener('click',runScan);

  async function syncTracker(){
    if(!endpoint) return;
    try{
      const r=await fetch(endpoint,{cache:'no-store'});
      if(!r.ok) throw new Error();
      const d=await r.json();
      const s=['online','idle','dnd','offline'].includes(String(d.status).toLowerCase())
        ? String(d.status).toLowerCase() : 'offline';
      ['online','idle','dnd','offline'].forEach(x=>body.classList.remove('v19-'+x));
      body.classList.add('v19-'+s);
      const n=document.getElementById('v19-network');
      if(n) n.textContent='TRACKER / '+s.toUpperCase();
    }catch{
      ['online','idle','dnd','offline'].forEach(x=>body.classList.remove('v19-'+x));
      body.classList.add('v19-offline');
      const n=document.getElementById('v19-network');
      if(n) n.textContent='TRACKER / RETRYING';
    }
  }

  function clock(){
    const el=document.getElementById('v19-clock');
    if(el) el.textContent=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
  }
  clock(); setInterval(clock,1000);
  syncTracker(); setInterval(syncTracker,15000);

  window.addEventListener('keydown',e=>{
    if(e.target.matches('input,textarea')) return;
    if(e.key.toLowerCase()==='v') runPulse();
    if(e.key.toLowerCase()==='s') runScan();
    if(e.key.toLowerCase()==='h') window.scrollTo({top:0,behavior:'smooth'});
  });
})();