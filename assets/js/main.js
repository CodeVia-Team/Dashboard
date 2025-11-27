
function cssVar(name){ return getComputedStyle(document.body).getPropertyValue(name).trim() || '#4f46e5'; }

/* LINE CHART (index) */
if(document.getElementById('lineChart')){
  const ctx = document.getElementById('lineChart').getContext('2d');
  new Chart(ctx, {
    type:'line',
    data:{
      labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets:[{
        label:'Visitors',
        data:[320,450,370,520,610,800,920],
        borderColor: cssVar('--primary'),
        backgroundColor: cssVar('--primary').replace(')', ',0.12)').replace('rgb','rgba').replace('rgbargba','rgba'),
        tension:0.36,
        fill:true,
        pointRadius:3,
        borderWidth:3
      }]
    },
    options:{ responsive:true, plugins:{legend:{display:false}} }
  });
}

/* BAR CHART (index) */
if(document.getElementById('barChart')){
  const ctx2 = document.getElementById('barChart').getContext('2d');
  new Chart(ctx2, {
    type:'bar',
    data:{
      labels:['Jan','Feb','Mar','Apr','May'],
      datasets:[{
        label:'Orders',
        data:[120,190,300,220,360],
        backgroundColor: cssVar('--primary')
      }]
    },
    options:{ responsive:true, plugins:{legend:{display:false}} }
  });
}

/* Analytics charts (donut, radar, area, hBar) */
if(document.getElementById('donutChart')){
  new Chart(document.getElementById('donutChart'), {
    type:'doughnut',
    data:{
      labels:['Mobile','Desktop','Tablet'],
      datasets:[{data:[58,30,12], backgroundColor:[cssVar('--primary'),'#0ea5e9','#10b981']}]
    }, options:{responsive:true}
  });
}
if(document.getElementById('radarChart')){
  new Chart(document.getElementById('radarChart'), {
    type:'radar',
    data:{ labels:['Speed','Accuracy','Stability','UI/UX','SEO'], datasets:[{label:'Metric', data:[80,90,70,85,75], backgroundColor:'rgba(14,165,233,0.12)', borderColor:'#0ea5e9'}]},
    options:{responsive:true}
  });
}
if(document.getElementById('areaChart')){
  new Chart(document.getElementById('areaChart'), {
    type:'line',
    data:{ labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets:[{label:'Growth', data:[120,160,140,200,240,260,300], fill:true, backgroundColor:'rgba(79,70,229,0.12)', borderColor:'#4f46e5'}] },
    options:{responsive:true}
  });
}
if(document.getElementById('hBarChart')){
  new Chart(document.getElementById('hBarChart'),{
    type:'bar',
    data:{ labels:['Electronics','Fashion','Sports','Grocery'], datasets:[{label:'Sales', data:[320,450,210,390], backgroundColor:'#10b981'}] },
    options:{ indexAxis:'y', responsive:true }
  });
}

/* Reports charts */
if(document.getElementById('revenueChart')){
  const ctx = document.getElementById('revenueChart').getContext('2d');
  const grad = ctx.createLinearGradient(0,0,0,300);
  grad.addColorStop(0, cssVar('--primary').replace(')', ',0.20)').replace('rgb','rgba'));
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  new Chart(ctx, {
    type:'line',
    data:{ labels:['Jan','Feb','Mar','Apr','May','Jun'], datasets:[{label:'Revenue', data:[12000,14000,10000,16000,19000,22000], borderColor:cssVar('--primary'), backgroundColor:grad, fill:true, tension:0.35}] },
    options:{ responsive:true, plugins:{legend:{display:false}} }
  });
}
if(document.getElementById('categoryChart')){
  new Chart(document.getElementById('categoryChart'), {
    type:'bar',
    data:{ labels:['Electronics','Clothes','Grocery','Sports','Beauty'], datasets:[{data:[4200,3100,5100,2800,3900], backgroundColor:['#3b82f6','#10b981','#f59e0b','#ef4444','#6366f1']}] },
    options:{ responsive:true }
  });
}
