const VIDEO_ID='ZST8nLbVO34';let yt=null,ready=false,pending=false;
const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);
window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('yt',{videoId:VIDEO_ID,playerVars:{autoplay:0,controls:1,rel:0,modestbranding:1,playsinline:1},events:{onReady:()=>{ready=true;if(pending)play()},onStateChange:e=>{if(!window.YT)return;const x=document.getElementById('state');if(e.data===YT.PlayerState.PLAYING){x.textContent='PLAYING';setPlaying(true);syncNow()}
if(e.data===YT.PlayerState.PAUSED){x.textContent='PAUSED';setPlaying(false);syncNow()}
if(e.data===YT.PlayerState.ENDED){x.textContent='ENDED';setPlaying(false);syncNow()}
if(e.data===YT.PlayerState.BUFFERING)x.textContent='BUFFERING'}}})};
function syncNow(){
 if(!yt||!ready)return;
 const data=yt.getVideoData?yt.getVideoData():{};
 const title=data.title||'Being a New Kind of Love';
 document.getElementById('trackName').textContent=title;
 document.getElementById('miniTitle').textContent=title;
 document.getElementById('nowTitle').innerHTML=title+' <span>— YouTube</span>';
 document.getElementById('trackTime').textContent=format(yt.getCurrentTime())+' / '+format(yt.getDuration());
}
function format(s){if(!s||!isFinite(s))return'00:00';s=Math.floor(s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function setPlaying(on){document.getElementById('eq').classList.toggle('playing',on);document.getElementById('trackState').textContent=on?'PLAYING':'PAUSED';document.getElementById('miniState').textContent=on?'PLAYING':'001'}
function play(){document.getElementById('player').classList.add('open');if(!ready){pending=true;document.getElementById('state').textContent='LOADING';return}yt.playVideo();syncNow()}
function pause(){if(ready)yt.pauseVideo()}
setInterval(syncNow,1000)
document.getElementById('play').onclick=play;document.getElementById('pause').onclick=pause;document.getElementById('close').onclick=()=>document.getElementById('player').style.display='none';
let drag=false,dx=0,dy=0,p=document.getElementById('player'),h=document.getElementById('drag');h.onpointerdown=e=>{drag=true;let r=p.getBoundingClientRect();dx=e.clientX-r.left;dy=e.clientY-r.top;h.setPointerCapture(e.pointerId)};h.onpointermove=e=>{if(!drag)return;p.style.left=Math.max(0,Math.min(innerWidth-p.offsetWidth,e.clientX-dx))+'px';p.style.top=Math.max(70,Math.min(innerHeight-p.offsetHeight,e.clientY-dy))+'px';p.style.right='auto';p.style.bottom='auto'};h.onpointerup=()=>drag=false;
const PRESENCE_ENDPOINT='';async function presence(){if(!PRESENCE_ENDPOINT)return;try{let d=await fetch(PRESENCE_ENDPOINT,{cache:'no-store'}).then(r=>r.json()),on=!!d.online;document.getElementById('presence').classList.toggle('online',on);document.getElementById('presenceText').textContent=on?'ONLINE':'OFFLINE';document.getElementById('bigStatus').textContent=on?'ONLINE':'OFFLINE';document.getElementById('moduleStatus').textContent=on?'ONLINE':'OFFLINE';document.getElementById('bigStatus').textContent=on?'ONLINE':'OFFLINE'}catch{}}presence();setInterval(presence,30000);

// COSMO live activity client. Set LIVE_ENDPOINT to your backend WebSocket URL.
const LIVE_ENDPOINT = `${location.protocol==='https:'?'wss':'ws'}://${location.host}/live`;
let liveSocket;
function addEvent(icon,title,detail){
 const feed=document.getElementById('eventFeed'); const row=document.createElement('div'); row.className='event';
 row.innerHTML=`<i>${icon}</i><span><b>${title}</b><small>${detail}</small></span><em>NOW</em>`;
 feed.prepend(row); while(feed.children.length>6)feed.lastElementChild.remove();
}
function renderActivity(d){
 const online=d.status && d.status!=='offline';
 document.getElementById('activityName').textContent=d.activity?.name || (online?'ONLINE':'NO CURRENT ACTIVITY');
 document.getElementById('activityType').textContent=d.activity?.type || 'COSMO';
 document.getElementById('activityDetails').textContent=d.activity?.details || d.activity?.state || (online?'No activity details':'Connect live backend');
 document.getElementById('activityState').textContent=d.activity?.state || d.status?.toUpperCase() || 'OFFLINE';
 document.getElementById('activityPlatform').textContent=Object.keys(d.client_status||{}).join(' / ')||'--';
 document.getElementById('activityTime').textContent=d.activity?.elapsed||'--:--';
 document.getElementById('activityIcon').textContent=d.activity?.icon||'✦';
 document.getElementById('feedStatus').textContent=online?'CONNECTED / LIVE':'OFFLINE';
 document.getElementById('connectionBadge').textContent='LIVE';
 document.getElementById('moduleStatus')?.replaceChildren(document.createTextNode(online?'ONLINE':'OFFLINE'));
}
function connectLive(){
 if(!LIVE_ENDPOINT){document.getElementById('connectionBadge').textContent='LOCAL';return}
 try{
  liveSocket=new WebSocket(LIVE_ENDPOINT);
  liveSocket.onopen=()=>{document.getElementById('connectionBadge').textContent='LIVE';document.getElementById('feedStatus').textContent='CONNECTED / LIVE';addEvent('⚡','LIVE LINK CONNECTED','COSMO activity stream is online')};
  liveSocket.onmessage=e=>{try{const d=JSON.parse(e.data);renderActivity(d);if(d.event)addEvent(d.event.icon||'✦',d.event.title||'ACTIVITY',d.event.detail||'Updated just now')}catch{}};
  liveSocket.onclose=()=>{document.getElementById('connectionBadge').textContent='RECONNECTING';document.getElementById('feedStatus').textContent='WAITING FOR CONNECTION';setTimeout(connectLive,3000)};
 }catch{}
}
connectLive();

function updateDashboard(){
 const s=document.getElementById('presenceText')?.textContent||'OFFLINE';
 const a=document.getElementById('activityName')?.textContent||'NONE';
 document.getElementById('dashStatus').textContent=s;
 document.getElementById('dashActivity').textContent=a.length>18?a.slice(0,18)+'…':a;
 document.getElementById('dashAudio').textContent=document.getElementById('trackState')?.textContent||'READY';
}
setInterval(updateDashboard,700);

// COSMO cursor
(()=>{
 const dot=document.getElementById('cosmoCursor'), ring=document.getElementById('cosmoCursorRing');
 if(!dot||!ring)return;
 let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;dot.style.left=x+'px';dot.style.top=y+'px'});
 const loop=()=>{rx+=(x-rx)*.18;ry+=(y-ry)*.18;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)};loop();
 document.querySelectorAll('a,button,[role="button"],input,.player').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('cursor-hover'));
  el.addEventListener('pointerdown',()=>{document.body.classList.add('cursor-click');setTimeout(()=>document.body.classList.remove('cursor-click'),180)});
 });
})();
function updateIntegrationCards(){
 const d=document.getElementById('connectionBadge')?.textContent||'LOCAL';
 const ds=document.getElementById('presenceText')?.textContent||'OFFLINE';
 const ms=document.getElementById('trackState')?.textContent||'READY';
 document.getElementById('intSocket').textContent=d;
 document.getElementById('intSocketState').textContent=d==='LIVE'?'CONNECTED':'LOCAL / NOT CONNECTED';
 document.getElementById('intDiscord').textContent=ds;
 document.getElementById('intDiscordState').textContent=ds==='ONLINE'?'LIVE PRESENCE':'WAITING FOR BOT';
 document.getElementById('intMusic').textContent=document.getElementById('trackName')?.textContent||'VOID RADIO';
 document.getElementById('intMusicState').textContent=ms;
}
setInterval(updateIntegrationCards,800);
