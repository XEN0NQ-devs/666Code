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
setslot:D("pl","stmt","slot %s% GUI: %i% nazwa %n% opis %l%",{s:"11",i:"diamond",n:"&bDiament",l:""},function(v){var t="set slot "+v.s+" of player's current inventory to "+v.i+(v.n?" named "+Q(v.n):"");if(v.l)t+=" with lore "+v.l.split("|").map(Q).join(" and ");return t}),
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
delv:D("vr","stmt","usuń zmienną %n%",{n:"coins::%player%"},function(v){return"delete {"+v.n+"}"}),
dmg:D("ev","hat","gdy gracz otrzyma obrażenia",{},function(){return"on damage of player:"}),
drop:D("ev","hat","gdy gracz wyrzuci przedmiot",{},function(){return"on drop:"}),
eat:D("ev","hat","gdy gracz zje lub wypije",{},function(){return"on consume:"}),
sneak:D("ev","hat","gdy gracz przełączy skradanie",{},function(){return"on sneak toggle:"}),
load:D("ev","hat","przy wczytaniu skryptu",{},function(){return"on load:"}),
elseif:D("ct","c","w przeciwnym razie jeśli %c%",{c:"arg-1 is set"},function(v){return"else if "+v.c+":"}),
loopl:D("ct","c","dla każdego elementu listy %l%",{l:"{home::*}"},function(v){return"loop "+v.l+":"}),
setl:D("vr","stmt","ustaw zmienną lokalną %n% na %v%",{n:"x",v:"0"},function(v){return"set {_"+v.n+"} to "+v.v}),
equip:D("pl","stmt","załóż graczowi %i%",{i:"diamond chestplate"},function(v){return"equip player with "+v.i}),
ban:D("pl","stmt","zbanuj gracza: %r%",{r:"Cheaty"},function(v){return"ban player due to "+Q(v.r)})
};
var cats={ev:"Zdarzenia",ct:"Sterowanie",ms:"Wiadomości",pl:"Gracz",wd:"Serwer",vt:"Ekonomia (Vault)",vr:"Zmienne"},uid=1,root=[],active=null;
function mk(id){var d=defs[id];return{u:uid++,id:id,v:JSON.parse(JSON.stringify(d.d)),k:[]}}
function find(a,u){for(var i=0;i<a.length;i++){if(a[i].u==u)return{a:a,i:i,b:a[i]};var r=find(a[i].k,u);if(r)return r}}
function inside(b,arr){return b.k===arr||b.k.some(function(c){return inside(c,arr)})}
function sp(n){return new Array(n+1).join("    ")}
function gen(a,dep,out){a.forEach(function(b){var D=defs[b.id],t=[],h=[].concat(D.g(b.v));h.forEach(function(l){var n=l.match(/^\t*/)[0].length;t.push(sp(dep+n)+l.slice(n))});
  if(D.kind!=="stmt"){var bd=dep+(D.bi||1);if(b.k.length)gen(b.k,bd,t);else t.push(sp(bd)+"# (pusty blok)")}
  if(b.off)t=t.map(function(l){return l.replace(/^(\s*)/,"$1# ")});t.forEach(function(l){out.push(l)})})}
