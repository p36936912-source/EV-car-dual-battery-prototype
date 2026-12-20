/* Shared data, header/footer, and video pop-up used by every page. */
const DEV = [
 {k:'solar', n:'Solar panel', v:'videos/solar.mp4',
  s:'Turns sunlight into electrical energy.',
  d:'The solar panel converts sunlight into DC electrical energy. Its output passes through power conditioning before it joins the protected DC bus.',
  p:['Output depends on sunlight and changes through the day','Conditioned before it reaches the DC bus','Voltage and current are measured by the ESP32']},
 {k:'wind', n:'Wind turbine', v:'videos/wind.mp4',
  s:'Turns in natural wind and in the air flowing past the moving vehicle.',
  d:'The turbine generates electrical output when air moves across its blades. Because the output varies with wind and vehicle speed, it is rectified and conditioned first.',
  p:['Output varies with wind and vehicle speed','A rectifier converts it to DC','Adds some drag, so it supplements the other sources']},
 {k:'susp', n:'Regenerative suspension', v:'videos/suspension.mp4',
  s:'Turns suspension movement over bumps into electricity.',
  d:'When the suspension moves, a mechanical generator is driven and produces electrical output. The output is irregular, so it is rectified and conditioned before use.',
  p:['Generates output only while the suspension is moving','Rectified and conditioned before the DC bus','Adds some mechanical resistance']},
 {k:'dynamo', n:'Wheel dynamo', v:'videos/dynamo.mp4',
  s:'A dynamo connected to a wheel generates power as the wheel turns.',
  d:'The dynamo is connected to a wheel and turns with it, producing electrical output while the vehicle moves. Its output rises and falls with wheel speed.',
  p:['Output follows wheel speed','Rectified before it joins the DC bus','Adds some mechanical resistance']},
 {k:'ctrl', n:'Control unit (ESP32)', v:'videos/demo.mp4',
  s:'Monitors and protects the whole system. Tap here for the full demo.',
  d:'The ESP32 measures source voltage and current, battery voltage, charging status and temperature. It shows them on a 16×2 I2C LCD and can enable or disable each charging path at its safety limits.',
  p:['Protects against overvoltage, overcurrent, reverse current and high temperature','Independent charging stages keep the two 12 V batteries from being connected directly','The video shows the complete system working']}
];
const NAV = [['index.html','Home','home'],['components.html','Components','components'],['diagram.html','Block diagram','diagram'],
 ['working.html','Working and demo','working'],['applications.html','Applications','applications'],['about.html','Team','about']];

function vid(src){
  return '<video controls playsinline preload="metadata" src="'+src+'"></video>'+
         '<p class="nov" hidden>Video not added yet. Save it as <code>'+src+'</code> in the project folder.</p>';
}
function wireVideos(root){
  root.querySelectorAll('video').forEach(v=>v.addEventListener('error',()=>{v.hidden=true;v.nextElementSibling.hidden=false},{once:true}));
}
let dlg;
function openVideo(k){
  const d = DEV.find(x=>x.k===k); if(!d) return;
  if(!dlg){
    dlg = document.createElement('dialog');
    dlg.addEventListener('click',e=>{if(e.target===dlg) dlg.close()});
    dlg.addEventListener('close',()=>{dlg.innerHTML=''});
    document.body.appendChild(dlg);
  }
  dlg.innerHTML = '<div class="dh"><h3 style="margin:0">'+d.n+'</h3><button class="chip" id="x">Close</button></div>'+
    '<div class="db"><p>'+d.s+'</p>'+vid(d.v)+'<a class="btn o" href="components.html#'+k+'">Read the details</a></div>';
  dlg.querySelector('#x').onclick = ()=>dlg.close();
  wireVideos(dlg); dlg.showModal();
}
document.addEventListener('DOMContentLoaded',()=>{
  const page = document.body.dataset.page;
  document.body.insertAdjacentHTML('afterbegin',
   '<header class="top"><div class="wrap"><a class="brand" href="index.html"><b>Smart Hybrid EV Charging System</b><small>Chadalawada Ramanamma Engineering College, ECE</small></a><nav>'+
   NAV.map(n=>'<a href="'+n[0]+'"'+(n[2]===page?' class="on"':'')+'>'+n[1]+'</a>').join('')+'</nav></div></header>');
  document.body.insertAdjacentHTML('beforeend',
   '<footer><div class="wrap">Final year project, Department of Electronics and Communication Engineering, 2026-27. Guide: Dr. Y. Murali Mohan Babu.</div></footer>');
  document.querySelectorAll('[data-chips]').forEach(el=>{
    el.className='chips'; el.innerHTML = DEV.map(d=>'<button class="chip" data-k="'+d.k+'">'+d.n+'</button>').join('');
    el.onclick = e=>{const b=e.target.closest('[data-k]'); if(b) openVideo(b.dataset.k)};
  });
  document.querySelectorAll('[data-devlist]').forEach(el=>{
    el.innerHTML = DEV.map(d=>'<div class="row"><div><b>'+d.n+'</b><p>'+d.s+'</p></div><span><button class="btn" data-k="'+d.k+'">Watch video</button><a class="btn o" href="components.html#'+d.k+'">Details</a></span></div>').join('');
    el.onclick = e=>{const b=e.target.closest('button[data-k]'); if(b) openVideo(b.dataset.k)};
  });
  document.querySelectorAll('[data-articles]').forEach(el=>{
    el.innerHTML = DEV.map(d=>'<article class="dev" id="'+d.k+'"><div><h2>'+d.n+'</h2><p>'+d.d+'</p><h3>Role in the system</h3><ul>'+d.p.map(t=>'<li>'+t+'</li>').join('')+'</ul></div><div>'+vid(d.v)+'</div></article>').join('');
    wireVideos(el);
  });
  document.querySelectorAll('[data-video]').forEach(el=>{el.innerHTML=vid(el.dataset.video); wireVideos(el)});
});
