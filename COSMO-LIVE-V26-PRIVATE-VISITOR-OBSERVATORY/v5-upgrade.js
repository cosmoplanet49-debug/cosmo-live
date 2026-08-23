
(()=>{
  /* Calm ambient loop — gentle bell pad generated in-browser after a click */
  const musicBtn=document.getElementById('cosmo-music-unified');
  let audioCtx=null, musicMaster=null, musicOn=false, musicTimer=null, padNodes=[];
  function note(freq,when,dur,vol,type='sine'){
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type=type;o.frequency.value=freq;
    g.gain.setValueAtTime(.0001,when);
    g.gain.linearRampToValueAtTime(vol,when+.18);
    g.gain.exponentialRampToValueAtTime(.0001,when+dur);
    o.connect(g).connect(musicMaster);o.start(when);o.stop(when+dur+.05);
  }
  function scheduleCalm(){
    if(!musicOn)return;
    const t=audioCtx.currentTime+.05;
    // Cozy, slow major/minor suspended progression.
    [[220,277.18,329.63],[196,246.94,293.66],[174.61,220,261.63],[196,246.94,329.63]].forEach((chord,ci)=>{
      chord.forEach((f,i)=>note(f,t+ci*3.2,3.8,.009,'sine'));
      note(chord[2]*2,t+ci*3.2+.65,1.25,.012,'triangle');
      note(chord[1]*2,t+ci*3.2+1.7,1.1,.009,'triangle');
    });
    musicTimer=setTimeout(scheduleCalm,12800);
  }
  function startMusic(){
    if(musicOn)return;
    audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended')audioCtx.resume();
    musicMaster=audioCtx.createGain();musicMaster.gain.value=.9;musicMaster.connect(audioCtx.destination);
    musicOn=true;scheduleCalm();
    if(musicBtn){musicBtn.textContent='♫ AMBIENT: ON';musicBtn.classList.add('playing')}
  }
  function stopMusic(){
    musicOn=false;clearTimeout(musicTimer);
    try{musicMaster?.disconnect()}catch(e){}
    if(musicBtn){musicBtn.textContent='♫ AMBIENT: OFF';musicBtn.classList.remove('playing')}
  }
  if(musicBtn){
    // Replace previous handler so the calm song is reliable.
    musicBtn.onclick=(e)=>{e.preventDefault();musicOn?stopMusic():startMusic()};
  }

  /* Better star shower */
  const shower=document.getElementById('cosmo-star-shower');
  const label=document.createElement('div');label.id='cosmo-shower-label';label.textContent='✦ CELESTIAL STAR SHOWER ACTIVE';document.body.append(label);
  let showerOn=false, showerTimer=null, showerWave=null;
  function burst(x,y){
    const b=document.createElement('i');b.className='star-burst';b.style.left=x+'px';b.style.top=y+'px';shower.append(b);setTimeout(()=>b.remove(),900);
  }
  function meteor(){
    if(!showerOn)return;
    const m=document.createElement('i');m.className='shooting-star';
    if(Math.random()>.72)m.classList.add('gold');
    m.style.setProperty('--len',(110+Math.random()*220)+'px');
    m.style.left=(-20+Math.random()*95)+'vw';
    m.style.top=(-18+Math.random()*80)+'vh';
    m.style.setProperty('--dur',(.75+Math.random()*1.55)+'s');
    shower.append(m);
    const dur=1600;
    setTimeout(()=>{const r=m.getBoundingClientRect();burst(r.right,r.bottom);m.remove()},dur);
  }
  function startShower(){
    if(!shower)return;
    showerOn=true;shower.classList.add('on');label.classList.add('on');
    // Opening wave.
    for(let i=0;i<18;i++)setTimeout(meteor,i*85);
    showerTimer=setInterval(()=>{meteor();if(Math.random()>.45)setTimeout(meteor,130);if(Math.random()>.78)setTimeout(meteor,310)},650);
  }
  function stopShower(){
    showerOn=false;shower?.classList.remove('on');label.classList.remove('on');clearInterval(showerTimer);
  }

  // Intercept the Star Shower menu item and replace earlier implementation.
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-ue="stars"]');
    if(!b)return;
    e.preventDefault();e.stopImmediatePropagation();
    showerOn?stopShower():startShower();
  },true);

  // Add small progress accents to Void Memory cards.
  document.querySelectorAll('#void-memory .vm-card').forEach((card,i)=>{
    if(!card.querySelector('.vm-progress')){
      const p=document.createElement('div');p.className='vm-progress';
      const fill=document.createElement('i');fill.style.setProperty('--p',[78,56,64,35][i%4]+'%');
      p.append(fill);card.append(p);
    }
  });
})();
