
function rand(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
setInterval(()=>{
  const u = document.getElementById("liveUsers");
  const r = document.getElementById("liveRevenue");
  const o = document.getElementById("liveOrders");
  const v = document.getElementById("liveVisitors");
  if(u) u.innerText = rand(3000,5200).toLocaleString();
  if(r) r.innerText = "$ " + rand(20000,56000).toLocaleString();
  if(o) o.innerText = rand(900,1600).toLocaleString();
  if(v) v.innerText = rand(7000,13000).toLocaleString();
}, 2200);
