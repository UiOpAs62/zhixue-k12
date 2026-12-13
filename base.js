var SUB=[["chinese","语文","📖"],["math","数学","🧮"],["english","英语","🔤"],["physics","物理","🧪"],["chemistry","化学","⚗️"],["biology","生物","🧬"],["history","历史","🏛️"],["geography","地理","🌏"],["politics","政治","⚖️"]];
var SS={primary:["chinese","math","english"],junior:["chinese","math","english","physics","chemistry","biology","history","geography","politics"],senior:["chinese","math","english","physics","chemistry","biology","history","geography","politics"]};
var SMN={primary:"小学",junior:"初中",senior:"高中"};
var GEN={},POOL={},GSEEN={};
function reg(st,sub,fn){GEN[st]=GEN[st]||{};GEN[st][sub]=GEN[st][sub]||[];GEN[st][sub].push(fn)}
function num(v){return Number.isInteger(v)?String(v):String(Math.round(v*1000)/1000)}
function rnd(n){return Math.floor(Math.random()*n)}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
var PADF=[2,3,5,7,10,12];
function pad4(r,w){var o=[String(r)],i,c;
 for(i=0;i<w.length&&o.length<4;i++){c=String(w[i]);if(c!=='undefined'&&c!==''&&o.indexOf(c)<0)o.push(c)}
 var m=String(r).match(/^(-?\d+(?:\.\d+)?)(.*)$/),base,suf,k,v;
 if(o.length<4&&m){base=parseFloat(m[1]);suf=m[2];
  for(k=0;k<PADF.length&&o.length<4;k++){v=base+PADF[k];c=num(v)+suf;if(o.indexOf(c)<0)o.push(c)}
  for(k=0;k<PADF.length&&o.length<4;k++){v=base-PADF[k];c=num(v)+suf;if(o.indexOf(c)<0)o.push(c)}}
 var TX=["以上都不对","无法确定","说法均不成立"],ti=0;
 while(o.length<4){o.push(TX[ti%3]);ti++}
 return o}
function mk(q,r,w,e){var o=pad4(r,w),keep=o[0],ord=shuf(o);return{q:q,o:ord,a:ord.indexOf(keep),e:e}}
function fns(st,sub){return (GEN[st]||{})[sub]||[]}
var CAP={primary:{chinese:600,math:900,english:420},
 junior:{chinese:600,math:1400,physics:600,chemistry:700,english:450,biology:300,history:40,geography:40,politics:40},
 senior:{chinese:900,math:16000,english:700,physics:9000,chemistry:3000,biology:2000,history:30,geography:30,politics:30}};
function pool(st,sub){
 var k=st+'.'+sub;if(POOL[k])return POOL[k];
 var L=[],seen={},lists=fns(st,sub).map(function(f){try{return f()||[]}catch(e){return[]}}),cap=(CAP[st]||{})[sub]||0;
 var round=0,more=true;
 while(more&&L.length<cap){
  more=false;
  for(var i=0;i<lists.length;i++){
   if(round<lists[i].length){
    more=true;var it=lists[i][round],key=it.q.replace(/\s+/g,'');
    if(!seen[key]&&!GSEEN[key]){seen[key]=1;GSEEN[key]=1;L.push(it);}
   }
  }
  round++;
 }
 POOL[k]=L;return L}
function count(st,sub){return pool(st,sub).length}
