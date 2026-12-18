(function(){var $=UI.$,D=[
[1,"GreenPlug Hub","Hyderabad","DC Fast",60,18,["CCS2","CHAdeMO"],1],[2,"VoltPoint","Bengaluru","AC",7,12,["Type 2"],1],[3,"EcoCharge","Chennai","DC Fast",120,20,["CCS2"],0],
[4,"CityPower","Pune","AC",22,14,["Type 2"],1],[5,"RapidVolt","Mumbai","DC Fast",150,22,["CCS2","CHAdeMO"],1],[6,"SunDock","Vijayawada","AC",11,11,["Type 2"],0],
[7,"AmpStation","Delhi","DC Fast",90,19,["CCS2"],1],[8,"LeafCharge","Kochi","AC",7,10,["Type 2"],1],[9,"BoltBay","Kolkata","DC Fast",50,17,["CCS2","CHAdeMO"],0],[10,"NovaGrid","Ahmedabad","AC",22,13,["Type 2"],1]].map(function(r){return{id:r[0],name:r[1],city:r[2],type:r[3],kw:r[4],price:r[5],conn:r[6],ok:!!r[7]}});
var favs=UI.store.get("favs",[]),res=UI.store.get("res",{});
function slots(){var n=new Date();n.setMinutes(n.getMinutes()<30?30:60,0,0);var o=[];for(var i=0;i<6;i++){o.push(n.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}));n=new Date(n.getTime()+18e5)}return o}
function save(){UI.store.set("favs",favs);UI.store.set("res",res)}
function view(){var q=$("#q").value.trim().toLowerCase(),ty=$("#type").value,cn=$("#conn").value,av=$("#avail").checked,fo=$("#favonly").checked,so=$("#sort").value;
 var L=D.filter(function(s){return(s.name+" "+s.city).toLowerCase().indexOf(q)>-1&&(!ty||s.type===ty)&&(!cn||s.conn.indexOf(cn)>-1)&&(!av||(s.ok&&!res[s.id]))&&(!fo||favs.indexOf(s.id)>-1)});
 L.sort(function(a,b){return so==="kw"?b.kw-a.kw:so==="price"?a.price-b.price:a.name.localeCompare(b.name)});return L}
function render(){var L=view();$("#count").textContent="Showing "+L.length+" of "+D.length+" stations";
 $("#list").innerHTML=L.length?L.map(function(s){var f=favs.indexOf(s.id)>-1,r=res[s.id],b=r?'<span class="badge mine">Reserved '+UI.esc(r)+'</span>':s.ok?'<span class="badge ok">Available</span>':'<span class="badge busy">Busy</span>',
  btn=r?'<button class="btn alt" data-act="cancel" data-id="'+s.id+'">Cancel</button>':'<button class="btn" data-act="res" data-id="'+s.id+'"'+(s.ok?"":" disabled")+'>Reserve</button>';
  return'<article class="card station"><div class="st-head"><div><h3>'+UI.esc(s.name)+'</h3><span class="muted">📍 '+UI.esc(s.city)+'</span></div><button class="star" data-act="fav" data-id="'+s.id+'" aria-pressed="'+f+'" aria-label="Favourite">'+(f?"★":"☆")+'</button></div><div class="tags"><span class="tag">'+s.type+'</span><span class="tag">'+s.kw+' kW</span><span class="tag">₹'+s.price+'/kWh</span>'+s.conn.map(function(c){return'<span class="tag">'+c+'</span>'}).join("")+'</div><div class="st-foot">'+b+btn+'</div></article>'}).join(""):'<p class="muted">No stations match your filters.</p>';
 var ids=Object.keys(res);$("#mine").innerHTML=ids.length?'<ul class="list">'+ids.map(function(i){var s=D.filter(function(x){return x.id==i})[0];return'<li><span>'+UI.esc(s.name)+' · '+UI.esc(s.city)+' · '+UI.esc(res[i])+'</span><button class="btn alt" data-act="cancel" data-id="'+i+'">Cancel</button></li>'}).join("")+'</ul>':'<p class="muted">No reservations yet.</p>';
 $("#cancelAll").disabled=!ids.length}
function onAct(e){var b=e.target.closest("[data-act]");if(!b)return;var id=+b.dataset.id,a=b.dataset.act,s=D.filter(function(x){return x.id===id})[0];
 if(a==="fav"){var i=favs.indexOf(id);i>-1?favs.splice(i,1):favs.push(id);save();render();UI.toast(i>-1?"Removed from favourites":"Added to favourites")}
 else if(a==="cancel"){delete res[id];save();render();UI.toast("Reservation cancelled")}
 else if(a==="res"){UI.modal({title:"Reserve "+s.name,ok:"Confirm",body:'<p>'+UI.esc(s.city)+' · '+s.kw+' kW · ₹'+s.price+'/kWh</p><label>Time slot<select id="slot">'+slots().map(function(t){return"<option>"+t+"</option>"}).join("")+'</select></label>',
  onOk:function(ov){res[id]=ov.querySelector("#slot").value;save();render();UI.toast("Reserved "+s.name+" at "+res[id],"ok")}})}}
$("#list").addEventListener("click",onAct);$("#mine").addEventListener("click",onAct);
["q"].forEach(function(i){$("#"+i).addEventListener("input",render)});["type","conn","sort","avail","favonly"].forEach(function(i){$("#"+i).addEventListener("change",render)});
$("#clear").onclick=function(){$("#q").value="";$("#type").value="";$("#conn").value="";$("#sort").value="kw";$("#avail").checked=false;$("#favonly").checked=false;render()};
$("#cancelAll").onclick=function(){res={};save();render();UI.toast("All reservations cancelled")};render();})();
