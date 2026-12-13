var PLAN=[['senior','math',300],['senior','physics',200],['senior','chemistry',160],['senior','english',120],['senior','biology',120],['senior','chinese',100]];
var PAPERS=(function(){var n=0,idx={};PLAN.forEach(function(p){for(var i=1;i<=p[2];i++){n++;idx[n]={stage:p[0],sub:p[1],no:i}}});return idx})();
function seeded(n){var s=n*7919+13;return function(){s=(s*1103515245+12345)%2147483648;return s/2147483648}}
function paperList(){
 var h='<div class="sec"><div class="st">📝 站内试卷 · 共 1000 套（每套 10 题，交卷即出解析）</div>';
 var i;for(i=1;i<=1000;i++){var p=PAPERS[i];
  h+='<div class="row" onclick="openPaper('+i+')"><div><div class="t">'+subName(p.sub)+' · 第 '+p.no+' 套</div><div class="m">10 题 · 高中 · 站内作答 · 带 AI 解析</div></div><span class="go">作答 ›</span></div>'}
 h+='</div>';
 $('#paperBody').innerHTML=h}
function openPaper(id){
 var p=PAPERS[id],all=pool(p.stage,p.sub),r=seeded(id),picked=[],used={};
 while(picked.length<10&&picked.length<all.length){var k=Math.floor(r()*all.length);if(!used[k]){used[k]=1;picked.push(all[k])}}
 var list=picked;
 $('#paperTitle').textContent=subName(p.sub)+' · 第 '+p.no+' 套 · 10 题';
 $('#paperPaper').innerHTML=list.map(function(q,i){return qhtml(q,i)}).join('')+'<button type="button" class="btn main" id="submitPaper">交卷 · 查看解析</button><div id="paperScore"></div>';
 bindQ($('#paperPaper'),list);
 $('#submitPaper').onclick=function(){
  var boxes=[].slice.call(document.querySelectorAll('#paperPaper .q'));
  var done=boxes.filter(function(x){return x.getAttribute('data-done')}).length;
  var right=document.querySelectorAll('#paperPaper .right').length;
  $('#paperScore').innerHTML='<div class="score">已答 '+done+'/10 题，答对 '+right+' 题，正确率 '+Math.round(right/10*100)+'%</div>';
  boxes.forEach(function(box){
   if(box.getAttribute('data-done'))return;
   var i=+box.getAttribute('data-i'),q=list[i],ai=box.querySelector('.ai');
   ai.className='ai show';
   ai.innerHTML='<b class="no">未作答，正确答案：'+'ABCD'[q.a]+'．'+esc(q.o[q.a])+'</b><div class="an"><span class="tag">AI 老师解析</span>'+esc(q.e)+'</div>'});
  this.disabled=true};
 go('paperView')}
function startPaper(){var st=S.stage,sub=S.sub;
 for(var i=1;i<=1000;i++){var p=PAPERS[i];if(p.sub===sub&&p.stage===st){openPaper(i);return}}
 openPaper(1)}
function renderWrong(){
 var w=S.wrong||[];
 $('#wrongBody').innerHTML=w.length?w.map(function(x){
  return '<div class="res"><div class="t">'+esc(x.q)+'</div><div class="m">正确答案：'+'ABCD'[x.a]+'．'+esc(x.o[x.a])+'</div><div class="an"><span class="tag">AI 老师解析</span>'+esc(x.e)+'</div></div>'}).join(''):'<div class="muted">还没有错题，做几题试试。</div>'}
function init(){
 [].slice.call(document.querySelectorAll('#nav div')).forEach(function(d){d.onclick=function(){
  var t=d.getAttribute('data-go');
  if(t==='quiz'){startQuiz();return}
  if(t==='paper'){paperList();go('paper');return}
  if(t==='wrong'){renderWrong();go('wrong');return}
  go('learn')}});
 [].slice.call(document.querySelectorAll('#stageSeg button')).forEach(function(b){b.onclick=function(){S.stage=b.getAttribute('data-s');S.sub=null;saveS();renderGrid();go('learn')}});
 if($('#backLearn'))$('#backLearn').onclick=function(){go('learn')};
 if($('#backCourse'))$('#backCourse').onclick=function(){go('learn')};
 if($('#backPaper'))$('#backPaper').onclick=function(){paperList();go('paper')};
 if($('#newQuiz'))$('#newQuiz').onclick=function(){startQuiz()};
 renderGrid();renderStats()}
init();