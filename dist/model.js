(function(root){
"use strict";
const profiles={
 balanced:{label:"Even split", feederDelay:6, feederRiders:18, seatedRiders:22, tightRiders:6, flexibleRiders:8, tightSlack:2, flexibleSlack:5},
 feeder:{label:"Busy feeder", feederDelay:6, feederRiders:35, seatedRiders:12, tightRiders:3, flexibleRiders:4, tightSlack:2, flexibleSlack:5},
 downstream:{label:"Tight onward connections", feederDelay:6, feederRiders:8, seatedRiders:36, tightRiders:16, flexibleRiders:12, tightSlack:2, flexibleSlack:5}
};
const choices=[0,3,6], backup=24, tightBackup=20, flexibleBackup=15;
function integer(x,cap,key){if (!Number.isInteger(x)||x<0||x>cap)throw new RangeError(key+" outside 0–"+cap);return x;}
function evaluate(input){
 const {feederDelay:d,feederRiders:f,seatedRiders:s,tightRiders:t,flexibleRiders:x,tightSlack:ts,flexibleSlack:xs}=input;
 integer(d,12,"Delay");[f,s,t,x].forEach((v,i)=>integer(v,80,["Feeder","Seated","Tight","Flexible"][i]));integer(ts,12,"Tight slack");integer(xs,12,"Flexible slack");
 if(t+x>s)throw new RangeError("Onward riders cannot outnumber seated riders.");
 const options=choices.map(hold=>{
  const feederMiss=d>hold, tightMiss=hold>ts, flexMiss=hold>xs;
  const groups=[
   {label:"Feeder riders",count:f,each:feederMiss?backup:hold,missed:feederMiss&&f>0},
   {label:"Onboard · no further transfer",count:s-t-x,each:hold,missed:false},
   {label:"Onboard · tight transfer",count:t,each:tightMiss?tightBackup:hold,missed:tightMiss&&t>0},
   {label:"Onboard · later transfer",count:x,each:flexMiss?flexibleBackup:hold,missed:flexMiss&&x>0}
  ];
  const minutes=groups.reduce((sum,g)=>sum+g.count*g.each,0);
  const missed=groups.reduce((sum,g)=>sum+(g.missed?g.count:0),0);
  return {hold,minutes,missed,groups};
 });
 const best=[...options].sort((a,b)=>a.minutes-b.minutes||a.missed-b.missed||a.hold-b.hold)[0];
 return {options,best,total:f+s};
}
const api={profiles,evaluate,backup,tightBackup,flexibleBackup};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
else root.Dispatch=api;
})(globalThis);
