var K="zhixue_k12_v5";
var S=JSON.parse(localStorage.getItem(K)||'{"stage":"primary","subj":null,"size":10,"wrong":[],"done":0,"right":0}');
function sv(){localStorage.setItem(K,JSON.stringify(S))}
function $(s){return document.querySelector(s)}
function subN(id){for(var i=0;i<SUB.length;i++)if(SUB[i][0]===id)return SUB[i][1];return id}
function subI(id){for(var i=0;i<SUB.length;i++)if(SUB[i][0]===id)return SUB[i][2];return "📘"}
function cs(st,sb){var a=LIB[st]&&LIB[st][sb];return (a&&a.length)?a:[]}
function bk(st,sb){return QB.filter(function(q){return q.s===st&&q.sub===sb})}
function totC(){var n=0;Object.keys(LIB).forEach(function(s){Object.keys(LIB[s]).forEach(function(k){n+=LIB[s][k].length})});return n}
function drawSubs(){
  $("#subs").innerHTML=SS[S.stage].map(function(id){return '<div class="sc" data-sub="'+id+'"><div>'+subI(id)+'</div><div class="n">'+subN(id)+'</div><div class="c">'+cs(S.stage,id).length+' 门课程 · '+bk(S.stage,id).length+' 道题</div></div>'}).join('');
  Array.prototype.forEach.call(document.querySelectorAll('.sc'),function(el){el.onclick=function(){showRes(el.getAttribute('data-sub'))}});
}
function showRes(sb){
  S.subj=sb;sv();
  $("#rt").textContent=SMN[S.stage]+" · "+subN(sb)+" · 课程目录";
  $("#rl").innerHTML=cs(S.stage,sb).map(function(it){return '<div class="cs"><div>'+(it.k==="exam"?'📄':'▶️')+'</div><div class="cn"><b>'+it.t+'</b><span>'+(it.n||'')+'</span></div><a class="go'+(it.k==="exam"?' r':'')+'" href="'+it.u+'" target="_blank" rel="noopener">'+(it.k==="exam"?'看真题':'打开')+'</a></div>'}).join('')
   +'<div class="cs" style="background:#f7faff"><div>✍️</div><div class="cn"><b>同步练习 · '+SMN[S.stage]+subN(sb)+'</b><span>'+bk(S.stage,sb).length+' 道题，答完立即出 AI 老师逐步讲解</span></div><a class="go g" href="javascript:void 0" onclick="startQuiz()">做题</a></div>';
  $("#res").className="";$("#res").scrollIntoView({behavior:"smooth"});
}
var cur=[];
function startQuiz(){
  if(!S.subj){go(1);return}
  var all=bk(S.stage,S.subj);
  for(var i=all.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=all[i];all[i]=all[j];all[j]=t}
  cur=S.size?all.slice(0,S.size):all;
  $("#qt").textContent=SMN[S.stage]+" · "+subN(S.subj)+" · "+cur.length+" / "+bk(S.stage,S.subj).length+" 题";
  if(!cur.length){$("#ql").innerHTML='<p class="tip">该科题目正在补充，可先看课程。</p>';go(2);return}
  $("#ql").innerHTML=cur.map(function(q,i){return '<div class="q" data-i="'+i+'"><div class="s">'+(i+1)+'. '+q.q+'</div>'+q.o.map(function(o,j){return '<div class="op" data-j="'+j+'"><span class="k">'+"ABCD"[j]+'</span><span>'+o+'</span></div>'}).join('')+'<div class="ai"></div></div>'}).join('');
  Array.prototype.forEach.call(document.querySelectorAll('.q'),function(box,i){
    var q=cur[i],ops=box.querySelectorAll('.op');
    Array.prototype.forEach.call(ops,function(op){
      op.onclick=function(){
        if(box.getAttribute('data-done'))return;box.setAttribute('data-done','1');
        var jp=+op.getAttribute('data-j');
        Array.prototype.forEach.call(ops,function(o,k){if(k===q.a)o.className='op ok';else if(k===jp)o.className='op no'});
        var ok=jp===q.a;S.done++;if(ok)S.right++;else S.wrong.push({sub:q.sub,q:q.q,a:q.a,o:q.o,e:q.e});
        sv();stat();
        var ai=box.querySelector('.ai');ai.style.display='block';
        ai.innerHTML=(ok?'✅ <b>答对了</b>\n':'❌ <b>正确答案：'+"ABCD"[q.a]+'．'+q.o[q.a]+'</b>\n')+'👩‍🏫 <b>AI 老师讲解：</b>\n'+q.e;
      };
    });
  });
  go(2);
}
function drawExam(){$("#el").innerHTML=EXAM.map(function(e){return '<div class="cs"><div>📄</div><div class="cn"><b>'+e[0]+'</b><span>'+e[1]+'</span></div><a class="go r" href="'+e[2]+'" target="_blank" rel="noopener">打开</a></div>'}).join('')}
function drawWrong(){
  var w=S.wrong||[];
  $("#wl").innerHTML=w.length?w.slice().reverse().map(function(q){return '<div class="cs" style="display:block"><b>'+subN(q.sub)+'｜'+q.q+'</b><div class="tip">正确答案：'+"ABCD"[q.a]+'．'+q.o[q.a]+'</div><div class="ai" style="display:block">'+q.e+'</div></div>'}).join(''):'<p class="tip">还没有错题，去练习试试。</p>';
}
function stat(){$("#c1").textContent=totC();$("#c2").textContent=QB.length;$("#c3").textContent=EXAM.length;$("#c4").textContent=S.done?Math.round(S.right/S.done*100)+"%":"—"}
function go(n){
  for(var i=1;i<=4;i++){if(document.getElementById("p"+i))document.getElementById("p"+i).className=i===n?"":"hd"}
  Array.prototype.forEach.call(document.querySelectorAll('.nav div'),function(d){d.className=d.getAttribute('data-go')===String(n)?'on':''});
  window.scrollTo({top:0,behavior:"smooth"});
  if(n===3)drawExam();if(n===4)drawWrong();
}
Array.prototype.forEach.call(document.querySelectorAll('.nav div'),function(d){d.onclick=function(){
  var n=+d.getAttribute('data-go');
  if(n===2&&!S.subj){go(1);return}
  if(n===2)startQuiz();else go(n);
}});
Array.prototype.forEach.call(document.querySelectorAll('#sg button'),function(b){b.onclick=function(){
  Array.prototype.forEach.call(document.querySelectorAll('#sg button'),function(x){x.className=''});
  b.className='on';S.stage=b.getAttribute('data-s');S.subj=null;sv();$("#res").className='hd';drawSubs();
}});
Array.prototype.forEach.call(document.querySelectorAll('.bar b'),function(b){b.onclick=function(){
  Array.prototype.forEach.call(document.querySelectorAll('.bar b'),function(x){x.className=''});
  b.className='on';S.size=+b.getAttribute('data-n');sv();startQuiz();
}});
$("#bk").onclick=function(){go(1)};$("#rs").onclick=function(){startQuiz()};
drawSubs();stat();