function code(){var o=[];root.forEach(function(b,i){if(i&&defs[b.id].kind==="hat")o.push("")});
  var out=[];root.forEach(function(b){if(defs[b.id].kind==="hat"&&out.length)out.push("");gen([b],0,out)});
  var ct=out.length?out.join("\n"):"# Dodaj blok zdarzenia, np. „gdy gracz dołączy”";$("#code").innerHTML=hl(ct);lint();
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
function blkEl(b,arr){var D=defs[b.id],e=el("div","blk "+D.cat+(D.kind==="hat"?" hat":"")+(b.off?" off":""));e.draggable=true;
  e.ondragstart=function(ev){ev.stopPropagation();ev.dataTransfer.setData("text","b:"+b.u)};
  var h=el("div","bh");
  D.t.split(/(%\w+%)/).forEach(function(p){var m=/^%(\w+)%$/.exec(p);
    if(m){var i=el("input");if(b.v[m[1]]===undefined)b.v[m[1]]=D.d[m[1]]||"";i.value=b.v[m[1]];i.size=Math.max(3,i.value.length);i.oninput=function(){b.v[m[1]]=i.value;i.size=Math.max(3,i.value.length);code()};i.onclick=function(ev){ev.stopPropagation()};h.appendChild(i)}
    else if(p.trim())h.appendChild(document.createTextNode(p))});
  var x=el("span","x");[["⧉",2,"Duplikuj"],["⏻",3,"Włącz lub wyłącz blok"],["↑",-1,"W górę"],["↓",1,"W dół"],["×",0,"Usuń"]].forEach(function(a){var bt=el("button");bt.textContent=a[0];bt.title=a[2];bt.onclick=function(ev){ev.stopPropagation();var i=arr.indexOf(b);
    if(a[1]===0){arr.splice(i,1);if(inside(b,active)||b.k===active)active=null}else if(a[1]===2){arr.splice(i+1,0,clone(b))}else if(a[1]===3){b.off=!b.off}else{var j=i+a[1];if(j>=0&&j<arr.length){arr[i]=arr[j];arr[j]=b}}draw()};x.appendChild(bt)});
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
function dl(cv,sc,name){var o=document.createElement("canvas");o.width=cv.width*sc;o.height=cv.height*sc;var c=o.getContext("2d");c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,o.width,o.height);o.toBlob(function(b){saveFile(name,b,"image/png")})}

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

/* ===== wspólne: escape, zapis pliku ===== */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function saveFile(name,data,type){
  var ext=name.split(".").pop().toLowerCase(),cl=window.claude&&window.claude.use?window.claude.use("downloads"):Promise.resolve(null);
  Promise.resolve(cl).catch(function(){return null}).then(function(d){
    if(d){var fn=/^(png|txt|json|md|zip|html|csv)$/.test(ext)?name:name+".txt";
      return d.save({filename:fn,data:data}).then(function(){toast("Zapisano: "+fn)},function(e){if(!e||e.code!=="declined")toast("Nie udało się zapisać pliku")})}
    var b=data instanceof Blob?data:new Blob([data],{type:type||"text/plain"}),a=document.createElement("a");
    a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();toast("Pobieranie: "+name)})}

/* ===== Skript: kolorowanie składni, lint, duplikuj ===== */
function hl(src){var re=/(#[^\n]*)|("(?:[^"\n]|"")*")|(\{[^}\n]*\})|(\b(?:on|command|trigger|permission|cooldown|if|else|loop|every|stop|wait|cancel|set|add|remove|delete|send|give|teleport|broadcast|open|execute|make|apply|play|kick|kill|heal|feed|clear|close|strike|spawn|equip|ban|is|not|to|of|named|with|from|and|or|player|attacker|now|message|event)\b)|(\b\d+(?:\.\d+)?\b)/g,o="",last=0,m;
  while((m=re.exec(src))){o+=esc(src.slice(last,m.index));var t=m[1]?"c":m[2]?"s":m[3]?"v":m[4]?"k":"n";o+='<span class="h'+t+'">'+esc(m[0])+"</span>";last=re.lastIndex}
  return o+esc(src.slice(last))}
function clone(b){var c=mk(b.id);c.v=JSON.parse(JSON.stringify(b.v));c.off=b.off;c.k=b.k.map(clone);return c}
function mxU(a){var m=0;a.forEach(function(b){m=Math.max(m,b.u||0,mxU(b.k||[]))});return m}
function okTree(a){return Array.isArray(a)&&a.every(function(b){return defs[b.id]&&b.v&&okTree(b.k)})}
function lbl(b){return defs[b.id].t.replace(/%\w+%/g,"…")}
function lint(){var w=[],names={},need={};
  function walk(a,top){a.forEach(function(b,i){if(b.off)return;var D=defs[b.id];
    if(top&&D.kind!=="hat")w.push("Blok „"+lbl(b)+"” jest poza zdarzeniem. Dodaj go do bloku zdarzenia.");
    if(D.kind==="c"&&!b.k.length&&b.id!=="els")w.push("Pusty blok „"+lbl(b)+"”.");
    if(b.id==="els"||b.id==="elseif"){var p=a[i-1];if(!p||p.id==="els"||defs[p.id].kind!=="c"||p.id==="lp"||p.id==="ln"||p.id==="loopl")w.push("Blok „w przeciwnym razie” musi stać zaraz po bloku „jeśli”.")}
    if(b.id==="cmd"){var n=(b.v.c||"").trim();if(!n||/\s/.test(n))w.push("Komenda ma pustą nazwę albo spację w nazwie.");else if(names[n])w.push("Komenda /"+n+" jest zdefiniowana dwa razy.");names[n]=1}
    if(["ifbal","addbal","rembal","addbalx"].indexOf(b.id)>=0)need.vault=1;
    if(["openchest","setslot","ifgui","ifclick"].indexOf(b.id)>=0)need.gui=1;
    walk(b.k,false)})}
  walk(root,true);
  if(need.vault)w.push("ℹ Użyto salda gracza: wymagany Vault i plugin ekonomii (np. EssentialsX).");
  if(need.gui)w.push("ℹ GUI działa w Skript 2.6 lub nowszym.");
  var e=$("#lint");if(!e)return;e.innerHTML=w.length?w.map(function(x){return"<div>"+esc(x)+"</div>"}).join(""):"<div class='ok'>✓ Nie znaleziono problemów.</div>"}
$("#sk-dl").onclick=function(){saveFile("rose-skript.sk",$("#code").textContent,"text/plain")};
$("#sk-ex").onclick=function(){$("#sk-json").value=JSON.stringify({root:root,uid:uid})};
$("#sk-im").onclick=function(){try{var o=JSON.parse($("#sk-json").value);if(!okTree(o.root))throw 0;root=o.root;uid=Math.max(uid,mxU(root)+1);active=null;draw();toast("Wczytano projekt")}catch(e){toast("Nieprawidłowy JSON projektu")}};

/* ===== GENERATOR GUI ===== */
var GI="STONE:Kamień:#8a8a8a,GRASS_BLOCK:Blok trawy:#5aa13c,DIRT:Ziemia:#7a5430,COBBLESTONE:Bruk:#777777,OAK_PLANKS:Deski dębowe:#b8945a,OAK_LOG:Pień dębu:#6b4f2c,SAND:Piasek:#e0d49b,GLASS:Szkło:#bfe3f0,BRICKS:Cegły:#a04a3a,OBSIDIAN:Obsydian:#1b1030,IRON_INGOT:Sztabka żelaza:#d8d8d8,GOLD_INGOT:Sztabka złota:#f5d142,DIAMOND:Diament:#4fe3e8,EMERALD:Szmaragd:#2fd06b,NETHERITE_INGOT:Sztabka netherytu:#4a3f45,COAL:Węgiel:#2a2a2a,REDSTONE:Czerwony kamień:#d12a1e,LAPIS_LAZULI:Lazuryt:#2a4fb8,IRON_BLOCK:Blok żelaza:#cfcfcf,GOLD_BLOCK:Blok złota:#f2c93a,DIAMOND_BLOCK:Blok diamentu:#44d7dd,EMERALD_BLOCK:Blok szmaragdu:#22b457,DIAMOND_SWORD:Diamentowy miecz:#58e6ea,IRON_SWORD:Żelazny miecz:#dcdcdc,WOODEN_SWORD:Drewniany miecz:#a07840,DIAMOND_PICKAXE:Diamentowy kilof:#58e6ea,DIAMOND_AXE:Diamentowa siekiera:#58e6ea,BOW:Łuk:#8b5a2b,ARROW:Strzała:#c8c8c8,SHIELD:Tarcza:#7a5a3a,DIAMOND_HELMET:Diamentowy hełm:#58e6ea,DIAMOND_CHESTPLATE:Diamentowy napierśnik:#58e6ea,DIAMOND_BOOTS:Diamentowe buty:#58e6ea,ELYTRA:Elytra:#9aa0b8,TOTEM_OF_UNDYING:Totem nieśmiertelności:#e8c040,APPLE:Jabłko:#d12a2a,GOLDEN_APPLE:Złote jabłko:#f5c542,BREAD:Chleb:#c8963c,COOKED_BEEF:Stek:#8a4a2a,CAKE:Ciasto:#f0e0d0,EXPERIENCE_BOTTLE:Butelka doświadczenia:#7dd36a,POTION:Mikstura:#8a4bd8,ENDER_PEARL:Perła Endu:#2a7a6a,ENDER_EYE:Oko Endu:#1f9a7a,ENDER_CHEST:Skrzynia Endu:#1b3b3b,CHEST:Skrzynia:#a8742c,BARREL:Beczka:#8a5a30,CRAFTING_TABLE:Stół rzemieślniczy:#9a6a3a,FURNACE:Piec:#6f6f6f,ANVIL:Kowadło:#444444,ENCHANTING_TABLE:Stół zaklęć:#5a1f3a,BOOK:Książka:#8a5a3a,ENCHANTED_BOOK:Zaklęta książka:#7a4fd0,PAPER:Papier:#f0f0e0,NAME_TAG:Metka:#c8a860,COMPASS:Kompas:#9a9a9a,CLOCK:Zegar:#d4a935,MAP:Mapa:#d8c890,BEACON:Latarnia:#6ee0ff,NETHER_STAR:Gwiazda Netheru:#f5f5ff,TNT:TNT:#d03030,PLAYER_HEAD:Głowa gracza:#c89a6a,BARRIER:Bariera:#d12a2a,SPAWNER:Spawner:#2a3a4a,DRAGON_EGG:Jajo smoka:#2a1a3a,HEART_OF_THE_SEA:Serce morza:#2a6ab0,SLIME_BALL:Kulka szlamu:#6ee06a,BLAZE_ROD:Płomienna różdżka:#f0a030,GUNPOWDER:Proch:#777777,BONE:Kość:#e8e4d0,STICK:Patyk:#8a6a3a,LIME_WOOL:Zielona wełna:#5fc03c,RED_WOOL:Czerwona wełna:#c03030,BLUE_WOOL:Niebieska wełna:#3a4fc0,YELLOW_WOOL:Żółta wełna:#e0c830,WHITE_WOOL:Biała wełna:#f0f0f0,BLACK_STAINED_GLASS_PANE:Czarna szyba:#222222,GRAY_STAINED_GLASS_PANE:Szara szyba:#666666,WHITE_STAINED_GLASS_PANE:Biała szyba:#e8e8e8,RED_STAINED_GLASS_PANE:Czerwona szyba:#c03030,LIME_STAINED_GLASS_PANE:Zielona szyba:#5fc03c,BLUE_STAINED_GLASS_PANE:Niebieska szyba:#3a4fc0,PURPLE_STAINED_GLASS_PANE:Fioletowa szyba:#7a3ab0,ORANGE_STAINED_GLASS_PANE:Pomarańczowa szyba:#e07a20".split(",").map(function(x){return x.split(":")}),GM={};
GI.forEach(function(i){GM[i[0]]=i});
function mat(m){if(GM[m])return GM[m];var h=0;for(var i=0;i<m.length;i++)h=(h*31+m.charCodeAt(i))>>>0;return[m,m.replace(/_/g," ").toLowerCase(),"#"+("000000"+((h&0xffffff)|0x303030).toString(16)).slice(-6)]}
function I(m,n,lore,a,g,c,v,x){return{m:m,n:n,l:(lore||[]).join("\n"),a:a||1,g:g?true:false,c:c||"",v:v||"",x:x?true:false}}
var GFILL="BLACK_STAINED_GLASS_PANE";
function gFill(d,m){for(var i=0;i<d.rows*9;i++)if(!d.slots[i])d.slots[i]=I(m||GFILL," ")}
var GT=[
["Menu główne serwera",function(){var d={title:"&6&lMENU",cmd:"menu",rows:3,slots:{}};d.slots[11]=I("GRASS_BLOCK","&a&lSurvival",["&7Kliknij, aby wejść do gry"],1,0,"player","warp survival",1);d.slots[13]=I("EMERALD","&e&lSklep",["&7Kup przedmioty i rangi"],1,0,"player","sklep",1);d.slots[15]=I("PAPER","&9&lDiscord",["&7Kliknij, aby dostać link"],1,0,"msg","&9Discord: &fdiscord.gg/twoj-link",1);d.slots[22]=I("BARRIER","&c&lZamknij",[],1,0,"","",1);gFill(d);return d}],
["Sklep – kategorie",function(){var d={title:"&8Sklep",cmd:"sklep",rows:3,slots:{}};d.slots[10]=I("DIAMOND_SWORD","&b&lBronie",["&7Miecze, łuki i topory"],1,0,"player","sklep bronie");d.slots[12]=I("DIAMOND_CHESTPLATE","&b&lZbroje",["&7Zestawy pancerza"],1,0,"player","sklep zbroje");d.slots[14]=I("COOKED_BEEF","&6&lJedzenie",["&7Jedzenie na drogę"],1,0,"player","sklep jedzenie");d.slots[16]=I("BRICKS","&c&lBloki",["&7Materiały do budowy"],1,0,"player","sklep bloki");d.slots[22]=I("BARRIER","&c&lZamknij",[],1,0,"","",1);gFill(d,"GRAY_STAINED_GLASS_PANE");return d}],
["Potwierdzenie Tak / Nie",function(){var d={title:"&8Potwierdzenie",cmd:"potwierdz",rows:3,slots:{}};d.slots[11]=I("LIME_WOOL","&a&lTAK",["&7Potwierdź akcję"],1,0,"console","say {player} potwierdził",1);d.slots[13]=I("PAPER","&e&lCzy na pewno?",["&7Tej akcji nie można cofnąć"]);d.slots[15]=I("RED_WOOL","&c&lNIE",["&7Anuluj"],1,0,"","",1);gFill(d);return d}],
["Wybór trybu gry",function(){var d={title:"&8Tryb gry",cmd:"tryb",rows:3,slots:{}};d.slots[11]=I("IRON_SWORD","&a&lSurvival",[],1,0,"console","gamemode survival {player}",1);d.slots[13]=I("DIAMOND_BLOCK","&b&lKreatywny",[],1,0,"console","gamemode creative {player}",1);d.slots[15]=I("ENDER_EYE","&7&lObserwator",[],1,0,"console","gamemode spectator {player}",1);gFill(d);return d}],
["Zestawy (kity)",function(){var d={title:"&8Zestawy",cmd:"kity",rows:3,slots:{}};d.slots[11]=I("WOODEN_SWORD","&a&lKit Start",["&7Dostępny dla każdego"],1,0,"console","kit start {player}",1);d.slots[13]=I("IRON_SWORD","&e&lKit VIP",["&7Dla rangi VIP"],1,1,"console","kit vip {player}",1);d.slots[15]=I("DIAMOND_SWORD","&b&lKit MVP",["&7Dla rangi MVP"],1,1,"console","kit mvp {player}",1);gFill(d);return d}],
["Duże menu z ramką (6 rzędów)",function(){var d={title:"&6&lSERWER",cmd:"serwer",rows:6,slots:{}};for(var i=0;i<54;i++){var r=Math.floor(i/9),c=i%9;if(r===0||r===5||c===0||c===8)d.slots[i]=I("ORANGE_STAINED_GLASS_PANE"," ")}d.slots[22]=I("NETHER_STAR","&e&lSpawn",["&7Teleportuj na spawn"],1,1,"player","spawn",1);d.slots[29]=I("CHEST","&6&lSklep",[],1,0,"player","sklep",1);d.slots[31]=I("COMPASS","&b&lWarpy",[],1,0,"player","warp",1);d.slots[33]=I("BOOK","&a&lRegulamin",[],1,0,"player","regulamin",1);d.slots[49]=I("BARRIER","&c&lZamknij",[],1,0,"","",1);return d}]];
var gd,gsel=0,gtab="skript";
function gLoad(){try{var s=JSON.parse(localStorage.getItem("rose-gui")||"null");if(s&&s.rows&&s.slots)return s}catch(e){}return GT[0][1]()}
gd=gLoad();
function gSave(){try{localStorage.setItem("rose-gui",JSON.stringify(gd))}catch(e){}}
function gHtml(s,def){return html(parse(s||"")).replace(/#aaaaaa/g,def)}
function pl(v,t){return String(v||"").replace(/\{player\}/g,t)}
function lines(s){return s&&s.l?s.l.split("\n").filter(function(x){return x!==""}):[]}
function idxs(){return Object.keys(gd.slots).map(Number).filter(function(i){return i<gd.rows*9}).sort(function(a,b){return a-b})}
function gDraw(){var g=$("#gui-grid");g.innerHTML="";
  for(var i=0;i<gd.rows*9;i++)(function(i){var s=gd.slots[i],c=el("div","gs"+(i===gsel?" sel":""));c.draggable=!!s;
    if(s){var m=mat(s.m),ic=el("div","gi"+(s.g?" gl":""));ic.style.background=m[2];ic.textContent=m[1].slice(0,2).toUpperCase();c.appendChild(ic);if(s.a>1){var a=el("span","ga");a.textContent=s.a;c.appendChild(a)}}
    c.onclick=function(){gsel=i;gDraw();gForm()};
    c.ondragstart=function(e){e.dataTransfer.setData("text","g:"+i)};c.ondragover=function(e){e.preventDefault()};
    c.ondrop=function(e){e.preventDefault();var t=e.dataTransfer.getData("text");if(t.indexOf("g:")!==0)return;var f=+t.slice(2);if(f===i)return;var a=gd.slots[f],b=gd.slots[i];
      if(b)gd.slots[f]=b;else delete gd.slots[f];if(a)gd.slots[i]=a;else delete gd.slots[i];gsel=i;gUpd()};
    g.appendChild(c)})(i);
  $("#gui-title").innerHTML=gHtml(gd.title,"#404040");
  var s=gd.slots[gsel],tp=$("#gui-tip");
  if(!s)tp.innerHTML="<span style='color:#aaa'>Pusty slot "+gsel+". Wybierz przedmiot po prawej.</span>";
  else tp.innerHTML="<div>"+gHtml(s.n||mat(s.m)[1],"#ffffff")+"</div>"+lines(s).map(function(l){return"<div class='lo'>"+gHtml(l,"#aa00aa")+"</div>"}).join("")+"<div style='color:#555;margin-top:4px'>"+esc(s.m)+(s.a>1?" ×"+s.a:"")+"</div>"}
function gForm(){var s=gd.slots[gsel]||{};$("#gui-sl").textContent="Slot "+gsel+" (rząd "+(Math.floor(gsel/9)+1)+", kolumna "+(gsel%9+1)+")";
  $("#gui-m").value=s.m||"";$("#gui-n").value=s.n||"";$("#gui-l").value=s.l||"";$("#gui-a").value=s.a||1;$("#gui-g").checked=!!s.g;$("#gui-x").checked=!!s.x;$("#gui-c").value=s.c||"";$("#gui-v").value=s.v||""}
function gRead(){var m=$("#gui-m").value.trim().toUpperCase().replace(/[^A-Z0-9_]/g,"_");
  if(!m)delete gd.slots[gsel];else gd.slots[gsel]={m:m,n:$("#gui-n").value,l:$("#gui-l").value,a:Math.max(1,Math.min(64,+$("#gui-a").value||1)),g:$("#gui-g").checked,c:$("#gui-c").value,v:$("#gui-v").value,x:$("#gui-x").checked};
  gSave();gDraw();gOut()}
function gUpd(){gSave();gDraw();gForm();gOut()}
function skItem(s){return(s.a>1?s.a+" of ":"")+s.m.toLowerCase().replace(/_/g," ")+(s.g?" of unbreaking 1":"")}
function skSlot(i,s){var t="set slot "+i+" of player's current inventory to "+skItem(s);if(s.n)t+=" named "+Q(s.n);var l=lines(s);if(l.length)t+=" with lore "+l.map(Q).join(" and ");return t}
function skAct(s){var o=[],v=pl(s.v,"%player%").replace(/^\//,"");if(s.x)o.push("close player's inventory");
  if(s.c==="player"&&v)o.push("make player execute command "+Q(v));else if(s.c==="console"&&v)o.push("execute console command "+Q(v));else if(s.c==="msg"&&v)o.push("send "+Q(pl(s.v,"%player%"))+" to player");return o}
function gSk(){var o=["command /"+(gd.cmd||"menu")+":","    trigger:","        open chest with "+gd.rows+" rows named "+Q(gd.title)+" to player","        wait 1 tick"],ix=idxs();
  ix.forEach(function(i){o.push("        "+skSlot(i,gd.slots[i]))});
  o.push("","on inventory click:","    if name of event-inventory is "+Q(gd.title)+":","        cancel event");
  ix.forEach(function(i){var a=skAct(gd.slots[i]);if(a.length){o.push("        if index of event-slot is "+i+":");a.forEach(function(l){o.push("            "+l)})}});
  return o.join("\n")}
function yq(s){return"'"+String(s).replace(/'/g,"''")+"'"}
function gDm(){var o=["menu_title: "+yq(gd.title),"open_command: "+(gd.cmd||"menu"),"size: "+gd.rows*9,"items:"],gr={},ord=[];
  idxs().forEach(function(i){var s=gd.slots[i],k=JSON.stringify(s);if(!gr[k]){gr[k]={s:s,sl:[]};ord.push(k)}gr[k].sl.push(i)});
  ord.forEach(function(k,n){var s=gr[k].s,sl=gr[k].sl;o.push("  "+yq("item_"+s.m.toLowerCase()+"_"+(n+1))+":","    material: "+s.m);
    if(sl.length===1)o.push("    slot: "+sl[0]);else{o.push("    slots:");sl.forEach(function(i){o.push("      - "+i)})}
    if(s.a>1)o.push("    amount: "+s.a);if(s.n)o.push("    display_name: "+yq(s.n));
    var l=lines(s);if(l.length){o.push("    lore:");l.forEach(function(x){o.push("      - "+yq(x))})}
    if(s.g)o.push("    enchantments:","      - 'UNBREAKING;1'","    hide_enchantments: true");
    var c=[];if(s.x)c.push("[close]");var v=pl(s.v,"%player_name%").replace(/^\//,"");if(v){if(s.c==="player")c.push("[player] "+v);else if(s.c==="console")c.push("[console] "+v);else if(s.c==="msg")c.push("[message] "+v)}
    if(c.length){o.push("    left_click_commands:");c.forEach(function(x){o.push("      - "+yq(x))})}});
  return o.join("\n")}
function gOut(){var t=gtab==="skript"?gSk():gtab==="dm"?gDm():JSON.stringify({v:1,gui:gd},null,1);$("#gui-out").innerHTML=gtab==="skript"?hl(t):esc(t)}
function gToBlocks(){var ix=idxs(),op=[B("openchest",{r:String(gd.rows),n:gd.title}),B("raw",{c:"wait 1 tick"})],cl=[B("canc")];
  ix.forEach(function(i){var s=gd.slots[i],l=lines(s);op.push(B("setslot",{s:String(i),i:skItem(s),n:s.n||"",l:l.join("|")}));
    var a=[];if(s.x)a.push(B("closeinv"));var v=pl(s.v,"%player%").replace(/^\//,"");
    if(s.c==="player"&&v)a.push(B("cmdp",{c:v}));else if(s.c==="console"&&v)a.push(B("con",{c:v}));else if(s.c==="msg"&&v)a.push(B("send",{m:pl(s.v,"%player%")}));
    if(a.length)cl.push(B("ifclick",{s:String(i)},a))});
  root.push(B("cmd",{c:gd.cmd||"menu"},op),B("invclick",{},[B("ifgui",{n:gd.title},cl)]));active=null;draw();goTab("sk");toast("Dodano GUI do edytora bloczków")}
$("#gui-t").oninput=function(){gd.title=this.value;gSave();gDraw();gOut()};
$("#gui-cmd").oninput=function(){gd.cmd=this.value.replace(/[^a-z0-9_]/gi,"").toLowerCase();gSave();gOut()};
$("#gui-r").onchange=function(){gd.rows=+this.value;Object.keys(gd.slots).forEach(function(k){if(+k>=gd.rows*9)delete gd.slots[k]});if(gsel>=gd.rows*9)gsel=0;gUpd()};
["gui-m","gui-n","gui-l","gui-a","gui-g","gui-x","gui-c","gui-v"].forEach(function(i){$("#"+i).oninput=gRead;$("#"+i).onchange=gRead});
GI.forEach(function(i){var o=el("option");o.value=i[0];o.label=i[1];$("#gui-ml").appendChild(o);if(/GLASS_PANE$/.test(i[0])){var p=el("option");p.value=i[0];p.textContent=i[1];$("#gui-f").appendChild(p)}});
GT.forEach(function(t,i){var o=el("option");o.value=i;o.textContent=t[0];$("#gui-tp").appendChild(o)});
$("#gui-tl").onclick=function(){gd=GT[$("#gui-tp").value][1]();gsel=0;gUpd();$("#gui-t").value=gd.title;$("#gui-cmd").value=gd.cmd;$("#gui-r").value=gd.rows};
$("#gui-fill").onclick=function(){gFill(gd,$("#gui-f").value);gUpd()};
$("#gui-bd").onclick=function(){var n=gd.rows*9;for(var i=0;i<n;i++){var r=Math.floor(i/9),c=i%9;if(r===0||r===gd.rows-1||c===0||c===8)gd.slots[i]=I($("#gui-f").value," ")}gUpd()};
$("#gui-clr").onclick=function(){gd.slots={};gUpd()};
$("#gui-del").onclick=function(){delete gd.slots[gsel];gUpd()};
$("#gui-cp").onclick=function(){var s=gd.slots[gsel];if(!s)return;for(var i=0;i<gd.rows*9;i++)if(!gd.slots[i]){gd.slots[i]=JSON.parse(JSON.stringify(s));gsel=i;gUpd();return}toast("Brak wolnych slotów")};
$$("#gui-tabs [data-g]").forEach(function(b){b.onclick=function(){gtab=b.dataset.g;$$("#gui-tabs [data-g]").forEach(function(x){x.className=x===b?"on":"g"});gOut()}});
$("#gui-dl").onclick=function(){saveFile(gtab==="skript"?"menu.sk":gtab==="dm"?"menu.yml":"menu.json",$("#gui-out").textContent,"text/plain")};
$("#gui-bl").onclick=gToBlocks;
$("#gui-im").onclick=function(){try{var o=JSON.parse($("#gui-json").value),g=o.gui||o;if(!g||!g.rows||!g.slots)throw 0;gd=g;gsel=0;gUpd();$("#gui-t").value=gd.title;$("#gui-cmd").value=gd.cmd||"";$("#gui-r").value=gd.rows;toast("Wczytano projekt GUI")}catch(e){toast("Nieprawidłowy JSON projektu")}};
$("#gui-t").value=gd.title;$("#gui-cmd").value=gd.cmd||"menu";$("#gui-r").value=gd.rows;gDraw();gForm();gOut();

/* ===== ASYSTENT AI ===== */
var CFG=window.ROSE_CONFIG||{},aiTurns=[],aiBusy=false,aiCtl=null,smP=null;
var AI_SYS="Jesteś asystentem Rose Code, ekspertem od tworzenia i prowadzenia serwerów Minecraft Java: Spigot, Paper, Purpur, Skript, pluginy (DeluxeMenus, LuckPerms, Vault, EssentialsX, WorldGuard, Nexo), konfiguracja serwera, optymalizacja oraz boty Discord w discord.js. Odpowiadaj po polsku, konkretnie i praktycznie. Kod podawaj w blokach ``` z nazwą języka (skript, yaml, java, js, bash). Pisząc Skript, używaj składni Skript 2.6+ i wymieniaj wymagane dodatki (np. Vault). Jeśli nie jesteś pewien nazwy pola, wersji albo składni, powiedz to wprost zamiast zgadywać. Nie pomagaj w tworzeniu złośliwego kodu, backdoorów, exploitów ani w atakach na cudze serwery, ale chętnie pomagaj zabezpieczyć serwer użytkownika.";
function md(t){var o="";t.split("```").forEach(function(p,i){if(i%2){var n=p.indexOf("\n"),lg=(n<0?p:p.slice(0,n)).trim().toLowerCase(),c=n<0?"":p.slice(n+1).replace(/\n$/,"");
    o+='<div class="cb2"><div class="cbh"><span>'+esc(lg||"kod")+'</span><button class="g" data-copy="1">Kopiuj</button></div><pre>'+(lg==="skript"||lg==="sk"?hl(c):esc(c))+"</pre></div>"}
  else o+=esc(p).replace(/`([^`\n]+)`/g,"<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g,"<b>$1</b>").replace(/^#{1,3} (.+)$/gm,"<b>$1</b>").replace(/^[-*] (.+)$/gm,"• $1").replace(/\n/g,"<br>")});return o}
function aiSample(){if(!smP)smP=(window.claude&&window.claude.use?Promise.resolve(window.claude.use("sample")):Promise.resolve(null)).catch(function(){return null});return smP}
function aiKey(){try{return localStorage.getItem("rose-ai-key")||""}catch(e){return""}}
function aiModel(){return $("#ai-model").value}
function aiStatus(){var s=$("#ai-st");
  if(CFG.aiEndpoint){s.textContent="Połączono przez serwer Rose Code.";return}
  aiSample().then(function(sm){s.textContent=sm?"Połączono przez Twoje konto Claude (podgląd na claude.ai).":(aiKey()?"Połączono własnym kluczem API.":"Brak połączenia. Ustaw klucz API poniżej albo adres proxy w konfiguracji strony.")})}
function aiAdd(cls,text){var b=el("div","am "+cls);if(cls==="u")b.textContent=text;else b.innerHTML=md(text);var l=$("#ai-log");l.appendChild(b);l.scrollTop=l.scrollHeight;return b}
function aiCall(turns,onText,signal,ver){
  var sys=AI_SYS+(ver?"\nSerwer użytkownika: "+ver+".":"");while(turns.length&&turns[0].role!=="user")turns.shift();
  if(CFG.aiEndpoint)return fetch(CFG.aiEndpoint,{method:"POST",signal:signal,headers:{"content-type":"application/json"},body:JSON.stringify({model:aiModel(),system:sys,messages:turns})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw{message:j.error&&j.error.message||j.error||("HTTP "+r.status)};var t=j.text||(j.content||[]).map(function(c){return c.text||""}).join("");onText(t);return t})});
  return aiSample().then(function(sm){
    if(sm){var inp=turns.map(function(t){return{role:t.role,content:t.content}});inp[0]={role:"user",content:sys+"\n\n---\nPytanie użytkownika:\n"+inp[0].content};
      return sm(inp,{cache:false,signal:signal,onText:function(o){onText(o.text)}}).then(function(r){return r.text})}
    var key=aiKey();if(!key)throw{code:"no_conn"};
    return fetch("https://api.anthropic.com/v1/messages",{method:"POST",signal:signal,headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:aiModel(),max_tokens:1500,system:sys,messages:turns})})
      .then(function(r){return r.json().then(function(j){if(!r.ok)throw{message:j.error&&j.error.message||("HTTP "+r.status)};var t=(j.content||[]).map(function(c){return c.text||""}).join("");onText(t);return t})})})}
function aiErr(e){var c=e&&e.code;if(c==="no_conn")return"Brak połączenia z AI. Wpisz klucz API w ustawieniach obok albo skonfiguruj adres proxy (instrukcja pod ustawieniami).";
  if(c==="not_granted")return"Nie zezwolono na użycie Claude. Odśwież stronę i zezwól albo użyj własnego klucza API.";if(c==="rate_limited")return"Za dużo zapytań. Poczekaj chwilę i spróbuj ponownie.";
  if(e&&e.name==="AbortError")return"(zatrzymano)";return"Nie udało się uzyskać odpowiedzi: "+esc((e&&e.message)||"nieznany błąd")}
function aiSend(text){text=(text||$("#ai-in").value).trim();if(!text||aiBusy)return;
  var ctx="";if($("#ai-ctx").checked)ctx="\n\n[Mój skrypt z edytora bloczków]\n```skript\n"+$("#code").textContent+"\n```\n\n[Moje GUI w formacie DeluxeMenus]\n```yaml\n"+gDm()+"\n```";
  aiTurns.push({role:"user",content:text+ctx});aiAdd("u",text+(ctx?"\n\n(dołączono mój skrypt i GUI)":""));$("#ai-in").value="";
  var box=aiAdd("a","Myślę…");aiBusy=true;$("#ai-send").disabled=true;$("#ai-stop").hidden=false;aiCtl=new AbortController();
  aiCall(aiTurns.slice(-12),function(t){box.innerHTML=md(t);var l=$("#ai-log");l.scrollTop=l.scrollHeight},aiCtl.signal,$("#ai-ver").value.trim())
    .then(function(a){aiTurns.push({role:"assistant",content:a});box.innerHTML=md(a)},function(e){aiTurns.pop();box.innerHTML=md(aiErr(e))})
    .then(function(){aiBusy=false;$("#ai-send").disabled=false;$("#ai-stop").hidden=true;var l=$("#ai-log");l.scrollTop=l.scrollHeight})}
$("#ai-send").onclick=function(){aiSend()};
$("#ai-in").onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();aiSend()}};
$("#ai-stop").onclick=function(){if(aiCtl)aiCtl.abort()};
$("#ai-clear").onclick=function(){aiTurns=[];$("#ai-log").innerHTML="";aiAdd("a","Cześć! Jestem asystentem Rose Code. Zapytaj o Skript, pluginy, rangi, optymalizację albo menu GUI.")};
$("#ai-log").onclick=function(e){var b=e.target.closest("button[data-copy]");if(b)cp(b.closest(".cb2").querySelector("pre").textContent)};
["Napisz skrypt /sethome i /home","Jak ustawić rangi w LuckPerms?","Jak zmniejszyć lagi na Paper?","Jak zrobić sklep z Vault i DeluxeMenus?","Sprawdź mój skrypt i GUI","Jakie pluginy na start serwera survival?"].forEach(function(q,i){var b=el("button","g");b.textContent=q;b.onclick=function(){if(i===4)$("#ai-ctx").checked=true;aiSend(q)};$("#ai-chips").appendChild(b)});
try{$("#ai-model").value=localStorage.getItem("rose-ai-model")||"claude-haiku-5-5"}catch(e){}
$("#ai-model").onchange=function(){try{localStorage.setItem("rose-ai-model",this.value)}catch(e){}};
$("#ai-ks").onclick=function(){var k=$("#ai-key").value.trim();if(!k)return;try{localStorage.setItem("rose-ai-key",k)}catch(e){}$("#ai-key").value="";toast("Klucz zapisany w tej przeglądarce");aiStatus()};
$("#ai-kd").onclick=function(){try{localStorage.removeItem("rose-ai-key")}catch(e){}toast("Klucz usunięty");aiStatus()};
$("#ai-wk").textContent='export default {\n  async fetch(req, env) {\n    const origin = req.headers.get("Origin") || "";\n    const cors = {\n      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,\n      "Access-Control-Allow-Headers": "content-type",\n      "Access-Control-Allow-Methods": "POST, OPTIONS",\n    };\n    if (req.method === "OPTIONS") return new Response(null, { headers: cors });\n    if (req.method !== "POST" || origin !== env.ALLOWED_ORIGIN)\n      return new Response("forbidden", { status: 403, headers: cors });\n    const { system, messages } = await req.json();\n    const r = await fetch("https://api.anthropic.com/v1/messages", {\n      method: "POST",\n      headers: {\n        "content-type": "application/json",\n        "x-api-key": env.ANTHROPIC_API_KEY,\n        "anthropic-version": "2023-06-01",\n      },\n      body: JSON.stringify({\n        model: env.MODEL || "claude-haiku-5-5",\n        max_tokens: 1200,\n        system: String(system || "").slice(0, 6000),\n        messages: (messages || []).slice(-12),\n      }),\n    });\n    const j = await r.json();\n    const text = (j.content || []).map((c) => c.text || "").join("") || (j.error && j.error.message) || "Błąd";\n    return new Response(JSON.stringify({ text }), {\n      headers: { ...cors, "content-type": "application/json" },\n    });\n  },\n};\n';
aiAdd("a","Cześć! Jestem asystentem Rose Code. Zapytaj o Skript, pluginy, rangi, optymalizację albo menu GUI.");aiStatus();

motd();
})();
