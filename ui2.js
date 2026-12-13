var PLAN=[['senior','math',300],['senior','physics',200],['senior','chemistry',200],['senior','english',150],['senior','biology',100],['senior','chinese',50]];
var PAPERS=(function(){var n=0,idx={};PLAN.forEach(function(p){for(var i=1;i<=p[2];i++){n++;idx[n]={stage:p[0],sub:p[1],no:i}}});return idx})();
var REAL=[['2025 高考数学·全国一卷（PDF）','https://pan.baidu.com/s/1F7MMS7owmrroj-do14iryA?pwd=1234'],['北京四中·高一（上）期中数学真题（PDF）','https://pan.baidu.com/s/1qgA7WAN2D1lUUfEAIPco3g?pwd=4ndt'],['高考真题·数学 2016—2025','https://gaokao.eol.cn/shiti/sx/'],['高考真题·语文 2016—2025','https://gaokao.eol.cn/shiti/yw/'],['高考真题·英语 2016—2025','https://gaokao.eol.cn/shiti/yy/'],['高考真题·物理 2016—2025','https://gaokao.eol.cn/shiti/wl/'],['高考真题·化学 2016—2025','https://gaokao.eol.cn/shiti/hx/'],['高考真题·生物 2016—2025','https://gaokao.eol.cn/shiti/sw/'],['高考真题·历史 2016—2025','https://gaokao.eol.cn/shiti/ls/'],['高考真题·地理 2016—2025','https://gaokao.eol.cn/shiti/dl/'],['高考真题·政治 2016—2025','https://gaokao.eol.cn/shiti/zz/'],['全部年份·试题中心首页','https://gaokao.eol.cn/shiti/']];
function seeded(n){var s=n*7919+13;return function(){s=(s*1103515245+12345)%2147483648;return s/2147483648}}
function paperList(){
 var h='<div class="sec"><div class="st">📄 真题试卷（真实公开资源，点开即看）</div>';
 REAL.forEach(function(r){h+='<a class="row" href="'+r[1]+'" target="_blank" rel="noopener"><div class="t">'+r[0]+'</div><span class="go">打开 ›</span></a>'});
 h+='</div><div class="sec"><div class="st">📝 题库组卷 · 共 1000 套（每套 10 题，交卷出解析）</div>';
 var i;for(i=1;i<=1000;i++){var p=PAPERS[i];
  h+='<a class="row" href="javascript:void(0)" onclick="openPaper('+i+')"><div><div class="t">'+subName(p.sub)+' · 第 '+p.no+' 套</div><div class="m">10 题 · 高中 · 带 AI 解析</div></div><span class="go">作答 ›</span></a>'}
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
 for(var i=1;i<=1000;i++){var p=PAPERS[i];if(p.sub===sub&&p.stage===st){openPaper(i);return}}}
function renderWrong(){
 var w=S.wrong||[];
 $('#wrongBody').innerHTML=w.length?w.map(function(x){
  return '<div class="res"><div class="t">'+esc(x.q)+'</div><div class="m">正确答案：'+'ABCD'[x.a]+'．'+esc(x.o[x.a])+'</div><div class="an"><span class="tag">AI 老师解析</span>'+esc(x.e)+'</div></div>'}).join(''):'<div class="muted">还没有错题，做几题试试。</div>'}
function init(){
 $$('#nav div').forEach(function(d){d.onclick=function(){
  var t=d.getAttribute('data-go');
  if(t==='quiz'){startQuiz();return}
  if(t==='paper'){paperList();go('paper');return}
  if(t==='wrong'){renderWrong();go('wrong');return}
  go('learn')}});
 $$('#stageSeg button').forEach(function(b){b.onclick=function(){S.stage=b.getAttribute('data-s');S.sub=null;saveS();$('#resBox').className='hide';renderGrid()}});
 $('#backLearn').onclick=function(){go('learn')};
 $('#backPaper').onclick=function(){paperList();go('paper')};
 $('#newQuiz').onclick=function(){startQuiz()};
 renderGrid();renderStats()}
init();