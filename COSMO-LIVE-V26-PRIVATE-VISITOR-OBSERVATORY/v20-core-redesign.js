/* COSMO V20 home/module interactions */
(()=>{
  const title = document.querySelector('.v20-cosmo-title');
  if(title){
    title.querySelectorAll('span').forEach((letter,i)=>{
      letter.addEventListener('mouseenter',()=>letter.style.filter='brightness(1.35) drop-shadow(0 0 12px rgba(112,211,255,.45))');
      letter.addEventListener('mouseleave',()=>letter.style.filter='');
    });
  }
})();