(function(){var $=UI.$,c=$("#chart"),timer=null,hr,bat,log,tg,tu,ti,te,S=[],U=[];
function init(){hr=6;bat=50;log=[];tg=tu=ti=te=0;S=[];U=[]}init();
function t2(h){var H=Math.floor(h),M=h%1?"30":"00";return(H<10?"0":"")+H+":"+M}
function tick(){hr=(hr+.5)%24;var day=hr>6&&hr<18,sol=day?Math.max(0,Math.sin((hr-6)/12*Math.PI))*5+Math.random()*.3:0,use=1+Math.random()*1.5+(hr>18&&hr<23?1.5:0);
 var nb=bat+(sol-use)*.5/10*100;if(nb<0){ti+=-nb/100*10;nb=0}if(nb>100){te+=(nb-100)/100*10;nb=100}bat=nb;tg+=sol*.5;tu+=use*.5;
 S.push(sol);U.push(use);if(S.length>48){S.shift();U.shift()}log.push([t2(hr),sol.toFixed(2),use.toFixed(2),bat.toFixed(0)]);
 $("#clock").textContent=t2(hr);$("#s").textContent=sol.toFixed(2)+" kW";$("#u").textContent=use.toFixed(2)+" kW";$("#b").textContent=bat.toFixed(0)+"%";$("#fill").style.width=bat+"%";
 $("#tg").textContent=tg.toFixed(1)+" kWh";$("#tu").textContent=tu.toFixed(1)+" kWh";$("#ti").textContent=ti.toFixed(1)+" kWh";$("#te").textContent=te.toFixed(1)+" kWh";draw()}
function draw(){var f=UI.fitCanvas(c,300),x=f.x,w=f.w,h=f.h;x.clearRect(0,0,w,h);x.strokeStyle=UI.cssVar("--bd");x.fillStyle=UI.cssVar("--mut");x.font="11px system-ui";
 for(var i=0;i<=7;i++){var y=10+(h-30)*(1-i/7);x.beginPath();x.moveTo(30,y);x.lineTo(w,y);x.stroke();x.fillText(i+"",8,y+4)}
 [[S,"#f59e0b"],[U,"#2563eb"]].forEach(function(p){x.beginPath();x.strokeStyle=p[1];x.lineWidth=2.5;p[0].forEach(function(v,i){var px=30+i*((w-30)/47),py=10+(h-30)*(1-v/7);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()});x.fillText("kW",8,h-4)}
function run(){clearInterval(timer);timer=setInterval(tick,+$("#speed").value)}
$("#start").onclick=function(){if(timer)return;run();$("#status").textContent="Running"};
$("#stop").onclick=function(){clearInterval(timer);timer=null;$("#status").textContent="Stopped"};
$("#reset").onclick=function(){clearInterval(timer);timer=null;init();["s","u","b"].forEach(function(k){$("#"+k).textContent="--"});$("#clock").textContent="--:--";$("#fill").style.width="0";
 ["tg","tu","ti","te"].forEach(function(k){$("#"+k).textContent="0.0 kWh"});$("#status").textContent="Stopped";draw();UI.toast("Simulation reset")};
$("#speed").onchange=function(){if(timer)run()};
$("#csv").onclick=function(){if(!log.length)return UI.toast("Run the simulation first","err");var csv="time,solar_kw,usage_kw,battery_pct\n"+log.map(function(r){return r.join(",")}).join("\n"),a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="energy-log.csv";document.body.appendChild(a);a.click();a.remove();UI.toast("CSV exported","ok")};
window.addEventListener("resize",draw);window.addEventListener("themechange",draw);draw();})();
