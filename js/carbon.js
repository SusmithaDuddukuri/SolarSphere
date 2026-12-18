(function(){var $=UI.$,cur=null,AVG=160;
function calc(quiet){var k=parseFloat($("#km").value),f=+$("#mode").value,e=parseFloat($("#kwh").value),er=$("#err");
 if(!(k>=0)||!(e>=0)){er.textContent="Enter valid non-negative numbers.";if(!quiet)UI.toast("Invalid input","err");return}er.textContent="";
 var tr=k*f*30,el=e*.82,tot=tr+el,pct=Math.round((tot/AVG-1)*100),mx=tot||1;cur={tr:tr,el:el,tot:tot};
 $("#res").innerHTML='<h3>Your monthly footprint</h3><p class="big">'+tot.toFixed(0)+' kg CO₂</p><p class="muted">'+(pct>=0?pct+"% above":Math.abs(pct)+"% below")+' the ≈160 kg/month reference</p>'+
 '<div class="bar-row">Travel: '+tr.toFixed(0)+' kg<i style="width:'+(tr/mx*100)+'%"></i></div><div class="bar-row">Electricity: '+el.toFixed(0)+' kg<i style="width:'+(el/mx*100)+'%"></i></div>'+
 '<p>💡 '+(tr>el?"Switching to train, bus or an EV would cut the most.":"Rooftop solar or efficient appliances would cut the most.")+' About '+Math.round(tot*12/21)+' trees absorb this yearly.</p>';$("#save").disabled=false}
function hist(){var h=UI.store.get("hist",[]);$("#hist").innerHTML=h.length?'<ul class="list">'+h.map(function(r){return'<li><span>'+UI.esc(r.d)+'</span><b>'+r.t+' kg</b></li>'}).join("")+'</ul>':'<p class="muted">No saved entries.</p>';$("#clearHist").disabled=!h.length}
["km","mode","kwh"].forEach(function(i){$("#"+i).addEventListener("input",function(){calc(true)})});
$("#calc").onclick=function(){calc(false)};
$("#save").onclick=function(){if(!cur)return UI.toast("Calculate first","err");var h=UI.store.get("hist",[]);h.unshift({d:new Date().toLocaleString(),t:Math.round(cur.tot)});UI.store.set("hist",h.slice(0,10));hist();UI.toast("Saved to history","ok")};
$("#clearHist").onclick=function(){UI.store.set("hist",[]);hist();UI.toast("History cleared")};
$("#reset").onclick=function(){$("#km").value=20;$("#mode").selectedIndex=0;$("#kwh").value=250;calc(true);UI.toast("Values reset")};
$("#save").disabled=true;calc(true);hist();})();
