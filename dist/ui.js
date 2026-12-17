"use strict";
const {evaluate,profiles}=globalThis.Dispatch;
const el=id=>document.getElementById(id);
function decision(m){return m===0?"Leave now":"Hold "+m+" min";}
function render(){
 const preset=profiles[el("preset").value];
 const data={...preset,feederDelay:Number(el("delay").value),feederRiders:Number(el("riders").value)};
 const {options,best}=evaluate(data);
 el("delayValue").textContent=data.feederDelay+" minutes";
 el("ridersValue").textContent=data.feederRiders+" riders";
 el("context").textContent=data.seatedRiders+" already on board; "+(data.tightRiders+data.flexibleRiders)+" need a further connection.";
 el("feederTime").textContent="Arrives at 22:"+String(data.feederDelay).padStart(2,"0")+" · "+data.feederRiders+" riders";
 el("onwardTime").textContent="One connection allows "+data.tightSlack+" min of delay, the other "+data.flexibleSlack+" min.";
 el("recommendation").textContent="Recommended: "+decision(best.hold)+" · "+best.minutes+" passenger-minutes";
 el("options").innerHTML=options.map(o=>'<article class="'+(o===best?'best':'')+'"><h3>'+decision(o.hold)+'</h3><p class="badge">'+(o===best?'Lowest cost':'')+'</p><p class="metric">'+o.minutes+'</p><p class="detail">extra passenger-minutes<br>'+o.missed+' riders miss a transfer</p><ul class="groups">'+o.groups.map(g=>'<li><b>'+g.label+'</b><span class="'+(g.missed?'miss':'')+'">'+g.count+' '+(g.count===1?'rider':'riders')+(g.count?' · +'+g.each+' min each'+(g.missed?' · missed':''):'')+'</span></li>').join('')+'</ul></article>').join('');
}
function loadPreset(){
 const preset=profiles[el("preset").value];
 el("delay").value=preset.feederDelay;el("riders").value=preset.feederRiders;render();
}
el("preset").addEventListener("change",loadPreset);
for(const id of ["delay","riders"])el(id).addEventListener("input",render);
loadPreset();
