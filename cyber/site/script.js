(function(){
var names=["home","threats","georgia","defense"];
function show(){
var h=(location.hash||"").replace("#","");
if(names.indexOf(h)<0)h="home";
names.forEach(function(n){
document.getElementById("v-"+n).classList.toggle("on",n===h);
});
var links=document.querySelectorAll("nav a");
for(var i=0;i<links.length;i++){
if(links[i].getAttribute("href")==="#"+h)links[i].setAttribute("aria-current","page");
else links[i].removeAttribute("aria-current");
}
window.scrollTo(0,0);
}
window.addEventListener("hashchange",show);
show();
})();