(function(){var $=UI.$,last=null,DEF={bill:3000,tariff:7,sun:5,roof:40,subsidy:0,esc:3};
var SAVED_KEY="solar-estimates",MAX_SAVED=10,estimateSequence=0;

function storedEstimates(){
  var items=UI.store.get(SAVED_KEY,[]);
  return Array.isArray(items)?items:[];
}

function displayMetric(value,digits,suffix){
  var n=Number(value);
  return Number.isFinite(n)?n.toFixed(digits)+suffix:"—";
}

function displayCurrency(value){
  var n=Number(value);
  return Number.isFinite(n)?inr(n):"—";
}

function renderSavedEstimates(){
  var target=$("#estimateComparisons");
  if(!target)return;

  var items=storedEstimates();
  var clear=$("#clearComparisons");
  if(clear)clear.disabled=!items.length;

  if(!items.length){
    target.innerHTML='<p class="muted">No saved estimates yet.</p>';
    return;
  }

  target.innerHTML='<div style="overflow-x:auto"><table><thead><tr><th>Saved estimate</th><th>System</th><th>Net cost</th><th>Monthly savings</th><th>Payback</th><th>25-year gain</th><th>Action</th></tr></thead><tbody>'+
    items.map(function(item){
      var payback=item.payback===null?">25 yrs":
        displayMetric(item.payback,1," yrs");

      return '<tr><td>'+UI.esc(item.label||"Saved estimate")+
        '</td><td>'+displayMetric(item.systemKw,1," kW")+
        '</td><td>'+displayCurrency(item.netCost)+
        '</td><td>'+displayCurrency(item.monthlySavings)+
        '</td><td>'+payback+
        '</td><td>'+displayCurrency(item.netGain)+
        '</td><td><button type="button" class="btn alt sm" data-estimate-load="'+UI.esc(item.id)+'">Load</button> <button type="button" class="btn alt sm" data-estimate-remove="'+UI.esc(item.id)+'">Remove</button></td></tr>';
    }).join("")+
    '</tbody></table></div>';
}

function saveCurrentEstimate(){
  if(!last){
    UI.toast("Calculate a valid estimate first","err");
    return;
  }

  var items=storedEstimates();

  var entry={
    id:String(Date.now())+"-"+String(++estimateSequence),
    label:"Estimate "+new Date().toLocaleString(),
    inputs:{
      bill:v("bill"),
      tariff:v("tariff"),
      sun:v("sun"),
      roof:v("roof"),
      subsidy:v("subsidy"),
      tariffIncrease:v("esc")
    },
    systemKw:last.systemKw,
    netCost:last.netCost,
    monthlySavings:last.monthlySavings,
    payback:last.pay,
    netGain:last.netGain
  };

  items.unshift(entry);
  UI.store.set(SAVED_KEY,items.slice(0,MAX_SAVED));
  renderSavedEstimates();
  UI.toast("Solar estimate saved","ok");
}

function v(id){return parseFloat($("#"+id).value)}
function inr(n){return"₹"+Math.round(n).toLocaleString("en-IN")}
function calc(quiet){var e=$("#err"),b=v("bill"),t=v("tariff"),s=v("sun"),r=v("roof"),sub=v("subsidy"),esc=v("esc");
 var m=null;if(!(b>0))m="Enter a monthly bill above 0.";else if(!(t>0))m="Enter a tariff above 0.";else if(!(s>=1&&s<=10))m="Sun hours must be 1–10.";else if(!(r>=7))m="Roof area must be at least 7 m² (1 kW).";else if(!(sub>=0&&sub<=80))m="Subsidy must be 0–80%.";else if(!(esc>=0&&esc<=15))m="Tariff increase must be 0–15%.";
 if(m){last=null;e.textContent=m;if(!quiet)UI.toast(m,"err");return}e.textContent="";
 var units=b/t,need=units/(s*30*.8),kw=Math.min(need,r/7),gross=kw*55000,net=gross*(1-sub/100),gm=kw*s*30*.8,save1=Math.min(gm,units)*t,c=-net,arr=[c],pay=null;
 for(var y=1;y<=25;y++){var g=gm*12*Math.pow(.995,y-1),tar=t*Math.pow(1+esc/100,y-1),sv=Math.min(g,units*12)*tar,p=c;c+=sv;arr.push(c);if(pay===null&&c>=0)pay=y-1+(-p)/sv}
 last={arr:arr,pay:pay,systemKw:kw,netCost:net,monthlySavings:save1,netGain:c};var co2=gm*12*.82;
 var card=function(a,x){return'<div class="card"><h3>'+a+'</h3><p class="big">'+x+'</p></div>'};
 $("#out").innerHTML=card("System size",kw.toFixed(1)+" kW")+card("Net cost",inr(net))+card("Monthly savings",inr(save1))+card("Payback",pay===null?"> 25 yrs":pay.toFixed(1)+" yrs")+card("25-yr net gain",inr(c))+card("CO₂ avoided",Math.round(co2).toLocaleString()+" kg/yr")+(kw<need?card("Note","Roof limits size"):"");
 last.text="SolarSphere estimate: "+kw.toFixed(1)+" kW system, net cost "+inr(net)+", monthly savings "+inr(save1)+", payback "+(pay===null?">25":pay.toFixed(1))+" years, 25-year net gain "+inr(c)+", CO2 avoided "+Math.round(co2)+" kg/yr.";
 draw()}
function draw(){if(!last)return;var f=UI.fitCanvas($("#chart"),260),x=f.x,a=last.arr,mn=Math.min.apply(null,a),mx=Math.max.apply(null,a),pad=36,w=f.w,h=f.h;
 var lo=Math.min(mn,0),hi=Math.max(mx,0),rng=(hi-lo)||1,Y=function(val){return 10+(h-30)*(1-(val-lo)/rng)},bw=(w-pad)/a.length;
 x.clearRect(0,0,w,h);x.font="11px system-ui";x.fillStyle=UI.cssVar("--mut");
 a.forEach(function(val,i){x.fillStyle=val>=0?"#16a34a":"#dc2626";var y0=Y(0),y1=Y(val);x.fillRect(pad+i*bw+1,Math.min(y0,y1),Math.max(bw-2,1),Math.abs(y1-y0)||1)});
 x.strokeStyle=UI.cssVar("--mut");x.beginPath();x.moveTo(pad,Y(0));x.lineTo(w,Y(0));x.stroke();x.fillStyle=UI.cssVar("--mut");
 x.fillText("Yr 0",pad,h-4);x.fillText("Yr 25",w-34,h-4);x.fillText(inr(hi),0,12);
 $("#legend").textContent="Red = still recovering cost, green = net profit."}
["bill","tariff","sun","roof","subsidy","esc"].forEach(function(id){$("#"+id).addEventListener("input",function(){calc(true)})});
$("#calc").onclick=function(){calc(false)};
$("#reset").onclick=function(){Object.keys(DEF).forEach(function(k){$("#"+k).value=DEF[k]});calc(true);UI.toast("Values reset")};
$("#print").onclick=function(){window.print()};
$("#copy").onclick=function(){if(!last)return UI.toast("Calculate first","err");var t=last.text;
 function fb(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();UI.toast(ok?"Summary copied":"Copy failed",ok?"ok":"err")}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){UI.toast("Summary copied","ok")},fb);else fb()};
