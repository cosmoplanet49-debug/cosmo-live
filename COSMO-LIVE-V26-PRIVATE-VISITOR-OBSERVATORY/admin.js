(() => {
  "use strict";
  const TRACKER = "https://cosmo-discord-tracker.onrender.com";
  const login = document.getElementById("login");
  const dashboard = document.getElementById("dashboard");
  const form = document.getElementById("loginForm");
  const keyInput = document.getElementById("adminKey");
  const error = document.getElementById("loginError");

  const token = () => sessionStorage.getItem("cosmo_admin_key") || "";
  const set = (id,v) => { const el=document.getElementById(id); if(el) el.textContent=v; };

  function showDashboard(){ login.classList.add("hidden"); dashboard.classList.remove("hidden"); }
  function showLogin(){ dashboard.classList.add("hidden"); login.classList.remove("hidden"); }

  function render(data){
    set("totalVisits", data.totalVisits ?? 0);
    set("uniqueVisitors", data.uniqueVisitors ?? 0);
    set("todayVisits", data.todayVisits ?? 0);
    set("onlineNow", data.onlineNow ?? 0);
    set("lastUpdated", `UPDATED ${new Date().toLocaleTimeString()}`);
    const rows = Array.isArray(data.hourly) ? data.hourly : [];
    const max = Math.max(1,...rows.map(x=>Number(x.visits)||0));
    const root=document.getElementById("hours"); root.replaceChildren();
    rows.forEach((row,i)=>{ const bar=document.createElement("div"); bar.className="bar"; bar.style.height=`${Math.max(3,Math.round((Number(row.visits)||0)/max*100))}%`; bar.title=`${row.label}: ${row.visits}`; if(i%3===0){const s=document.createElement("span");s.textContent=row.label;bar.appendChild(s)} root.appendChild(bar); });
  }

  async function load(){
    const response = await fetch(`${TRACKER}/api/visitors/admin`, { headers:{Authorization:`Bearer ${token()}`}, cache:"no-store" });
    if(response.status===401||response.status===403){ sessionStorage.removeItem("cosmo_admin_key"); showLogin(); throw new Error("Wrong admin key."); }
    if(!response.ok) throw new Error(`Server error ${response.status}`);
    render(await response.json()); showDashboard();
  }

  form.addEventListener("submit", async e=>{
    e.preventDefault(); error.textContent=""; sessionStorage.setItem("cosmo_admin_key",keyInput.value);
    try{await load();keyInput.value="";}catch(err){error.textContent=err.message||"Could not unlock dashboard.";}
  });
  document.getElementById("logout").onclick=()=>{sessionStorage.removeItem("cosmo_admin_key");showLogin();};
  if(token()) load().catch(err=>{error.textContent=err.message;});
})();
