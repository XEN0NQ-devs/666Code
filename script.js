(function(){
var L="logo.png";
Array.prototype.forEach.call(document.querySelectorAll("img.lg"),function(i){i.src=L});
var H=document.documentElement,ld=document.getElementById("ld"),bar=ld.querySelector(".pb i"),pn=ld.querySelector(".pn"),rec=window.innerWidth<760?"mobile":"desktop";
H.classList.add("ld");H.dataset.mode=rec;
function labels(cur){Array.prototype.forEach.call(ld.querySelectorAll(".lr button"),function(b){b.querySelector("small").textContent=cur?(b.dataset.m===cur?"Aktualny":""):(b.dataset.m===rec?"Polecane":"")})}
labels();
function setMode(m){H.dataset.mode=m;try{localStorage.setItem("rose-mode",m)}catch(e){}H.classList.remove("ld");ld.classList.add("out");window.scrollTo(0,0)}
Array.prototype.forEach.call(ld.querySelectorAll(".lr button"),function(b){b.onclick=function(){setMode(b.dataset.m)}});
document.getElementById("vs").onclick=function(){labels(H.dataset.mode);H.classList.add("ld");ld.className="ready";ld.querySelector(".lr button").focus()};
var t0=performance.now(),ok=false,DUR=1800;
function fin(){ok=true}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fin);setTimeout(fin,2500);
function tick(t){var p=Math.min(1,(t-t0)/DUR);p=1-Math.pow(1-p,2);if(!ok)p=Math.min(p,.92);bar.style.width=p*100+"%";pn.textContent=Math.round(p*100)+"%";
  if(p>=1)setTimeout(function(){ld.classList.add("ready");ld.querySelector(".lr button").focus()},250);else requestAnimationFrame(tick)}
requestAnimationFrame(tick);
var IC={plug:["............","...##..##...","...##..##...",".##########.",".##########.",".##oooooo##.","..#oooooo#..","...######...",".....##.....",".....##.....","....##......","....##......"],
box:["............","..########..",".##########.",".oooooooooo.",".##########.",".####oo####.",".####oo####.",".####oo####.",".##########.","..########..","............","............"],
bot:["....#..#....","....#..#....","..########..",".##########.",".#ww####ww#.",".#ww####ww#.",".##########.",".#oooooooo#.",".##########.","..########..",".oo......oo.","............"],
scroll:["............",".##########.",".##########.",".#oooooo###.",".##########.",".#oooooooo#.",".##########.",".#oooo#####.",".##########.",".##########.",".oooooooooo.","............"],
map:["............","............",".##oo##oo##.",".##oo##oo##.",".##oo#ww#o#.",".##oo#ww#o#.",".##oo##oo##.",".##oo##oo##.",".##oo##oo##.",".##oo##oo##.","............","............"],
pic:["............",".##########.",".#oooooooo#.",".#ooooowwo#.",".#ooooowwo#.",".#oo##oooo#.",".#o####ooo#.",".#o######o#.",".##########.","............","............","............"]};
function icon(n){var s='<svg class="px" viewBox="0 0 12 12" width="44" height="44" shape-rendering="crispEdges" aria-hidden="true">';
  IC[n].forEach(function(row,y){row.split("").forEach(function(c,x){if(c!==".")s+='<rect x="'+x+'" y="'+y+'" width="1" height="1" class="'+(c==="#"?"a":c==="o"?"b":"c")+'"/>'})});return s+"</svg>"}
Array.prototype.forEach.call(document.querySelectorAll(".oi[data-ic]"),function(e){e.innerHTML=icon(e.dataset.ic)});
var LS="logo-small.png",bg=document.createElement("div");bg.id="bg";bg.setAttribute("aria-hidden","true");document.body.insertBefore(bg,document.body.firstChild);
for(var bi=0,bn=window.innerWidth<760?14:28;bi<bn;bi++){var g=document.createElement("img");g.src=LS;g.alt="";g.style.cssText="width:"+(18+Math.random()*34).toFixed(0)+"px;left:"+(Math.random()*96).toFixed(1)+"%;top:"+(Math.random()*96).toFixed(1)+"%";
  g.style.setProperty("--o",(.06+Math.random()*.09).toFixed(2));g.style.setProperty("--t",(22+Math.random()*30).toFixed(1)+"s");g.style.setProperty("--dl","-"+(Math.random()*30).toFixed(1)+"s");
  g.style.setProperty("--dx",(Math.random()*120-60).toFixed(0)+"px");g.style.setProperty("--dy",(Math.random()*160-80).toFixed(0)+"px");g.style.setProperty("--r",(Math.random()*90-45).toFixed(0)+"deg");bg.appendChild(g)}
var V={narzedzia:"v-narz",regulamin:"v-reg"},ALL=["v-home","v-narz","v-reg"];
function route(){var h=decodeURIComponent(location.hash.slice(1))||"glowna",t=V[h]||"v-home";
  ALL.forEach(function(id){document.getElementById(id).className="view"+(id===t?" on":"")});
  Array.prototype.forEach.call(document.querySelectorAll("#mnav a"),function(a){a.className=a.dataset.r===h?"on":""});
  var e=t==="v-home"&&h!=="glowna"?document.getElementById(h):null;
  if(e)e.scrollIntoView({behavior:"smooth"});else window.scrollTo(0,0)}
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!RM){
  Array.prototype.forEach.call(document.querySelectorAll("#v-home details"),function(d){var s=d.querySelector("summary"),p=d.querySelector("p"),a=null;
    s.addEventListener("click",function(e){e.preventDefault();if(a)a.cancel();
      var op=!d.open||d.classList.contains("closing");
      if(op){d.classList.remove("closing");d.open=true}else d.classList.add("closing");
      var kf=[{height:"0px",marginTop:"0px",opacity:0},{height:p.scrollHeight+"px",marginTop:"10px",opacity:1}];
      p.style.overflow="hidden";
      a=p.animate(op?kf:kf.slice().reverse(),{duration:op?380:260,easing:"cubic-bezier(.2,.8,.2,1)"});
      a.onfinish=function(){if(!op)d.open=false;p.style.overflow="";a=null};
      a.oncancel=function(){p.style.overflow=""}})});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add("in");io.unobserve(t);setTimeout(function(){t.classList.remove("rv","in");t.style.removeProperty("--d")},1100)}})},{threshold:.12});
    Array.prototype.forEach.call(document.querySelectorAll("#v-home .sec h2.t,#v-home .sec .lead,#v-home .three>*,#v-home .of,#v-home details,#v-home .cb>*,#v-home .note"),function(e){var k=Array.prototype.indexOf.call(e.parentNode.children,e);e.style.setProperty("--d",Math.min(k,6)*.08+"s");e.classList.add("rv");io.observe(e)})}
}
window.addEventListener("hashchange",route);route();
})();
(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
function toast(t){var e=$("#toast");e.textContent=t;e.className="on";setTimeout(function(){e.className=""},1400)}
function cp(t){function fb(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");toast("Skopiowano")}catch(e){toast("Zaznacz i skopiuj ręcznie")}a.remove()}
  try{navigator.clipboard.writeText(t).then(function(){toast("Skopiowano")},fb)}catch(e){fb()}}
$$("[data-cp]").forEach(function(b){b.onclick=function(){cp($("#"+b.dataset.cp).textContent)}});
$$("#tnav button").forEach(function(b){b.onclick=function(){$$("#tnav button").forEach(function(x){x.className=x===b?"on":""});$$("#tools .ts").forEach(function(s){s.className=s.id===b.dataset.p?"ts on":"ts"})}});
function goTab(p){$('#tnav [data-p="'+p+'"]').click()}

/* ---------- SKRIPT ---------- */
var Q=function(v){return'"'+String(v).replace(/"/g,'""')+'"'};
function D(cat,kind,t,d,g,bi){return{cat:cat,kind:kind,t:t,d:d,g:g,bi:bi}}
var defs={
join:D("ev","hat","gdy gracz dołączy",{},function(){return"on join:"}),
quit:D("ev","hat","gdy gracz wyjdzie",{},function(){return"on quit:"}),
death:D("ev","hat","gdy gracz zginie",{},function(){return"on death of player:"}),
respawn:D("ev","hat","gdy gracz się odrodzi",{},function(){return"on respawn:"}),
cmd:D("ev","hat","komenda /%c% argumenty %a% uprawnienie %p% cooldown %cd% s",{c:"spawn",a:"",p:"",cd:""},function(v){var l=["command /"+v.c+(v.a?" "+v.a:"")+":"];if(v.p)l.push("\tpermission: "+v.p);if(v.cd)l.push("\tcooldown: "+v.cd+" seconds");l.push("\ttrigger:");return l},2),
brk:D("ev","hat","gdy gracz zniszczy %b% (puste = cokolwiek)",{b:""},function(v){return"on break"+(v.b?" of "+v.b:"")+":"}),
place:D("ev","hat","gdy gracz postawi %b% (puste = cokolwiek)",{b:""},function(v){return"on place"+(v.b?" of "+v.b:"")+":"}),
click:D("ev","hat","gdy gracz kliknie PPM z %i%",{i:"diamond sword"},function(v){return"on right click with "+v.i+":"}),
chat:D("ev","hat","gdy gracz napisze na czacie",{},function(){return"on chat:"}),
invclick:D("ev","hat","gdy gracz kliknie w ekwipunek",{},function(){return"on inventory click:"}),
every:D("ev","hat","co %n% sekund",{n:"60"},function(v){return"every "+v.n+" seconds:"}),
ifperm:D("ct","c","jeśli gracz ma uprawnienie %p%",{p:"forge.vip"},function(v){return"if player has permission "+Q(v.p)+":"}),
ifnperm:D("ct","c","jeśli gracz NIE ma uprawnienia %p%",{p:"forge.build"},function(v){return"if player does not have permission "+Q(v.p)+":"}),
ifop:D("ct","c","jeśli gracz jest OP",{},function(){return"if player is op:"}),
ifw:D("ct","c","jeśli świat gracza to %w%",{w:"world"},function(v){return"if name of player's world is "+Q(v.w)+":"}),
ifv:D("ct","c","jeśli zmienna %n% ≥ %v%",{n:"coins::%player%",v:"100"},function(v){return"if {"+v.n+"} is greater than or equal to "+v.v+":"}),
ifc:D("ct","c","jeśli (własny warunek) %c%",{c:"arg-1 is not set"},function(v){return"if "+v.c+":"}),
ifnew:D("ct","c","jeśli gracz gra pierwszy raz",{},function(){return"if player has not played before:"}),
ifhas:D("ct","c","jeśli gracz ma %n% %i%",{n:"1",i:"diamond"},function(v){return"if player has "+v.n+" "+v.i+":"}),
ifvar:D("ct","c","jeśli zmienna %n% jest ustawiona",{n:"home::%player's uuid%"},function(v){return"if {"+v.n+"} is set:"}),
ifnvar:D("ct","c","jeśli zmienna %n% NIE jest ustawiona",{n:"home::%player's uuid%"},function(v){return"if {"+v.n+"} is not set:"}),
ifdiff:D("ct","c","jeśli od %n% minęło mniej niż %t%",{n:"daily::%player's uuid%",t:"24 hours"},function(v){return"if difference between {"+v.n+"} and now is less than "+v.t+":"}),
ifatk:D("ct","c","jeśli zabójca to gracz",{},function(){return"if attacker is a player:"}),
ifgui:D("ct","c","jeśli nazwa GUI to %n%",{n:"&6Sklep"},function(v){return"if name of event-inventory is "+Q(v.n)+":"}),
ifclick:D("ct","c","jeśli kliknięto slot %s%",{s:"11"},function(v){return"if index of event-slot is "+v.s+":"}),
ifmsg:D("ct","c","jeśli wiadomość zawiera %w%",{w:"zakazane"},function(v){return"if message contains "+Q(v.w)+":"}),
ifsneak:D("ct","c","jeśli gracz się skrada",{},function(){return"if player is sneaking:"}),
els:D("ct","c","w przeciwnym razie",{},function(){return"else:"}),
lp:D("ct","c","dla każdego gracza online",{},function(){return"loop all players:"}),
ln:D("ct","c","powtórz %n% razy",{n:"5"},function(v){return"loop "+v.n+" times:"}),
wait:D("ct","stmt","czekaj %n% sekund",{n:"3"},function(v){return"wait "+v.n+" seconds"}),
canc:D("ct","stmt","anuluj zdarzenie",{},function(){return"cancel the event"}),
stop:D("ct","stmt","zakończ (stop)",{},function(){return"stop"}),
send:D("ms","stmt","wyślij graczowi %m%",{m:"&aWitaj na serwerze!"},function(v){return"send "+Q(v.m)+" to player"}),
msgto:D("ms","stmt","wyślij do %t% wiadomość %m%",{t:"arg-1",m:"&aCześć!"},function(v){return"send "+Q(v.m)+" to "+v.t}),
title:D("ms","stmt","tytuł %a% podtytuł %b%",{a:"&6FORGE",b:"&7Miłej gry!"},function(v){return"send title "+Q(v.a)+" with subtitle "+Q(v.b)+" to player"}),
act:D("ms","stmt","pasek akcji %m% dla %t%",{m:"&aWitaj!",t:"player"},function(v){return"send action bar "+Q(v.m)+" to "+v.t}),
bc:D("ms","stmt","ogłoś wszystkim %m%",{m:"&e&lOgłoszenie!"},function(v){return"broadcast "+Q(v.m)}),
setjoin:D("ms","stmt","ustaw wiadomość wejścia %m%",{m:"&8[&a+&8] &f%player%"},function(v){return"set join message to "+Q(v.m)}),
setquit:D("ms","stmt","ustaw wiadomość wyjścia %m%",{m:"&8[&c-&8] &f%player%"},function(v){return"set quit message to "+Q(v.m)}),
setdeath:D("ms","stmt","ustaw wiadomość śmierci %m%",{m:"&c%player% &7poległ"},function(v){return"set death message to "+Q(v.m)}),
setchat:D("ms","stmt","ustaw format czatu %m%",{m:"&7[&6VIP&7] &f%player%&8: &7%message%"},function(v){return"set chat format to "+Q(v.m)}),
give:D("pl","stmt","daj %n% %i%",{n:"1",i:"diamond"},function(v){return"give "+v.n+" "+v.i+" to player"}),
take:D("pl","stmt","zabierz %n% %i%",{n:"1",i:"diamond"},function(v){return"remove "+v.n+" "+v.i+" from player's inventory"}),
tp:D("pl","stmt","teleportuj na %x% %y% %z% w %w%",{x:"0",y:"100",z:"0",w:"world"},function(v){return"teleport player to location("+v.x+", "+v.y+", "+v.z+", world "+Q(v.w)+")"}),
tpspawn:D("pl","stmt","teleportuj na spawn świata %w%",{w:"world"},function(v){return"teleport player to spawn of world "+Q(v.w)}),
tpto:D("pl","stmt","teleportuj gracza do %t%",{t:"arg-1"},function(v){return"teleport player to "+v.t}),
gm:D("pl","stmt","tryb gry %g%",{g:"creative"},function(v){return"set player's gamemode to "+v.g}),
heal:D("pl","stmt","ulecz gracza",{},function(){return"heal player"}),
feed:D("pl","stmt","nakarm gracza",{},function(){return"feed player"}),
clear:D("pl","stmt","wyczyść ekwipunek",{},function(){return"clear player's inventory"}),
eff:D("pl","stmt","efekt %e% poziom %t% na %d% s",{e:"speed",t:"2",d:"10"},function(v){return"apply potion of "+v.e+" of tier "+v.t+" to player for "+v.d+" seconds"}),
snd:D("pl","stmt","odtwórz dźwięk %s%",{s:"entity.player.levelup"},function(v){return"play sound "+Q(v.s)+" to player"}),
kick:D("pl","stmt","wyrzuć gracza: %r%",{r:"Złamanie regulaminu"},function(v){return"kick player due to "+Q(v.r)}),
kill:D("pl","stmt","zabij gracza",{},function(){return"kill player"}),
cmdp:D("pl","stmt","gracz wykonuje komendę %c%",{c:"spawn"},function(v){return"make player execute command "+Q(v.c)}),
light:D("pl","stmt","uderz piorunem w gracza",{},function(){return"strike lightning at player"}),
spawn:D("pl","stmt","zespawnuj %n% %m% przy graczu",{n:"1",m:"zombie"},function(v){return"spawn "+v.n+" "+v.m+" at player"}),
openchest:D("pl","stmt","otwórz GUI %r% rzędów o nazwie %n%",{r:"3",n:"&6Sklep"},function(v){return"open chest with "+v.r+" rows named "+Q(v.n)+" to player"}),
setslot:D("pl","stmt","slot %s% GUI: %i% o nazwie %n%",{s:"11",i:"diamond",n:"&bDiament"},function(v){return"set slot "+v.s+" of player's current inventory to "+v.i+" named "+Q(v.n)}),
closeinv:D("pl","stmt","zamknij ekwipunek gracza",{},function(){return"close player's inventory"}),
con:D("wd","stmt","komenda konsoli %c%",{c:"say Witajcie"},function(v){return"execute console command "+Q(v.c)}),
raw:D("wd","stmt","własna linia kodu: %c%",{c:"wait 1 tick"},function(v){return v.c}),
ifbal:D("vt","c","jeśli saldo gracza ≥ %n%",{n:"500"},function(v){return"if player's balance is greater than or equal to "+v.n+":"}),
addbal:D("vt","stmt","dodaj %n% do salda gracza",{n:"100"},function(v){return"add "+v.n+" to player's balance"}),
rembal:D("vt","stmt","odejmij %n% od salda gracza",{n:"100"},function(v){return"remove "+v.n+" from player's balance"}),
addbalx:D("vt","stmt","dodaj %n% do salda %t%",{n:"100",t:"attacker"},function(v){return"add "+v.n+" to "+v.t+"'s balance"}),
set:D("vr","stmt","ustaw zmienną %n% na %v%",{n:"coins::%player%",v:"0"},function(v){return"set {"+v.n+"} to "+v.v}),
add:D("vr","stmt","dodaj %v% do zmiennej %n%",{v:"10",n:"coins::%player%"},function(v){return"add "+v.v+" to {"+v.n+"}"}),
rem:D("vr","stmt","odejmij %v% od zmiennej %n%",{v:"10",n:"coins::%player%"},function(v){return"remove "+v.v+" from {"+v.n+"}"}),
setnow:D("vr","stmt","ustaw zmienną %n% na teraz",{n:"daily::%player's uuid%"},function(v){return"set {"+v.n+"} to now"}),
delv:D("vr","stmt","usuń zmienną %n%",{n:"coins::%player%"},function(v){return"delete {"+v.n+"}"})
};
var cats={ev:"Zdarzenia",ct:"Sterowanie",ms:"Wiadomości",pl:"Gracz",wd:"Serwer",vt:"Ekonomia (Vault)",vr:"Zmienne"},uid=1,root=[],active=null;
function mk(id){var d=defs[id];return{u:uid++,id:id,v:JSON.parse(JSON.stringify(d.d)),k:[]}}
function find(a,u){for(var i=0;i<a.length;i++){if(a[i].u==u)return{a:a,i:i,b:a[i]};var r=find(a[i].k,u);if(r)return r}}
function inside(b,arr){return b.k===arr||b.k.some(function(c){return inside(c,arr)})}
function sp(n){return new Array(n+1).join("    ")}
function gen(a,dep,out){a.forEach(function(b){var D=defs[b.id],h=[].concat(D.g(b.v));h.forEach(function(l){var t=l.match(/^\t*/)[0].length;out.push(sp(dep+t)+l.slice(t))});
  if(D.kind!=="stmt"){var bd=dep+(D.bi||1);if(b.k.length)gen(b.k,bd,out);else out.push(sp(bd)+"# (pusty blok)")}})}
function code(){var o=[];root.forEach(function(b,i){if(i&&defs[b.id].kind==="hat")o.push("")});
  var out=[];root.forEach(function(b){if(defs[b.id].kind==="hat"&&out.length)out.push("");gen([b],0,out)});
  $("#code").textContent=out.length?out.join("\n"):"# Dodaj blok zdarzenia, np. „gdy gracz dołączy”";
  try{localStorage.setItem("rose-sk2",JSON.stringify({root:root,uid:uid}))}catch(e){}}
function slotEl(arr){var s=el("div","slot"+(arr===active?" act":""));
  s.onclick=function(e){e.stopPropagation();active=arr;draw()};
  s.ondragover=function(e){e.preventDefault();e.stopPropagation()};
  s.ondrop=function(e){e.preventDefault();e.stopPropagation();var t=e.dataTransfer.getData("text"),kids=Array.prototype.filter.call(s.children,function(c){return c.classList.contains("blk")}),idx=kids.length;
    for(var i=0;i<kids.length;i++){var r=kids[i].getBoundingClientRect();if(e.clientY<r.top+r.height/2){idx=i;break}}
    if(t.indexOf("p:")===0){arr.splice(idx,0,mk(t.slice(2)))}
    else if(t.indexOf("b:")===0){var f=find(root,t.slice(2));if(!f||inside(f.b,arr)||f.b.k===arr)return;f.a.splice(f.i,1);if(f.a===arr&&f.i<idx)idx--;arr.splice(idx,0,f.b)}
    draw()};
  arr.forEach(function(b){s.appendChild(blkEl(b,arr))});return s}
function blkEl(b,arr){var D=defs[b.id],e=el("div","blk "+D.cat+(D.kind==="hat"?" hat":""));e.draggable=true;
  e.ondragstart=function(ev){ev.stopPropagation();ev.dataTransfer.setData("text","b:"+b.u)};
  var h=el("div","bh");
  D.t.split(/(%\w+%)/).forEach(function(p){var m=/^%(\w+)%$/.exec(p);
    if(m){var i=el("input");if(b.v[m[1]]===undefined)b.v[m[1]]=D.d[m[1]]||"";i.value=b.v[m[1]];i.size=Math.max(3,i.value.length);i.oninput=function(){b.v[m[1]]=i.value;i.size=Math.max(3,i.value.length);code()};i.onclick=function(ev){ev.stopPropagation()};h.appendChild(i)}
    else if(p.trim())h.appendChild(document.createTextNode(p))});
  var x=el("span","x");[["↑",-1],["↓",1],["×",0]].forEach(function(a){var bt=el("button");bt.textContent=a[0];bt.onclick=function(ev){ev.stopPropagation();var i=arr.indexOf(b);
    if(a[1]===0){arr.splice(i,1);if(inside(b,active)||b.k===active)active=null}else{var j=i+a[1];if(j>=0&&j<arr.length){arr[i]=arr[j];arr[j]=b}}draw()};x.appendChild(bt)});
  h.appendChild(x);e.appendChild(h);if(D.kind!=="stmt")e.appendChild(slotEl(b.k));return e}
function draw(){var w=$("#ws");w.innerHTML="";w.appendChild(slotEl(root));if(!root.length){var p=el("p","sub");p.textContent="Pusto. Przeciągnij tu blok z palety albo kliknij go.";w.appendChild(p)}code()}
function addBlock(id){var D=defs[id],b=mk(id);
  if(D.kind==="hat")root.push(b);
  else{var t=active;if(!t){var hats=root.filter(function(r){return defs[r.id].kind==="hat"});if(!hats.length){var j=mk("join");root.push(j);hats=[j]}t=hats[hats.length-1].k}t.push(b)}
  if(D.kind!=="stmt")active=b.k;draw()}
var pal=$("#pal"),psr=el("input","psr");psr.placeholder="Szukaj bloku…";pal.appendChild(psr);psr.oninput=function(){var q=psr.value.toLowerCase();Array.prototype.forEach.call(pal.querySelectorAll(".chip"),function(c){c.style.display=c.textContent.toLowerCase().indexOf(q)>=0?"":"none"})};Object.keys(cats).forEach(function(c){var h=el("h3");h.textContent=cats[c];pal.appendChild(h);
  Object.keys(defs).forEach(function(id){var D=defs[id];if(D.cat!==c)return;var b=el("button","chip "+c);b.draggable=true;b.textContent=D.t.replace(/%(\w+)%/g,function(_,k){return D.d[k]});
    b.ondragstart=function(e){e.dataTransfer.setData("text","p:"+id)};b.onclick=function(){addBlock(id)};pal.appendChild(b)})});
function B(id,v,k){var b=mk(id);if(v)for(var x in v)b.v[x]=v[x];if(k)b.k=k;return b}
var UV="daily::%player's uuid%",HV="home::%player's uuid%";
var PR=[
["Proste","Powitanie gracza",function(){return[B("join",{},[B("setjoin",{m:"&8[&a+&8] &f%player%"}),B("title",{a:"&6&lWITAJ!",b:"&7Miło Cię widzieć, %player%"}),B("snd",{s:"entity.player.levelup"})])]}],
["Proste","Wiadomość wyjścia",function(){return[B("quit",{},[B("setquit",{m:"&8[&c-&8] &f%player%"})])]}],
["Proste","Komenda /spawn",function(){return[B("cmd",{c:"spawn"},[B("tpspawn",{w:"world"}),B("send",{m:"&aTeleportacja na spawn!"})])]}],
["Proste","Komenda /heal",function(){return[B("cmd",{c:"heal",p:"forge.heal"},[B("heal"),B("feed"),B("send",{m:"&aZostałeś wyleczony!"})])]}],
["Proste","Komenda /gmc (kreatywny)",function(){return[B("cmd",{c:"gmc",p:"forge.gm"},[B("gm",{g:"creative"}),B("send",{m:"&aTryb kreatywny włączony."})])]}],
["Proste","Własna wiadomość śmierci",function(){return[B("death",{},[B("setdeath",{m:"&c☠ &f%player% &7nie wytrzymał..."})])]}],
["Proste","Ogłoszenie o znalezieniu diamentu",function(){return[B("brk",{b:"diamond ore"},[B("bc",{m:"&b%player% &7znalazł diament!"})])]}],
["Proste","Ogłoszenie co 5 minut",function(){return[B("every",{n:"300"},[B("bc",{m:"&6&lSERWER &8» &fDołącz do nas na Discordzie!"})])]}],
["Proste","Efekty po wejściu",function(){return[B("join",{},[B("eff",{e:"speed",t:"2",d:"30"}),B("snd",{s:"entity.experience_orb.pickup"})])]}],
["Proste","Odrodzenie na spawnie",function(){return[B("respawn",{},[B("tpspawn",{w:"world"})])]}],
["Średnie","Zestaw startowy (pierwsze wejście)",function(){return[B("join",{},[B("ifnew",{},[B("give",{n:"1",i:"stone sword"}),B("give",{n:"16",i:"bread"}),B("send",{m:"&aOtrzymałeś zestaw startowy!"})])])]}],
["Średnie","Filtr zakazanych słów",function(){return[B("chat",{},[B("ifmsg",{w:"zakazane"},[B("canc"),B("send",{m:"&cNie używaj takich słów!"})])])]}],
["Średnie","Ochrona spawna przed budowaniem",function(){return[B("brk",{b:""},[B("ifw",{w:"world"},[B("ifnperm",{p:"forge.build"},[B("canc"),B("send",{m:"&cNie możesz tu budować!"})])])])]}],
["Średnie","Kit z cooldownem",function(){return[B("cmd",{c:"kit",p:"forge.kit",cd:"3600"},[B("give",{n:"1",i:"iron sword"}),B("give",{n:"32",i:"cooked beef"}),B("send",{m:"&aOdebrano zestaw!"})])]}],
["Średnie","Losowa teleportacja /rtp",function(){return[B("cmd",{c:"rtp",cd:"30"},[B("tp",{x:"random integer between -2000 and 2000",y:"100",z:"random integer between -2000 and 2000",w:"world"}),B("send",{m:"&aWylosowano nowe miejsce!"})])]}],
["Średnie","Prefix rangi na czacie",function(){return[B("chat",{},[B("ifperm",{p:"forge.vip"},[B("setchat",{m:"&7[&6VIP&7] &f%player%&8: &7%message%"})])])]}],
["Średnie","Domy: /sethome i /home",function(){return[B("cmd",{c:"sethome"},[B("set",{n:HV,v:"player's location"}),B("send",{m:"&aDom został ustawiony!"})]),B("cmd",{c:"home"},[B("ifnvar",{n:HV},[B("send",{m:"&cNie masz domu! Użyj /sethome"}),B("stop")]),B("tpto",{t:"{"+HV+"}"}),B("send",{m:"&aTeleportacja do domu!"})])]}],
["Zaawansowane","Nagroda dzienna /daily",function(){return[B("cmd",{c:"daily"},[B("ifvar",{n:UV},[B("ifdiff",{n:UV,t:"24 hours"},[B("send",{m:"&cNagroda jest dostępna raz na 24 godziny!"}),B("stop")])]),B("setnow",{n:UV}),B("give",{n:"5",i:"diamond"}),B("send",{m:"&aOdebrano nagrodę dzienną!"})])]}],
["Zaawansowane","Nagroda za zabicie gracza + licznik",function(){return[B("death",{},[B("ifatk",{},[B("addbalx",{n:"100",t:"attacker"}),B("msgto",{t:"attacker",m:"&a+100$ za zabicie gracza %player%!"}),B("add",{v:"1",n:"kills::%attacker's uuid%"})])])]}],
["Zaawansowane","Statystyki /staty",function(){return[B("cmd",{c:"staty"},[B("send",{m:"&7Zabójstwa: &c%{kills::%player's uuid%} ? 0%"})])]}],
["Zaawansowane","Sklep w GUI /sklep (Vault)",function(){return[B("cmd",{c:"sklep"},[B("openchest",{r:"3",n:"&6Sklep"}),B("raw",{c:"wait 1 tick"}),B("setslot",{s:"11",i:"diamond",n:"&bDiament &7(500$)"}),B("setslot",{s:"15",i:"golden apple",n:"&6Złote jabłko &7(100$)"})]),B("invclick",{},[B("ifgui",{n:"&6Sklep"},[B("canc"),B("ifclick",{s:"11"},[B("ifbal",{n:"500"},[B("rembal",{n:"500"}),B("give",{n:"1",i:"diamond"}),B("send",{m:"&aKupiono diament!"})]),B("els",{},[B("send",{m:"&cZa mało pieniędzy!"})])]),B("ifclick",{s:"15"},[B("ifbal",{n:"100"},[B("rembal",{n:"100"}),B("give",{n:"1",i:"golden apple"}),B("send",{m:"&aKupiono złote jabłko!"})]),B("els",{},[B("send",{m:"&cZa mało pieniędzy!"})])])])])]}],
["Zaawansowane","Przelewy /pay <gracz> <kwota>",function(){return[B("cmd",{c:"pay",a:"<player> <number>"},[B("ifc",{c:"arg-2 is less than or equal to 0"},[B("send",{m:"&cKwota musi być dodatnia!"}),B("stop")]),B("ifc",{c:"player's balance is less than arg-2"},[B("send",{m:"&cNie masz tyle pieniędzy!"}),B("stop")]),B("rembal",{n:"arg-2"}),B("addbalx",{n:"arg-2",t:"arg-1"}),B("send",{m:"&aWysłano &f%arg-2%$ &ado &f%arg-1%&a."}),B("msgto",{t:"arg-1",m:"&aOtrzymano &f%arg-2%$ &aod &f%player%&a."})])]}],
["Zaawansowane","Pasek koordynatów dla wszystkich",function(){return[B("every",{n:"1"},[B("lp",{},[B("act",{m:"&aX: &f%floor(x-coordinate of loop-player)% &aZ: &f%floor(z-coordinate of loop-player)%",t:"loop-player"})])])]}],
["Zaawansowane","Wejście VIP-a: ogłoszenie i efekt",function(){return[B("join",{},[B("ifperm",{p:"forge.vip"},[B("bc",{m:"&6[VIP] &f%player% &edołączył do gry!"}),B("eff",{e:"speed",t:"1",d:"60"})])])]}]
];
var psel=$("#pre"),lv={};
PR.forEach(function(p,i){if(!lv[p[0]]){lv[p[0]]=el("optgroup");lv[p[0]].label=p[0];psel.appendChild(lv[p[0]])}var o=el("option");o.value=i;o.textContent=p[1];lv[p[0]].appendChild(o)});
function example(){root=PR[0][2]();active=null;draw()}
$("#pl1").onclick=function(){root=PR[psel.value][2]();active=null;draw()};
$("#pl2").onclick=function(){root=root.concat(PR[psel.value][2]());draw()};$("#clr").onclick=function(){root=[];active=null;draw()};
try{var sv=JSON.parse(localStorage.getItem("rose-sk2")||"null");if(sv&&sv.root){root=sv.root;uid=sv.uid}else example()}catch(e){example()}
draw();

/* ---------- MOTD ---------- */
var PAL=[["0","#000000"],["1","#0000aa"],["2","#00aa00"],["3","#00aaaa"],["4","#aa0000"],["5","#aa00aa"],["6","#ffaa00"],["7","#aaaaaa"],["8","#555555"],["9","#5555ff"],["a","#55ff55"],["b","#55ffff"],["c","#ff5555"],["d","#ff55ff"],["e","#ffff55"],["f","#ffffff"]];
function parse(s){var T=[],c=null,f={},i=0;while(i<s.length){var ch=s[i];
  if((ch==="&"||ch==="§")&&i+1<s.length){var n=s[i+1].toLowerCase();
    if(n==="#"&&/^[0-9a-f]{6}$/i.test(s.substr(i+2,6))){c="#"+s.substr(i+2,6).toLowerCase();f={};i+=8;continue}
    var p=PAL.filter(function(x){return x[0]===n})[0];if(p){c=p[1];f={};i+=2;continue}
    if("lonmk".indexOf(n)>=0){f[n]=1;i+=2;continue}if(n==="r"){c=null;f={};i+=2;continue}}
  T.push({ch:ch,c:c,f:Object.assign({},f)});i++}return T}
function cen(s,on){if(!on)return s;var n=parse(s).length;return new Array(Math.max(0,Math.round((44-n)/2))+1).join(" ")+s}
function html(T){var o="",i=0;while(i<T.length){var t=T[i],j=i,txt="";while(j<T.length&&T[j].c===t.c&&JSON.stringify(T[j].f)===JSON.stringify(t.f)){txt+=T[j].ch;j++}
  var st="color:"+(t.c||"#aaaaaa")+(t.f.l?";font-weight:700":"")+(t.f.o?";font-style:italic":"")+(t.f.n||t.f.m?";text-decoration:"+(t.f.n?"underline ":"")+(t.f.m?"line-through":""):"");
  o+='<span style="'+st+'">'+txt.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</span>";i=j}return o}
function hx(c,m){var h=c.slice(1);if(m==="amp")return"&#"+h;return"§x"+h.split("").map(function(d){return"§"+d}).join("")}
function emit(T,m){var o="",pc=null,pf={},P=m==="amp"?"&":"§";
  T.forEach(function(t){var off=Object.keys(pf).some(function(k){return!t.f[k]});
    if(off||(!t.c&&pc)){o+=P+"r";pc=null;pf={}}
    if(t.c!==pc){var nm=PAL.filter(function(x){return x[1]===t.c})[0];o+=nm?P+nm[0]:hx(t.c,m);pc=t.c;pf={}}
    Object.keys(t.f).forEach(function(k){if(!pf[k]){o+=P+k;pf[k]=1}});o+=t.ch});return o}
function mini(T){var o="",i=0,tg={l:"bold",o:"italic",n:"underlined",m:"strikethrough",k:"obfuscated"};
  while(i<T.length){var t=T[i],j=i,txt="";while(j<T.length&&T[j].c===t.c&&JSON.stringify(T[j].f)===JSON.stringify(t.f)){txt+=T[j].ch;j++}
    var op="",cl="";if(t.c){op+="<"+t.c+">";cl="</"+t.c+">"}Object.keys(t.f).forEach(function(k){op+="<"+tg[k]+">";cl="</"+tg[k]+">"+cl});o+=op+txt+cl;i=j}return o}
function esc(s){return s.replace(/§/g,"\\u00A7").replace(/[^\x20-\x7e]/g,function(c){return"\\u"+("0000"+c.charCodeAt(0).toString(16)).slice(-4)})}
var lastIn=$("#l1");$("#l1").onfocus=function(){lastIn=this};$("#l2").onfocus=function(){lastIn=this};
function motd(){var a=cen($("#l1").value,$("#ce1").checked),b=cen($("#l2").value,$("#ce2").checked),A=parse(a),B=parse(b);
  $("#pv1").innerHTML=html(A);$("#pv2").innerHTML=html(B);
  $("#o1").textContent="motd="+esc(emit(A,"sect"))+"\\n"+esc(emit(B,"sect"));
  $("#o2").textContent=emit(A,"amp")+"\n"+emit(B,"amp");$("#o3").textContent=mini(A)+"\n"+mini(B);props();
  try{localStorage.setItem("forge-motd",JSON.stringify([$("#l1").value,$("#l2").value]))}catch(e){}}
try{var sm=JSON.parse(localStorage.getItem("forge-motd")||"null");if(sm){$("#l1").value=sm[0];$("#l2").value=sm[1]}}catch(e){}
function ins(s){var i=lastIn,a=i.selectionStart==null?i.value.length:i.selectionStart,b=i.selectionEnd==null?a:i.selectionEnd;i.value=i.value.slice(0,a)+s+i.value.slice(b);i.focus();i.setSelectionRange(a+s.length,a+s.length);motd()}
PAL.forEach(function(p){var b=el("button");b.style.background=p[1];b.title="&"+p[0];b.onclick=function(){ins("&"+p[0])};$("#sw").appendChild(b)});
[["l","B","Pogrubienie"],["o","I","Kursywa"],["n","U","Podkreślenie"],["m","S","Przekreślenie"],["k","?","Obfuscated"],["r","reset","Reset"]].forEach(function(f){var b=el("button","g");b.textContent=f[1];b.title=f[2]+" &"+f[0];b.onclick=function(){ins("&"+f[0])};$("#fm").appendChild(b)});
function lerp(a,b,t){var A=[1,3,5].map(function(i){return parseInt(a.substr(i,2),16)}),B=[1,3,5].map(function(i){return parseInt(b.substr(i,2),16)});
  return"#"+A.map(function(v,i){return("0"+Math.round(v+(B[i]-v)*t).toString(16)).slice(-2)}).join("")}
$("#gap").onclick=function(){var inp=$("#"+$("#gt").value),T=parse(inp.value),n=T.length,o="";T.forEach(function(t,i){o+="&"+(0?"":"")+"#"+lerp($("#ga").value,$("#gb").value,n>1?i/(n-1):0).slice(1)+($("#gbold").checked?"&l":"")+t.ch});inp.value=o;motd()};
var SC="ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ";
function small(s){return s.replace(/[a-z]/g,function(c){return SC[c.charCodeAt(0)-97]})}
$("#sc").onclick=function(){var i=lastIn,T=parse(i.value),o="";T.forEach(function(t){o+=t.ch});
  i.value=i.value.replace(/(&#[0-9a-fA-F]{6}|[&§][0-9a-fk-or])|([^&§]+|[&§])/g,function(m,code,txt){return code?code:small(txt)});motd()};
["l1","l2","ce1","ce2"].forEach(function(i){$("#"+i).oninput=motd;$("#"+i).onchange=motd});

/* ---------- CZCIONKI ---------- */
function rng(U,L,D,sp){return function(s){return Array.from(s).map(function(c){var x=c.codePointAt(0);
  if(U&&x>=65&&x<=90)return String.fromCodePoint(U+x-65);if(L&&x>=97&&x<=122)return String.fromCodePoint(L+x-97);if(D&&x>=48&&x<=57)return String.fromCodePoint(D+x-48);if(sp&&c===" ")return"\u3000";return c}).join("")}}
function sub(a,b){return function(s){return Array.from(s).map(function(c){var i=a.indexOf(c);return i>=0?b[i]:c}).join("")}}
var styles=[["Small caps",small],["Pogrubiony",rng(0x1D400,0x1D41A,0x1D7CE)],
["Kursywa",function(s){return rng(0x1D434,0x1D44E)(s).replace(/\u{1D455}/gu,"ℎ")}],["Pogrubiona kursywa",rng(0x1D468,0x1D482)],
["Sans",rng(0x1D5A0,0x1D5BA,0x1D7E2)],["Sans pogrubiony",rng(0x1D5D4,0x1D5EE,0x1D7EC)],["Sans kursywa",rng(0x1D608,0x1D622)],["Monospace",rng(0x1D670,0x1D68A,0x1D7F6)],
["Podwójna kreska",function(s){return rng(0x1D538,0x1D552,0x1D7D8)(s).replace(/\u{1D53A}/gu,"ℂ").replace(/\u{1D53F}/gu,"ℍ").replace(/\u{1D545}/gu,"ℕ").replace(/\u{1D547}/gu,"ℙ").replace(/\u{1D548}/gu,"ℚ").replace(/\u{1D549}/gu,"ℝ").replace(/\u{1D551}/gu,"ℤ")}],
["Pełna szerokość",rng(0xFF21,0xFF41,0xFF10,1)],["W kółkach",rng(0x24B6,0x24D0)],["W kwadratach",function(s){return rng(0x1F130)(s.toUpperCase())}],
["Indeks górny",sub("abcdefghijklmnopqrstuvwxyz0123456789","ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ⁰¹²³⁴⁵⁶⁷⁸⁹")],
["Do góry nogami",function(s){return Array.from(sub("abcdefghijklmnopqrstuvwxyz","ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz")(s.toLowerCase())).reverse().join("")}],
["Przekreślony",function(s){return Array.from(s).map(function(c){return c+"\u0336"}).join("")}],["Podkreślony",function(s){return Array.from(s).map(function(c){return c+"\u0332"}).join("")}],
["Rozstrzelony",function(s){return Array.from(s).join(" ")}]];
var decos=[["꧁","꧂"],["「","」"],["★ "," ★"],["» "," «"],["▌","▐"],["《","》"],["❖ "," ❖"],["⚔ "," ⚔"],["【","】"],["✦ "," ✦"]];
function fonts(){var t=$("#ft").value||" ",g=$("#fg");g.innerHTML="";styles.forEach(function(s){var o=s[1](t);g.appendChild(row(s[0],o,true))});
  var d=$("#fd");d.innerHTML="";decos.forEach(function(x){d.appendChild(row("Ozdobnik",x[0]+t+x[1],false))})}
function row(n,o,mo){var r=el("div","fo"),d=el("div"),sp=el("span");sp.textContent=o;var sm=el("small");sm.textContent=n;d.appendChild(sm);d.appendChild(sp);r.appendChild(d);
  var bs=el("div");bs.style.cssText="display:flex;gap:4px;flex:none";var c=el("button","g");c.textContent="Kopiuj";c.onclick=function(){cp(o)};bs.appendChild(c);
  if(mo){var m=el("button","g");m.textContent="MOTD";m.onclick=function(){$("#l1").value=o;motd();goTab("motd")};bs.appendChild(m)}r.appendChild(bs);return r}
$("#ft").oninput=fonts;fonts();

/* ---------- TYTUŁ ---------- */
function comp(text,a,b,gr,bold){if(!gr)return JSON.stringify({text:text,color:a,bold:bold||undefined});var ch=Array.from(text);
  return JSON.stringify(ch.map(function(c,i){return{text:c,color:lerp(a,b,ch.length>1?i/(ch.length-1):0),bold:bold||undefined}}))}
function span(text,a,b,gr){if(!gr)return'<span style="color:'+a+'">'+text+"</span>";var ch=Array.from(text);return ch.map(function(c,i){return'<span style="color:'+lerp(a,b,ch.length>1?i/(ch.length-1):0)+'">'+c.replace("<","&lt;")+"</span>"}).join("")}
function title(){var a=$("#tc1").value,b=$("#tc2").value,g=$("#tg").checked,bo=$("#tb").checked,t=$("#tt").value,s=$("#ts").value,ab=$("#ta").value,c3=$("#tc3").value;
  $("#tpt").innerHTML=span(t,a,b,g);$("#tpt").style.fontWeight=bo?700:400;$("#tps").innerHTML=span(s,c3,c3,false);
  $("#to").textContent=["/title @a times "+$("#tm").value,"/title @a subtitle "+comp(s,c3,c3,false),"/title @a title "+comp(t,a,b,g,bo),"/title @a actionbar "+comp(ab,c3,c3,false)].join("\n")}
["tt","ts","ta","tc1","tc2","tc3","tg","tb","tm"].forEach(function(i){$("#"+i).oninput=title;$("#"+i).onchange=title});title();

/* ---------- PROPERTIES ---------- */
var PD=[["server-port","num",25565],["max-players","num",100],["gamemode","sel","survival",["survival","creative","adventure","spectator"]],["difficulty","sel","normal",["peaceful","easy","normal","hard"]],
["pvp","bool",true],["online-mode","bool",true],["white-list","bool",false],["enforce-whitelist","bool",false],["hardcore","bool",false],["allow-flight","bool",false],["allow-nether","bool",true],["spawn-monsters","bool",true],["enable-command-block","bool",false],["force-gamemode","bool",false],
["view-distance","num",10],["simulation-distance","num",8],["spawn-protection","num",16],["level-name","txt","world"],["level-seed","txt",""]];
var pv={};PD.forEach(function(p){pv[p[0]]=p[2];var l=el("label","f"),i;l.textContent=p[0];
  if(p[1]==="sel"){i=el("select");p[3].forEach(function(o){var op=el("option");op.textContent=o;i.appendChild(op)});i.value=p[2]}
  else if(p[1]==="bool"){i=el("select");["true","false"].forEach(function(o){var op=el("option");op.textContent=o;i.appendChild(op)});i.value=String(p[2])}
  else{i=el("input");i.type=p[1]==="num"?"number":"text";i.value=p[2]}
  i.oninput=i.onchange=function(){pv[p[0]]=i.value;props()};l.appendChild(i);$("#pf").appendChild(l)});
function props(){var m=$("#o1").textContent;$("#po").textContent="#Minecraft server properties\n#Wygenerowane w Forge\n"+m+"\n"+PD.map(function(p){return p[0]+"="+pv[p[0]]}).join("\n")}
/* ---------- wspólne ---------- */
function hexRGB(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function toHex(a){return"#"+a.map(function(v){return("0"+Math.max(0,Math.min(255,Math.round(v))).toString(16)).slice(-2)}).join("")}
function dk(h,f){return toHex(hexRGB(h).map(function(v){return v*f}))}
function lum(h){var c=hexRGB(h);return(.299*c[0]+.587*c[1]+.114*c[2])/255}
function dl(cv,sc,name){var o=document.createElement("canvas");o.width=cv.width*sc;o.height=cv.height*sc;var c=o.getContext("2d");c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,o.width,o.height);
  o.toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();toast("Pobieranie: "+name)})}

/* ---------- PREFIKSY (zaokrąglone odznaki) ---------- */
var F5={"A": "0E11111F111111", "B": "1E11111E11111E", "C": "0E11101010110E", "D": "1E11111111111E", "E": "1F10101E10101F", "F": "1F10101E101010", "G": "0E11101711110F", "H": "1111111F111111", "I": "0E04040404040E", "J": "0702020202120C", "K": "11121418141211", "L": "1010101010101F", "M": "111B1515111111", "N": "11111915131111", "O": "0E11111111110E", "P": "1E11111E101010", "Q": "0E11111115120D", "R": "1E11111E141211", "S": "0F10100E01011E", "T": "1F040404040404", "U": "1111111111110E", "V": "11111111110A04", "W": "1111111515150A", "X": "11110A040A1111", "Y": "1111110A040404", "Z": "1F01020408101F", "0": "0E11131519110E", "1": "040C040404040E", "2": "0E11010204081F", "3": "1F02040201110E", "4": "02060A121F0202", "5": "1F101E0101110E", "6": "0608101E11110E", "7": "1F010204080808", "8": "0E11110E11110E", "9": "0E11110F01020C", "-": "0000001F000000", "_": "0000000000001F", ".": "00000000000C0C", "!": "04040404040004", "?": "0E110102040004", "+": "0004041F040400", ":": "000C0C000C0C00", "[": "0E08080808080E", "]": "0E02020202020E", "|": "04040404040404", "*": "00150E1F0E1500", "#": "0A0A1F0A1F0A0A", "<": "02040810080402", ">": "08040201020408", "/": "01010204081010"};
var PFC=["#ff1a1a","#ff4d4d","#cc0000","#8b0000","#0a6cff","#1e9bff","#0000cc","#00b300","#33ff33","#00ff66","#007a1f","#ffcc00","#ffee00","#ffaa00","#ff8844","#ff7700","#ff9900","#9900cc","#cc00ff","#ff00cc","#00ffff","#00ccff","#ffffff","#7a7a7a","#555555","#1a1a1a","#ff66aa","#8844ff"];
var pfz=6,pfc=document.createElement("canvas");
function glyph(ch){var h=F5[ch]||F5["?"],r=[];for(var i=0;i<7;i++)r.push(parseInt(h.substr(i*2,2),16));return r}
function pf(){var t=($("#pf-n").value||" ").toUpperCase(),cs=Array.from(t),gl=[],W=0;
  cs.forEach(function(ch){gl.push(ch===" "?[0,0,0,0,0,0,0]:glyph(ch));W+=(ch===" "?3:5)+1});W=Math.max(1,W-1);
  var px_=2,py_=1,iw=W+px_*2,ih=7+py_*2,w=iw+2,h=ih+2;pfc.width=w;pfc.height=h;var x=pfc.getContext("2d");x.clearRect(0,0,w,h);
  var c1=$("#pf-c1").value,c2=$("#pf-c2").value,c3=$("#pf-c3").value,c4=$("#pf-c4").value;
  function f(c,a,b,cw,ch){x.fillStyle=c;x.fillRect(a,b,cw,ch)}
  f(c4,0,0,w,h);x.clearRect(0,0,1,1);x.clearRect(w-1,0,1,1);x.clearRect(0,h-1,1,1);x.clearRect(w-1,h-1,1,1);
  f(c1,1,1,iw,ih);f(c4,1,1,1,1);f(c4,w-2,1,1,1);f(c4,1,h-2,1,1);f(c4,w-2,h-2,1,1);
  function txt(col,ox,oy){var cx=0;gl.forEach(function(g,gi){var gw=cs[gi]===" "?3:5;for(var r=0;r<7;r++)for(var b=0;b<5;b++)if(g[r]&(16>>b))f(col,1+px_+cx+b+ox,1+py_+r+oy,1,1);cx+=gw+1})}
  txt(c3,1,1);txt(c2,0,0);
  var im=$("#pf-img");im.src=pfc.toDataURL();im.style.width=w*pfz+"px";im.style.height=h*pfz+"px";$("#pf-z").textContent=pfz+"x";
  var nm=(t.trim()||"rank").toLowerCase().replace(/[^a-z0-9_]/g,"_");
  $("#pf-nx").textContent="# plugins/Nexo/glyphs/ranks.yml (wzór – dostosuj do swojej wersji Nexo)\n"+nm+":\n  texture: ranks/"+nm+".png\n  ascent: 8\n  height: "+h+"\n  chat:\n    placeholders:\n      - ':"+nm+":'\n";
  $("#pf-tp").textContent="resourcepack/\n├── pack.mcmeta\n├── pack.png\n└── assets/\n    └── nexo/\n        └── textures/\n            └── ranks/\n                └── "+nm+".png   (rozmiar: "+w+"×"+h+" px)\n";
  pf.nm=nm}
function pfDerive(c){$("#pf-c1").value=c;$("#pf-c2").value=lum(c)>.62?"#1a1a1a":"#ffffff";$("#pf-c3").value=dk(c,lum(c)>.62?.75:.5);$("#pf-c4").value=dk(c,.55)}
PFC.forEach(function(c){var b=el("button");b.style.background=c;b.title=c;b.onclick=function(){pfDerive(c);pf()};$("#pf-sw").appendChild(b)});
$("#pf-n").oninput=pf;$("#pf-c1").oninput=function(){pfDerive(this.value);pf()};["pf-c2","pf-c3","pf-c4"].forEach(function(i){$("#"+i).oninput=pf});
$("#pf-zm").onclick=function(){pfz=Math.max(1,pfz-1);pf()};$("#pf-zp").onclick=function(){pfz=Math.min(20,pfz+1);pf()};
$("#pf-dl").onclick=function(){dl(pfc,pfz,"rank_"+pf.nm+".png")};$("#pf-d1").onclick=function(){dl(pfc,1,"rank_"+pf.nm+".png")};
pfDerive("#ff1a1a");pf();

/* ---------- PIXEL ART ---------- */
var PXP={k:"#1b1b1f",w:"#ffffff",l:"#d4d8de",s:"#9aa1ab",S:"#5b616b",r:"#e63946",R:"#8f1d2a",o:"#f4893a",y:"#ffd23f",Y:"#c99410",g:"#4cc15a",G:"#25833a",b:"#3b82f6",B:"#1f4fb8",c:"#5ce1e6",p:"#f06aa8",u:"#8a4bd8",n:"#94603a",N:"#5e3b20"};
var ICONS=[["Serce", ["...kkkk..kkkk...", "..krrrRkkrrrRk..", ".krrrrrrrrrrrRk.", "krrrrrrrrrrrrrRk", "krrrwrrrrrrrrrRk", "krrwrrrrrrrrrrRk", "krrwrrrrrrrrrrRk", "kRrrrrrrrrrrrrRk", ".krrrrrrrrrrrRk.", ".kRrrrrrrrrrrRk.", "..kRrrrrrrrrRk..", "...kRrrrrrrRk...", "....kRrrrrRk....", ".....kRRRRk.....", "......kkkk......", "................"]], ["Gwiazda", [".......k........", "......kYk.......", "......kYk.......", ".....kyyYk......", ".....kywYk......", ".kkkkkywYkkkkk..", "kYyyyyyyyyyyyYk.", ".kYyyyyyyyyyYk..", "..kYyyyyyyyYk...", "...kyyyyyyYk....", "...kyyyyyyYk....", "...kyyYYYyYk....", "...kYYkkkYYk....", "..kYkk...kkYk...", "...k.......k....", "................"]], ["Diament", ["................", ".....kkkkk......", "....kccccck.....", "...kccwcccck....", "..kccccccccck...", "..kwwwwwwwwwwk..", "...kcbbbbbckk...", "...kccbbbcck....", "....kcbbbck.....", "....kcbbbck.....", ".....kcbck......", ".....kcbck......", "......kbk.......", "......kbk.......", ".......k........", "................"]], ["Szmaragd", ["................", "................", "....kkkkkkk.....", "...kgggggggk....", "..kgwwggggggk...", ".kggwGGGGGGggk..", ".kgggGGGGGGggk..", ".kgggGGGGGGggk..", ".kgggGGGGGGggk..", ".kgggGGGGGGggk..", ".kgggGGGGGGggk..", "..kgggggggggk...", "...kgggggggk....", "....kkkkkkk.....", "................", "................"]], ["Moneta", ["................", ".....kkkkkk.....", "....kyyyyyyk....", "...kywyYYyyyk...", "..kywYYyyYYyyk..", ".kyyYyyYYyyYyyk.", ".kyyYyyYYyyYyyk.", ".kyYyyyYYyyyYyk.", ".kyYyyyYYyyyYyk.", ".kyyYyyYYyyYyyk.", ".kyyYyyYYyyYyyk.", "..kyyYYyyYYyyk..", "...kyyyYYyyyk...", "....kyyyyyyk....", ".....kkkkkk.....", "................"]], ["Jabłko", ["...........k....", "........kkkgk...", ".......kngggk...", ".......knggk....", "....kkkknkgkk...", "...krrrnrrrrRk..", "..krrrrnrrrrrRk.", ".krrrrrrrrrrrrRk", ".krrwrrrrrrrrrRk", "kRrrwrrrrrrrrrRk", ".krrrrrrrrrrrrRk", ".kRrrrrrrrrrrrRk", "..kRrrrrrrrrrRk.", "...kRRRRRRRRRk..", "....kkkkkkkkk...", "................"]], ["Miecz", ["................", ".............k..", "...........kkwk.", "..........kllsk.", ".........kllssk.", "........kllssk..", ".......kllssk...", "...kk.kllssk....", "..kYykllssk.....", "...kYylssk......", "...klYysk.......", "....kNYyk.......", "...kNkkYyk......", "..kNk..kYk......", ".kyk....k.......", "..k............."]], ["Kilof", ["................", "....kk..........", "...kllk.........", "..klkssk........", "...k.kssk.......", "......kssk......", ".......kssk.....", "........kssk....", ".......knNssk...", "......knNkkssk..", ".....knNk..kSsk.", "....knNk....kSsk", "...knNk......kSk", "..knNk........k.", ".knNk...........", "..kk............"]], ["Siekiera", ["........k.......", ".......kSkkk....", ".......kSllSkk..", "........ksslsSk.", "........ksssllk.", "........kSsssSk.", ".........ksssSk.", ".........knSSSk.", "........knNkkSk.", ".......knNk..k..", "......knNk......", ".....knNk.......", "....knNk........", "...knNk.........", "..knNk..........", "...kk..........."]], ["Tarcza", ["................", "..kkkkkkkkkkk...", ".kbbbbbbBBBBBk..", ".kbbbbbbBBBBBk..", ".kbbbbbwwBBBBk..", ".kbbbbbwwBBBBk..", ".kbbwwwwwwwwBk..", ".kbbwwwwwwwwBk..", ".kbbbbbwwBBBBk..", "..kbbbbwwBBBk...", "...kbbbwwBBk....", "....kbbwwBk.....", ".....kbbBk......", ".....kbbBk......", "......kbk.......", ".......k........"]], ["Mikstura", ["................", ".....kkkkkk.....", "....knnnnnnk....", "....knnnnnnk....", ".....kllllk.....", ".....klwllk.....", "....kllllllk....", "...kllllllllk...", "...kllllllllk...", "..kluwuuuuuulk..", "..kluwuuuuuulk..", "..kluuuuuuuulk..", "...kluuuuuulk...", "...klluuuullk...", "....kllllllk....", ".....kkkkkk....."]], ["Klucz", ["................", "....kkk.........", "...kyyyk........", "..kywyyyk.......", ".kyyykyyyk......", ".kyyk.kyyk......", ".kyyykyyyk......", "..kyyyyyyk......", "...kyyykyyk.....", "....kkk.kyykk...", ".........kyyYk..", "..........kyyYk.", ".........kYkyyYk", "..........kYkyyk", "...........kYkk.", "............k..."]], ["Bomba", ["............k...", "...........kyk..", "............kok.", "......kkk..knkyk", "....kkSSSkknk.k.", "...kSSSSSSnk....", "..kSSSwSSSSSk...", "..kSSwSSSSSSk...", ".kSSSwSSSSSSSk..", ".kSSSSSSSSSSSk..", ".kSSSSSSSSSSSk..", "..kSSSSSSSSSk...", "..kSSSSSSSSSk...", "...kSSSSSSSk....", "....kkSSSkk.....", "......kkk......."]], ["Korona", ["................", ".......k........", "..k...kyk....k..", ".kyk..kyk...kyk.", "..k...kyk...kk..", ".kyk.kyyyk.kyk..", ".kyykkyyykkyyk..", ".kyyyyyyyyyyyk..", ".kyyyyyyyyyyyk..", ".kyyyyyyyyyyyk..", ".kyyryycyyryyk..", ".kyyyyyyyyyyyk..", ".kYYYYYYYYYYYYk.", ".kYYYYYYYYYYYYk.", "..kkkkkkkkkkkk..", "................"]], ["Czaszka", ["................", ".....kkkkkk.....", "....kllllllk....", "...kllllllllk...", "..kllllllllllk..", "..klkkkllkkklk..", "..klkkkllkkklk..", "..klkkkllkkklk..", "..kllllllllllk..", "..kllllkkllllk..", "...klllkklllk...", "...kllllllllk...", "...kllllllllk...", "...klklkklklk...", "....k.k..k.k....", "................"]], ["Creeper", ["................", ".GggggGggggGggg.", ".gGggggGggggGgg.", ".ggGggggGggggGg.", ".ggkkkkggkkkkgG.", ".ggkkkkggkkkkgg.", ".Ggkkkkggkkkkgg.", ".gGkkkkGgkkkkgg.", ".ggGggkkkkgggGg.", ".gggGgkkkkggggG.", ".ggggkkkkkkgggg.", ".GgggkkkkkkGggg.", ".gGggkkGgkkgGgg.", ".ggGgkkgGkkggGg.", ".gggGggggGggggG.", "................"]], ["Płomień", ["........k.......", ".......kok......", ".......kook.....", ".......koook....", "......koooook...", ".....kooooook...", "....koooooook...", "...kooyyyyook...", "..kooyyyyyook...", ".kooyyyyyyook...", "kooyywwwwyook...", "kooyywwwwyook...", ".kooywwwwyook...", "..kooywwwyook...", "...kooyywyook...", "....kkkkkkkk...."]], ["Chmura", ["................", "................", ".......kkkkk....", "......kwwwwlk...", ".....kwwwwwwlk..", "....kkwwwwwwlk..", "...kwwwwwwwwwlk.", "..kwwwwwwwwwwlk.", ".kwwwwwwwwwwwwlk", ".kwwwwwwwwwwwwlk", ".klwwwwwwwwwwwwl", "..klwwwwwwwwwwlk", "...klllllllllllk", "....kkkkkkkklkk.", "............k...", "................"]], ["Słońce", [".......o........", "................", ".......o........", "...o........o...", "....o.yyyY.o....", ".....yyyyyY.....", "....yyyyyyyY....", "....yyyyyyyY....", "o.o.yyyyyyyY.oo.", "....YyyyyyyY....", ".....YyyyyY.....", "....o.YYYY.o....", "...o........o...", "........o.......", "........o.......", "................"]], ["Księżyc", ["................", "......k.........", "....kkYk........", "...kyYk.........", "..kyyYk.........", ".kyyYk..........", ".kyyYk..........", "kyyyYk..........", "kyyyyYk.........", "kYyyyYk.........", ".kyyyyYkk...k...", ".kYyyyyyYkkkYk..", "..kYyyyyyyyYk...", "...kYYyyyYYk....", "....kkYYYkk.....", "......kkk......."]], ["Grzyb", ["................", "................", ".....kkkkkk.....", "....krrrrrrk....", "...krrrrrwwrk...", "..krrrrrrrwrrk..", ".krrwwrrrrrrrrk.", "krrrwrrrrrrrrrrk", "krrrrrrrwrrrrrrk", "krrrrrrrrrrrrrrk", ".kkkkllllsskkkk.", "....kllllssk....", "....kllllssk....", "....kllllssk....", "....kllllssk....", ".....kkkkkk....."]], ["Drzewo", ["................", "......kkkk......", ".....kgggGk.....", "....kgwgggGk....", "....kgggggGk....", "....kgggggGk....", "...kgggggggGk...", "...kgggggggGk...", "..kGggggggggGk..", "...kgggggggGk...", "...kGggggggGk...", "....kGggggGk....", ".....kGggGk.....", "......knnk......", "......knnk......", ".......kk......."]], ["Skrzynia", ["................", "................", "................", ".kkkkkkkkkkkkkk.", "kYNNNNNNNNNNNNYk", "kYNNNNNNNNNNNNYk", "kYNNNNNNNNNNNNYk", "kYNNNNNyyNNNNNYk", "kYkkkkkyykkkkkYk", "kYnnnnnyynnnnnYk", "kYnnnnnyynnnnnYk", "kYnnnnnnnnnnnnYk", "kYnnnnnnnnnnnnYk", "kYnnnnnnnnnnnnYk", ".kkkkkkkkkkkkkk.", "................"]], ["Książka", ["................", "...kkkkkkkkkk...", "..kBBbbbbbbbbk..", "..kBBbbbbbbbwk..", "..kBBbbbbbbbwk..", "..kBBbyyyyybwk..", "..kBBbbbbbbbwk..", "..kBBbyyyybbwk..", "..kBBbbbbbbbwk..", "..kBBbbbbbbbwk..", "..kBBbbbbbbbwk..", "..kBBbbbbbbbwk..", "..kBBbbbbbbbwk..", "..kBBbbbbbbbbk..", "...kkkkkkkkkk...", "................"]], ["Ryba", ["................", "................", "................", "..............k.", ".....kkkkk...kok", "...kkoooookkkook", "..kokooooooooook", "..kooooooooooook", ".koooooooooooook", "..koooyyyyoooook", "..koooyyyyookook", "...kkoooookk.kok", ".....kkkkk....k.", "................", "................", "................"]], ["Prezent", ["................", "....kk...kk.....", "...kyyk.kyyk....", "....kyykyyk.....", ".....kykyk......", "..kkkkkkkkkkkk..", ".kRRRRRyyRRRRRk.", ".kRRRRRyyRRRRRk.", ".kRRRRRyyRRRRRk.", ".kyyyyyyyyyyyyk.", ".kyyyyyyyyyyyyk.", ".krrrrryyrrrrrk.", ".krrrrryyrrrrrk.", ".krrrrryyrrrrrk.", "..kkkkkkkkkkkk..", "................"]], ["Błyskawica", [".........kk.....", "........kyyk....", ".......kyyk.....", "......kywk......", ".....kywyk......", ".....kyykkkkk...", "....kyyyyyyyyk..", "...kyyyyyyyyk...", "..kyyyyyyyyk....", "...kkkkyyyk.....", ".....kyyyk......", ".....kyyk.......", ".....kyk........", "....kyk.........", ".....k..........", "................"]], ["Perła", ["................", "................", ".....kkkkkk.....", "....kcccccbk....", "...kcccccccbk...", "..kccwwcccccbk..", "..kccwccccccbk..", "..kcccccccccbk..", "..kcccccccccbk..", "..kcccccccccbk..", "..kbccccccccbk..", "...kbccccccbk...", "....kbbbbbbk....", ".....kkkkkk.....", "................", "................"]], ["Strzała", ["...........kkkk.", "..........kssssk", "...........ksssk", "...........knssk", "..........knnksk", ".........knnk.k.", "........knnk....", ".......knnk.....", "......knnk......", ".....knnk.......", "..k.knnk........", ".kwknnk.........", ".kwwnk..........", ".kwwwk..........", "..kkk...........", "................"]]];
var pxN=16,pxA=[],pxu=[],pxr=[],pxcol="#e63946",pxt="b",pxdown=false,pxS=512,pxw=480,pxpage=0;
function pxNew(n){pxN=n;pxA=new Array(n*n).fill("")}pxNew(16);
function pxDraw(){var cv=$("#px-cv"),n=pxN,s=pxS/n;cv.width=cv.height=pxS;var c=cv.getContext("2d");
  for(var y=0;y<n;y++)for(var x=0;x<n;x++){c.fillStyle=(x+y)%2?"#f1f1f4":"#e3e3e8";c.fillRect(x*s,y*s,s,s);var v=pxA[y*n+x];if(v){c.fillStyle=v;c.fillRect(x*s,y*s,s,s)}}
  if($("#px-gr").checked){c.strokeStyle="rgba(0,0,0,.14)";c.lineWidth=1;c.beginPath();for(var i=0;i<=n;i++){c.moveTo(i*s+.5,0);c.lineTo(i*s+.5,pxS);c.moveTo(0,i*s+.5);c.lineTo(pxS,i*s+.5)}c.stroke()}
  cv.style.setProperty("--pw",pxw+"px")}
function pxSnap(){pxu.push({n:pxN,d:pxA.slice()});if(pxu.length>60)pxu.shift();pxr=[]}
function pxRestore(o){pxN=o.n;pxA=o.d.slice();$("#px-sz").value=pxN;pxDraw()}
function pxFill(x,y,to){var n=pxN,from=pxA[y*n+x];if(from===to)return;var st=[[x,y]];while(st.length){var p=st.pop(),a=p[0],b=p[1];if(a<0||b<0||a>=n||b>=n||pxA[b*n+a]!==from)continue;pxA[b*n+a]=to;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}}
function pxTool(t){pxt=t;$$("#px-tl [data-t]").forEach(function(b){b.className=b.dataset.t===t?"on":"g"})}
function pxApply(x,y){var n=pxN;if(x<0||y<0||x>=n||y>=n)return;
  if(pxt==="b")pxA[y*n+x]=pxcol;else if(pxt==="e")pxA[y*n+x]="";else if(pxt==="f")pxFill(x,y,pxcol);
  else if(pxt==="i"){var v=pxA[y*n+x];if(v){pxcol=v;$("#px-col").value=v;pxTool("b")}}pxDraw()}
function pxCell(e){var r=$("#px-cv").getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*pxN),Math.floor((e.clientY-r.top)/r.height*pxN)]}
var pcv=$("#px-cv");
pcv.addEventListener("pointerdown",function(e){pxdown=true;pcv.setPointerCapture(e.pointerId);pxSnap();var c=pxCell(e);pxApply(c[0],c[1])});
pcv.addEventListener("pointermove",function(e){if(pxdown&&(pxt==="b"||pxt==="e")){var c=pxCell(e);pxApply(c[0],c[1])}});
pcv.addEventListener("pointerup",function(){pxdown=false});
$$("#px-tl [data-t]").forEach(function(b){b.onclick=function(){pxTool(b.dataset.t)}});
$("#px-un").onclick=function(){if(pxu.length){pxr.push({n:pxN,d:pxA.slice()});pxRestore(pxu.pop())}};
$("#px-re").onclick=function(){if(pxr.length){pxu.push({n:pxN,d:pxA.slice()});pxRestore(pxr.pop())}};
$("#px-fl").onclick=function(){pxSnap();var n=pxN,o=[];for(var y=0;y<n;y++)for(var x=0;x<n;x++)o[y*n+x]=pxA[y*n+(n-1-x)];pxA=o;pxDraw()};
$("#px-cl").onclick=function(){pxSnap();pxA=new Array(pxN*pxN).fill("");pxDraw()};
$("#px-sz").onchange=function(){pxSnap();pxNew(+this.value);pxDraw()};
$("#px-gr").onchange=pxDraw;
$("#px-col").oninput=function(){pxcol=this.value;if(pxt==="e"||pxt==="i")pxTool("b")};
$("#px-zm").onclick=function(){pxw=Math.max(240,pxw-60);pxDraw()};$("#px-zp").onclick=function(){pxw=Math.min(720,pxw+60);pxDraw()};
var PXPAL=["#1b1b1f","#ffffff","#9aa1ab","#5b616b","#e63946","#8f1d2a","#f4893a","#ffd23f","#c99410","#4cc15a","#25833a","#3b82f6","#1f4fb8","#5ce1e6","#f06aa8","#8a4bd8","#94603a","#5e3b20","#ff6b6b","#ffa94d","#ffe066","#69db7c","#4dabf7","#da77f2","#f8f9fa","#868e96","#343a40","#ffc9c9"];
PXPAL.forEach(function(c){var b=el("button");b.style.background=c;b.title=c;b.onclick=function(){pxcol=c;$("#px-col").value=c;if(pxt==="e"||pxt==="i")pxTool("b")};$("#px-pal").appendChild(b)});
function pxOut(){var c=document.createElement("canvas");c.width=c.height=pxN;var x=c.getContext("2d");for(var i=0;i<pxA.length;i++)if(pxA[i]){x.fillStyle=pxA[i];x.fillRect(i%pxN,Math.floor(i/pxN),1,1)}return c}
$("#px-d1").onclick=function(){dl(pxOut(),1,"pixelart_"+pxN+"x"+pxN+".png")};$("#px-d2").onclick=function(){dl(pxOut(),Math.max(1,Math.round(512/pxN)),"pixelart_"+pxN+"x"+pxN+"_duze.png")};
document.addEventListener("keydown",function(e){if(!$("#pxa").classList.contains("on")||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;var k=e.key.toLowerCase();
  if(e.ctrlKey&&k==="z"){e.preventDefault();$("#px-un").click()}else if(e.ctrlKey&&k==="y"){e.preventDefault();$("#px-re").click()}else if({b:1,e:1,f:1,i:1}[k]&&!e.ctrlKey)pxTool(k)});
function loadIcon(ic){pxSnap();pxNew(16);$("#px-sz").value="16";ic[1].forEach(function(r,y){for(var i=0;i<16;i++){var k=r[i];pxA[y*16+i]=k&&k!=="."?PXP[k]:""}});pxDraw();toast("Wczytano: "+ic[0])}
function gal(){var q=($("#px-q").value||"").toLowerCase(),list=ICONS.filter(function(i){return i[0].toLowerCase().indexOf(q)>=0}),per=9,pages=Math.max(1,Math.ceil(list.length/per));pxpage=Math.min(pxpage,pages-1);
  var g=$("#px-gal");g.innerHTML="";
  list.slice(pxpage*per,pxpage*per+per).forEach(function(ic){var d=el("div","it"),c=el("canvas");c.width=c.height=16;var x=c.getContext("2d");
    ic[1].forEach(function(r,y){for(var i=0;i<r.length;i++){var k=r[i];if(k!=="."){x.fillStyle=PXP[k];x.fillRect(i,y,1,1)}}});
    var n=el("div");n.textContent=ic[0];n.style.cssText="font-weight:600;font-size:13px;margin:6px 0";var b=el("button");b.textContent="Wybierz";b.onclick=function(){loadIcon(ic)};
    d.appendChild(c);d.appendChild(n);d.appendChild(b);g.appendChild(d)});
  var p=$("#px-pg");p.innerHTML="";for(var i=0;i<pages;i++){(function(i){var b=el("button",i===pxpage?"on":"g");b.textContent=i+1;b.onclick=function(){pxpage=i;gal()};p.appendChild(b)})(i)}}
$("#px-q").oninput=function(){pxpage=0;gal()};
pxTool("b");pxDraw();gal();

/* ---------- GRADIENTY ---------- */
var gc=["#ff7a2f","#ffd23f"],gf="mini",GN={l:"bold",o:"italic",n:"underlined",m:"strikethrough",k:"obfuscated"};
var GP=[["#ff0000","#ffff00","#00ff00","#00ffff","#0000ff","#ff00ff"],["#ff7a2f","#ffd23f"],["#ff0844","#ffb199"],["#00c6ff","#0072ff"],["#f953c6","#b91d73"],["#11998e","#38ef7d"],["#fc4a1a","#f7b733"],["#8e2de2","#4a00e0"],["#e65c00","#f9d423"],["#ff512f","#dd2476"],["#00f260","#0575e6"],["#fdc830","#f37335"],["#ee0979","#ff6a00"],["#43cea2","#185a9d"],["#ff9a9e","#fad0c4"],["#a8ff78","#78ffd6"],["#c31432","#240b36"],["#56ab2f","#a8e063"],["#4e54c8","#8f94fb"],["#ff0000","#880000"],["#ffffff","#666666"],["#f12711","#f5af19"],["#0f2027","#2c5364"],["#ff6e7f","#bfe9ff"]];
function gAt(t){if(gc.length===1)return gc[0];var k=gc.length-1,p=t*k,i=Math.min(k-1,Math.floor(p));return lerp(gc[i],gc[i+1],p-i)}
function gr(){var txt=$("#gr-t").value,ch=Array.from(txt),fm=[];Object.keys(GN).forEach(function(k){if($("#gr-"+k).checked)fm.push(k)});
  var cols=ch.map(function(c,i){return gAt(ch.length>1?i/(ch.length-1):0)}),o="";
  if(gf==="mini"){var op="",cl="";fm.forEach(function(k){op+="<"+GN[k]+">";cl="</"+GN[k]+">"+cl});o=gc.length>1?"<gradient:"+gc.join(":")+">"+op+txt+cl+"</gradient>":"<"+gc[0]+">"+op+txt+cl}
  else{var fc=fm.map(function(k){return"&"+k}).join("");ch.forEach(function(c,i){if(c===" "||c==="\n"){o+=c;return}var h=cols[i].slice(1);
    o+=(gf==="legacy"?"&#"+h:gf==="bukkit"?"&x"+h.split("").map(function(d){return"&"+d}).join(""):"<#"+h+">")+fc+c})}
  $("#gr-out").textContent=o;
  var st=(fm.indexOf("l")>=0?"font-weight:700;":"")+(fm.indexOf("o")>=0?"font-style:italic;":"")+(fm.indexOf("n")>=0||fm.indexOf("m")>=0?"text-decoration:"+(fm.indexOf("n")>=0?"underline ":"")+(fm.indexOf("m")>=0?"line-through":"")+";":"");
  $("#gr-pv").innerHTML=ch.map(function(c,i){return c==="\n"?"<br>":'<span style="color:'+cols[i]+";"+st+'">'+c.replace("&","&amp;").replace("<","&lt;")+"</span>"}).join("")||"&nbsp;";
  $("#gr-cn").textContent="KOLORY: "+gc.length;
  var cl=$("#gr-cl");cl.innerHTML="";gc.forEach(function(c,i){var r=el("div","grow"),a=el("input"),t=el("input"),x=el("button","g");a.type="color";a.value=c;t.type="text";t.value=c;t.maxLength=7;x.textContent="×";x.disabled=gc.length<=1;
    a.oninput=function(){gc[i]=a.value;gr()};t.onchange=function(){if(/^#[0-9a-f]{6}$/i.test(t.value)){gc[i]=t.value.toLowerCase();gr()}else t.value=gc[i]};x.onclick=function(){gc.splice(i,1);gr()};
    r.appendChild(a);r.appendChild(t);r.appendChild(x);cl.appendChild(r)});
  $$("#gr-fm [data-f]").forEach(function(b){b.className=b.dataset.f===gf?"on":"g"})}
GP.forEach(function(p){var b=el("button");b.style.background="linear-gradient(90deg,"+p.join(",")+")";b.title=p.join(" → ");b.onclick=function(){gc=p.slice();gr()};$("#gr-ps").appendChild(b)});
$("#gr-plus").onclick=function(){if(gc.length<12){gc.push(toHex([Math.random()*255,Math.random()*255,Math.random()*255]));gr()}};
$("#gr-minus").onclick=function(){if(gc.length>1){gc.pop();gr()}};
$("#gr-rn").onclick=function(){gc=gc.map(function(){return toHex([Math.random()*255,Math.random()*255,Math.random()*255])});gr()};
$$("#gr-fm [data-f]").forEach(function(b){b.onclick=function(){gf=b.dataset.f;gr()}});
["gr-t","gr-l","gr-o","gr-n","gr-m","gr-k"].forEach(function(i){var e=$("#"+i);if(e){e.oninput=gr;e.onchange=gr}});
gr();

motd();
})();
