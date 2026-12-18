(function(){var $=UI.$;
function chk(){var ok=true,n=$("#n").value.trim(),e=$("#e").value.trim(),m=$("#msg").value.trim();
 $("#en").textContent=n.length<2?(ok=false,"Please enter your name."):"";
 $("#ee").textContent=/^\S+@\S+\.\S+$/.test(e)?"":(ok=false,"Enter a valid email address.");
 $("#em").textContent=m.length<10?(ok=false,"Message must be at least 10 characters."):"";return ok}
$("#msg").addEventListener("input",function(){$("#cnt").textContent=this.value.length+"/500"});
$("#send").onclick=function(){if(!chk())return UI.toast("Please fix the highlighted fields","err");
 $("#okt").textContent="Thanks, "+$("#n").value.trim()+"! Topic: "+$("#t").value+".";$("#ok").hidden=false;clr();UI.toast("Message recorded","ok")};
function clr(){["n","e","msg"].forEach(function(i){$("#"+i).value=""});$("#t").selectedIndex=0;$("#cnt").textContent="0/500";["en","ee","em"].forEach(function(i){$("#"+i).textContent=""})}
$("#clr").onclick=function(){clr();$("#ok").hidden=true};})();
