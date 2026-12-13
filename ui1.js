var S=JSON.parse(localStorage.getItem('zx4')||'null')||{stage:'senior',sub:null,done:0,right:0,wrong:[]};
function saveS(){localStorage.setItem('zx4',JSON.stringify({stage:S.stage,sub:S.sub,done:S.done,right:S.right,wrong:S.wrong}))}
var $=function(s){return document.querySelector(s)};
function subName(id){for(var i=0;i<SUB.length;i++)if(SUB[i][0]===id)return SUB[i][1];return id}
function subIcon(id){for(var i=0;i<SUB.length;i++)if(SUB[i][0]===id)return SUB[i][2];return'📘'}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function go(p){['learn','course','quiz','paper','paperView','wrong'].forEach(function(x){var e=$('#p-'+x);if(e)e.className=(x===p?'':'hide')});
 [].slice.call(document.querySelectorAll('#nav div')).forEach(function(d){d.className=d.getAttribute('data-go')===p?'on':''});
 window.scrollTo(0,0)}
function totalQ(){var t=0;for(var st in SS)for(var i=0;i<SS[st].length;i++)t+=pool(st,SS[st][i]).length;return t}
function lessonCount(){var n=0;for(var k in LES)n+=LES[k].length;return n}
function renderStats(){ $('#nQ').textContent=totalQ();$('#nCourse').textContent=lessonCount();$('#nPaper').textContent='1000';
 $('#acc').textContent=S.done?Math.round(S.right/S.done*100)+'%':'—'}
function renderGrid(){var st=S.stage,ids=SS[st];
 $('#grid').innerHTML=ids.map(function(id){var n=pool(st,id).length;var les=(LES[id]||[]).length;
  return '<div class="card" data-sub="'+id+'"><div class="ico">'+subIcon(id)+'</div><div class="nm">'+subName(id)+'</div><div class="cnt">'+n+' 题 · '+les+' 讲</div></div>'}).join('');
 [].slice.call(document.querySelectorAll('#grid .card')).forEach(function(el){el.onclick=function(){showCourse(el.getAttribute('data-sub'))}});
 [].slice.call(document.querySelectorAll('#stageSeg button')).forEach(function(b){b.className=b.getAttribute('data-s')===st?'on':''})}
function showCourse(sub){S.sub=sub;saveS();
 var st=S.stage,les=LES[sub]||[];
 $('#courseTitle').textContent=SMN[st]+' · '+subName(sub);
 $('#courseSub').textContent=les.length+' 讲站内讲义 · '+pool(st,sub).length+' 道练习题';
 var h='<div class="sec"><div class="st">📖 站内讲义 · 点开直接看</div>';
 if(!les.length)h+='<div class="muted">本学科讲义正在补充，可先做下面的练习。</div>';
 les.forEach(function(l,i){
  h+='<div class="les"><div class="lh" onclick="toggleLes('+i+')"><div><div class="t">'+(i+1)+'．'+esc(l[0])+'</div><div class="m">点击展开讲解</div></div><span class="go" id="lg'+i+'">展开 ›</span></div><div class="lb hide" id="lb'+i+'">'+esc(l[1])+'</div></div>'});
 h+='</div>';
 h+='<div class="sec"><div class="st">✍️ 本学科练习（每题带 AI 解析）</div>';
 h+='<div class="row" onclick="startQuiz()"><div><div class="t">开始做题 · 随机 20 题一轮</div><div class="m">选完立刻出解析、考点、易错点</div></div><span class="go">开始 ›</span></div>';
 h+='<div class="row" onclick="startPaper()"><div><div class="t">用本学科题库组一套试卷</div><div class="m">10 题一套，站内作答，交卷出解析</div></div><span class="go">组卷 ›</span></div>';
 h+='</div>';
 $('#courseBody').innerHTML=h;go('course')}
function toggleLes(i){var b=$('#lb'+i),g=$('#lg'+i);if(!b)return;
 if(b.className.indexOf('hide')>=0){b.className='lb';g.textContent='收起 ›'}else{b.className='lb hide';g.textContent='展开 ›'}}
function qhtml(q,i){var o='';
 q.o.forEach(function(t,j){o+='<div class="opt" data-j="'+j+'"><span class="k">'+'ABCD'[j]+'</span><span>'+esc(t)+'</span></div>'});
 return '<div class="q" data-i="'+i+'"><div class="stem">'+(i+1)+'. '+esc(q.q)+'</div>'+o+'<div class="ai"></div></div>'}
function bindQ(container,list,onDone){var boxes=[].slice.call(container.querySelectorAll('.q'));
 boxes.forEach(function(box){var i=+box.getAttribute('data-i'),q=list[i],opts=[].slice.call(box.querySelectorAll('.opt'));
  opts.forEach(function(op){op.onclick=function(){
   if(box.getAttribute('data-done'))return;box.setAttribute('data-done','1');
   var j=+op.getAttribute('data-j'),ok=j===q.a;
   opts.forEach(function(x,k){if(k===q.a)x.className='opt right';else if(k===j)x.className='opt wrong'});
   S.done++;if(ok)S.right++;else{S.wrong.unshift({q:q.q,o:q.o,a:q.a,e:q.e,sub:S.sub});if(S.wrong.length>200)S.wrong.length=200}
   saveS();renderStats();
   var ai=box.querySelector('.ai');if(ai){ai.className='ai show';
    ai.innerHTML=(ok?'<b class="ok">✔ 答对了</b>':'<b class="no">✘ 正确答案：'+'ABCD'[q.a]+'．'+esc(q.o[q.a])+'</b>')+'<div class="an"><span class="tag">AI 老师解析</span>'+esc(q.e)+'</div>'}
   if(onDone)onDone(ok)}})})}
function startQuiz(){if(!S.sub){go('learn');return}
 var all=pool(S.stage,S.sub),idx=[],used={};
 for(var i=0;i<all.length&&idx.length<20;i++){var k=rnd(all.length);if(!used[k]){used[k]=1;idx.push(k)}}
 var list=idx.map(function(k){return all[k]});
 $('#quizTitle').textContent=SMN[S.stage]+' · '+subName(S.sub)+' · 随机 20 题';
 $('#quizBody').innerHTML=list.map(function(q,i){return qhtml(q,i)}).join('');
 bindQ($('#quizBody'),list);go('quiz')}