$("#saveEstimate").onclick=saveCurrentEstimate;

$("#estimateComparisons").addEventListener("click",function(e){
  var loadButton=e.target.closest("[data-estimate-load]");

  if(loadButton){
    var loadId=loadButton.getAttribute("data-estimate-load");
    var saved=storedEstimates().find(function(item){
      return String(item.id)===loadId;
    });

    if(!saved||!saved.inputs){
      UI.toast("Saved estimate data is unavailable","err");
      return;
    }

    var fields={
      bill:"bill",
      tariff:"tariff",
      sun:"sun",
      roof:"roof",
      subsidy:"subsidy",
      esc:"tariffIncrease"
    };

    Object.keys(fields).forEach(function(field){
      var value=saved.inputs[fields[field]];
      if(Number.isFinite(Number(value)) && value!==null && value!==""){
        $("#"+field).value=value;
      }
    });

    calc(true);

    if(last)UI.toast("Saved estimate loaded","ok");
    else UI.toast("Saved estimate contains invalid inputs","err");

    return;
  }

  var button=e.target.closest("[data-estimate-remove]");
  if(!button)return;

  var id=button.getAttribute("data-estimate-remove");
  var remaining=storedEstimates().filter(function(item){
    return String(item.id)!==id;
  });

  UI.store.set(SAVED_KEY,remaining);
  renderSavedEstimates();
  UI.toast("Saved estimate removed","ok");
});
$("#clearComparisons").onclick=function(){
  UI.store.set(SAVED_KEY,[]);
  renderSavedEstimates();
  UI.toast("Saved comparisons cleared","ok");
};

$("#exportComparisons").onclick=function(){
  var items=storedEstimates();

  if(!items.length){
    UI.toast("Save at least one estimate first","err");
    return;
  }

  function csvCell(value){
    var text=String(value===undefined||value===null?"":value);

    if(typeof value==="string" && /^[\t\r ]*[=+\-@]/.test(text)){
      text="'"+text;
    }

    return '"'+text.replace(/"/g,'""')+'"';
  }

  var headers=[
    "Estimate",
    "System kW",
    "Net Cost INR",
    "Monthly Savings INR",
    "Payback Years",
    "25 Year Net Gain INR",
    "Monthly Bill INR",
    "Tariff INR per kWh",
    "Sun Hours per Day",
    "Roof Area Square Metres",
    "Subsidy Percent",
    "Tariff Increase Percent"
  ];

  var rows=items.map(function(item){
    var input=item.inputs||{};

    return [
      item.label,
      item.systemKw,
      item.netCost,
      item.monthlySavings,
      item.payback===null?">25":item.payback,
      item.netGain,
      input.bill,
      input.tariff,
      input.sun,
      input.roof,
      input.subsidy,
      input.tariffIncrease
    ];
  });

  var csv=[headers].concat(rows).map(function(row){
    return row.map(csvCell).join(",");
  }).join("\r\n");

  var blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
  var url=URL.createObjectURL(blob);
  var link=document.createElement("a");

  link.href=url;
  link.download="solarsphere-estimate-comparisons.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(function(){URL.revokeObjectURL(url)},0);
  UI.toast("Comparisons exported","ok");
};
renderSavedEstimates();
window.addEventListener("resize",draw);window.addEventListener("themechange",draw);calc(true);})();
