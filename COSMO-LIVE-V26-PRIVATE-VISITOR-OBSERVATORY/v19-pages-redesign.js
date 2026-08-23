
/* V19.1 page experience */
(()=>{
  const state = document.getElementById('v191-sky-state');
  if(state){
    const update=()=>{state.textContent=document.body.className.includes('v19-offline')?'STANDBY':'LIVE'};
    update(); setInterval(update,3000);
  }
})();
