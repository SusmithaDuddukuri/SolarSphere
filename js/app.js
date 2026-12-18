(function(){
var d=document,root=d.documentElement;root.classList.add("js");
function $(s,c){return(c||d).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}
var store={get:function(k,f){try{var v=localStorage.getItem("ss_"+k);return v===null?f:JSON.parse(v)}catch(e){return f}},set:function(k,v){try{localStorage.setItem("ss_"+k,JSON.stringify(v))}catch(e){}}};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function cssVar(n){return getComputedStyle(root).getPropertyValue(n).trim()}
function toast(msg,type){var w=$("#toasts");if(!w){w=d.createElement("div");w.id="toasts";w.setAttribute("aria-live","polite");d.body.appendChild(w)}
 var t=d.createElement("div");t.className="toast "+(type||"");t.textContent=msg;w.appendChild(t);setTimeout(function(){t.remove()},3200)}
function modal(o){var ov=d.createElement("div");ov.className="overlay";
 ov.innerHTML='<div class="modal" role="dialog" aria-modal="true"><h3></h3><div class="mbody"></div><div class="row end"><button type="button" class="btn alt" data-x>Cancel</button><button type="button" class="btn" data-ok></button></div></div>';
 $("h3",ov).textContent=o.title;$(".mbody",ov).innerHTML=o.body;$("[data-ok]",ov).textContent=o.ok||"OK";
 function key(e){if(e.key==="Escape")close()}function close(){d.removeEventListener("keydown",key);ov.remove()}
 ov.addEventListener("click",function(e){if(e.target===ov||e.target.hasAttribute("data-x"))close()});
 $("[data-ok]",ov).onclick=function(){if(!o.onOk||o.onOk(ov)!==false)close()};
 d.addEventListener("keydown",key);d.body.appendChild(ov);var f=$("select,input",ov)||$("[data-ok]",ov);f.focus();return ov}
function fitCanvas(c,h){var r=window.devicePixelRatio||1,w=c.clientWidth||600;c.width=w*r;c.height=h*r;c.style.height=h+"px";var x=c.getContext("2d");x.setTransform(r,0,0,r,0,0);return{x:x,w:w,h:h}}
window.UI={$:$,$$:$$,store:store,esc:esc,cssVar:cssVar,toast:toast,modal:modal,fitCanvas:fitCanvas};
function setTheme(t){root.dataset.theme=t;store.set("theme",t);var b=$("#theme");if(b)b.textContent=t==="dark"?"☀️":"🌙";window.dispatchEvent(new Event("themechange"))}
setTheme(store.get("theme",window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("#theme").onclick=function(){setTheme(root.dataset.theme==="dark"?"light":"dark")};
var nav=$("#nav"),menu=$("#menu");
menu.onclick=function(){var o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o)};
$$("a",nav).forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
var top=d.createElement("button");top.id="top";top.className="btn";top.textContent="↑ Top";top.onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};d.body.appendChild(top);
window.addEventListener("scroll",function(){top.classList.toggle("show",window.scrollY>400)});
var rv=$$(".reveal");
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add("in")});
$$("[data-count]").forEach(function(el){var n=+el.dataset.count,i=0,t=setInterval(function(){i++;el.textContent=Math.round(n*i/30);if(i>=30)clearInterval(t)},30)});
})();
