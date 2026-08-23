
(()=>{
 // Add page 02 command deck.
 const profile=document.querySelector('#profile');
 if(profile && !document.querySelector('.personal-command-deck')){
   const deck=document.createElement('div');deck.className='personal-command-deck';
   deck.innerHTML=`
    <div class="pnode wide" data-p23="identity"><span>◈</span><strong>PERSONAL CORE</strong><small>Open identity, profile and COSMO information.</small></div>
    <div class="pnode" data-p23="status"><span>◉</span><strong>STATUS</strong><small>Presence node</small></div>
    <div class="pnode" data-p23="memory"><span>⌁</span><strong>MEMORY</strong><small>Archive node</small></div>
    <div class="pnode" data-p23="dream"><span>☾</span><strong>DREAM</strong><small>Special effect</small></div>`;
   const grid=profile.querySelector('.grid');grid?.append(deck);
 }

 // Add page 03 chips.
 const about=document.querySelector('#about');
 if(about && !document.querySelector('.cosmo-file-chips')){
   const chips=document.createElement('div');chips.className='cosmo-file-chips';
   chips.innerHTML='<button data-p23="origin">⌖ ORIGIN</button><button data-p23="philosophy">∞ COSMO CODE</button><button data-p23="dream">☾ DREAM MODE</button><button data-p23="void">✦ VOID PULSE</button>';
   about.querySelector('.about-content')?.append(chips);
 }

 // Dream visual layer.
 const layer=document.createElement('div');layer.id='cosmo-dream-v2';
 const colors=['#8876ff','#d89dff','#73d8ff','#ffb6dd'];
 colors.forEach((c,i)=>{const x=document.createElement('i');x.className='dream-cloud';x.style.background=c;x.style.left=(i*22-10)+'%';x.style.top=(i%2?45:0)+'%';x.style.setProperty('--dur',(11+i*3)+'s');x.style.setProperty('--dx',(70-i*20)+'px');x.style.setProperty('--dy',(-55+i*25)+'px');layer.append(x)});
 for(let i=0;i<75;i++){const st=document.createElement('i');st.className='dream-star';st.style.left=Math.random()*100+'%';st.style.top=Math.random()*100+'%';st.style.setProperty('--d',(1.8+Math.random()*3.5)+'s');layer.append(st)}
 document.body.append(layer);
 const whisper=document.createElement('div');whisper.className='dream-whisper';document.body.append(whisper);

 function softPop(){
   try{const A=window.AudioContext||window.webkitAudioContext,c=new A(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(420,c.currentTime);o.frequency.exponentialRampToValueAtTime(650,c.currentTime+.12);g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.035,c.currentTime+.015);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.18);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.2);setTimeout(()=>c.close(),350)}catch(e){}
 }
 function dream(){
   const on=layer.classList.toggle('on');document.body.classList.toggle('cosmo-dream-v2',on);
   if(on){softPop();whisper.textContent='☾ YOU ARE NOW DRIFTING THROUGH A COSMO DREAM ☾';whisper.classList.remove('on');void whisper.offsetWidth;whisper.classList.add('on')}
 }
 document.addEventListener('click',e=>{
   const t=e.target.closest('[data-p23]');if(!t)return;
   const a=t.dataset.p23;softPop();
   if(a==='dream')dream();
   if(a==='void'){document.body.classList.toggle('cosmo-void')}
   if(a==='identity')alert('◈ PERSONAL CORE\n\nCOSMO identity systems are online.');
   if(a==='status')alert('◉ STATUS NODE\n\nPresence monitoring is ready.');
   if(a==='memory')alert('⌁ MEMORY NODE\n\nArchive systems are ready for future live events.');
   if(a==='origin')alert('⌖ ORIGIN\n\nCOSMIC VOID — the starting point of COSMO.');
   if(a==='philosophy')alert('∞ COSMO CODE\n\nKeep moving. Keep exploring. Leave a trace.');
 });
})();
