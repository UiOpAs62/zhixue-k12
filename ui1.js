var S=JSON.parse(localStorage.getItem('zx3')||'null')||{stage:'senior',sub:null,done:0,right:0,wrong:[]};
function saveS(){localStorage.setItem('zx3',JSON.stringify({stage:S.stage,sub:S.sub,done:S.done,right:S.right,wrong:S.wrong}))}
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
function subName(id){for(var i=0;i<SUB.length;i++)if(SUB[i][0]===id)return SUB[i][1];return id}
function subIcon(id){for(var i=0;i<SUB.length;i++)if(SUB[i][0]===id)return SUB[i][2];return'📘'}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function go(p){['learn','quiz','paper','paperView','wrong'].forEach(function(x){var e=$('#p-'+x);if(e)e.className=(x===p?'':'hide')});
 $$('#nav div').forEach(function(d){d.className=d.getAttribute('data-go')===p?'on':''});
 window.scrollTo(0,0)}
function totalQ(){var t=0;for(var st in SS)for(var i=0;i<SS[st].length;i++)t+=pool(st,SS[st][i]).length;return t}
function courseCount(){var n=0;for(var st in LIB)for(var sub in LIB[st])n+=LIB[st][sub].length;return n}
function renderStats(){
 $('#nCourse').textContent=courseCount();$('#nQ').textContent=totalQ();$('#nPaper').textContent='1000';
 $('#acc').textContent=S.done?Math.round(S.right/S.done*100)+'%':'—'}
function renderGrid(){
 var st=S.stage,ids=SS[st];
 $('#grid').innerHTML=ids.map(function(id){
  var n=pool(st,id).length;
  return '<div class="card" data-sub="'+id+'"><div class="ico">'+subIcon(id)+'</div><div class="nm">'+subName(id)+'</div><div class="cnt">'+n+' 道题</div></div>'}).join('');
 $$('#grid .card').forEach(function(el){el.onclick=function(){showRes(el.getAttribute('data-sub'))}});
 $$('#stageSeg button').forEach(function(b){b.className=b.getAttribute('data-s')===st?'on':''})}
function showRes(sub){
 S.sub=sub;saveS();
 var st=S.stage,list=(LIB[st]||{})[sub]||[];
 $('#resTitle').textContent=SMN[st]+' · '+subName(sub);
 $('#resSub').textContent=pool(st,sub).length+' 道题 · '+list.length+' 门课程';
 var h='';
 h+='<div class="sec"><div class="st">🎬 视频课 / 讲义（点开即看）</div>';
 if(!list.length)h+='<div class="muted">该学科暂无独立课程包，可用下面的公共平台入口。</div>';
 list.forEach(function(c){
  h+='<a class="row" href="'+esc(c.u)+'" target="_blank" rel="noopener"><div><div class="t">'+esc(c.t)+'</div><div class="m">'+esc(c.n||'公开资源')+'</div></div><span class="go">打开 ›</span></a>'});
 h+='</div>';
 h+='<div class="sec"><div class="st">✍️ 练习（每题带 AI 老师解析）</div>';
 h+='<a class="row" href="javascript:void(0)" onclick="startQuiz()"><div><div class="t">开始做题 · 随机 20 题一轮</div><div class="m">答完立刻看解析、考点、易错点</div></div><span class="go">开始 ›</span></a>';
 h+='<a class="row" href="javascript:void(0)" onclick="startPaper()"><div><div class="t">用本学科题库组一套试卷</div><div class="m">10 题一套，交卷后逐题解析</div></div><span class="go">组卷 ›</span></a>';
 h+='</div>';
 h+='<div class="sec"><div class="st">📄 真题 / 试题</div>';
 h+='<a class="row" href="https://gaokao.eol.cn/shiti/" target="_blank" rel="noopener"><div><div class="t">2016—2025 高考真题（教育在线）</div><div class="m">按年份、科目、卷别分类</div></div><span class="go">打开 ›</span></a>';
 h+='<a class="row" href="https://basic.smartedu.cn/" target="_blank" rel="noopener"><div><div class="t">国家中小学智慧教育平台</div><div class="m">同步课、电子教材、试题</div></div><span class="go">打开 ›</span></a>';
 h+='</div>';
 $('#resBody').innerHTML=h;$('#resBox').className='';$('#resBox').scrollIntoView({behavior:'smooth'})}
function qhtml(q,i){
 var o='';
 q.o.forEach(function(t,j){o+='<div class="opt" data-j="'+j+'"><span class="k">'+'ABCD'[j]+'</span><span>'+esc(t)+'</span></div>'});
 return '<div class="q" data-i="'+i+'"><div class="stem">'+(i+1)+'. '+esc(q.q)+'</div>'+o+'<div class="ai"></div></div>'}
function bindQ(container,list,onDone){
 var boxes=[].slice.call(container.querySelectorAll('.q'));
 boxes.forEach(function(box){
  var i=+box.getAttribute('data-i'),q=list[i],opts=[].slice.call(box.querySelectorAll('.opt'));
  opts.forEach(function(op){
   op.onclick=function(){
    if(box.getAttribute('data-done'))return;
    box.setAttribute('data-done','1');
    var j=+op.getAttribute('data-j'),ok=j===q.a;
    opts.forEach(function(x,k){if(k===q.a)x.className='opt right';else if(k===j)x.className='opt wrong'});
    S.done++;
    if(ok)S.right++;else{S.wrong.unshift({q:q.q,o:q.o,a:q.a,e:q.e,sub:S.sub});if(S.wrong.length>200)S.wrong.length=200}
    saveS();renderStats();
    var ai=box.querySelector('.ai');
    if(ai){ai.className='ai show';
     ai.innerHTML=(ok?'<b class="ok">✔ 答对了</b>':'<b class="no">✘ 正确答案：'+'ABCD'[q.a]+'．'+esc(q.o[q.a])+'</b>')
      +'<div class="an"><span class="tag">AI 老师解析</span>'+esc(q.e)+'</div>'}
    if(onDone)onDone(ok);
   };
  });
 });
}
function startQuiz(){
 if(!S.sub){go('learn');return}
 var all=pool(S.stage,S.sub),idx=[],used={};
 for(var i=0;i<all.length&&idx.length<20;i++){var k=rnd(all.length);if(!used[k]){used[k]=1;idx.push(k)}}
 var list=idx.map(function(k){return all[k]});
 $('#quizTitle').textContent=SMN[S.stage]+' · '+subName(S.sub)+' · 随机 20 题';
 $('#quizBody').innerHTML=list.map(function(q,i){return qhtml(q,i)}).join('');
 bindQ($('#quizBody'),list);go('quiz')}