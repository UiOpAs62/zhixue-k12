function uq(ans,cand){var a=[String(ans)];cand.forEach(function(c){c=String(c);if(a.indexOf(c)<0&&a.length<4)a.push(c)});var k=1;while(a.length<4){var v=String(Number(ans)+k*3);if(a.indexOf(v)<0)a.push(v);k++}return a.slice(1)}
reg('senior','biology',function(){
var out=[];
for(var N=200;N<=3000;N+=200){[20,25,30].forEach(function(p){
 var A=N*p/100,T=A,C=(N-2*A)/2;
 out.push(mk('某双链DNA分子共有碱基'+N+'个，其中腺呤呤（A）占'+p+'%，则该DNA分子中胞嘫呤（C）的个数是（　）',String(C),uq(C,[A,C+N/10,C-N/20,N/4]),'A=T='+p+'%×'+N+'='+A+'个，A+T='+(2*A)+'个，故G+C='+N+'-'+(2*A)+'='+(N-2*A)+'个，G=C='+C+'个。碱基互补配对：A=T、G=C。'));
 out.push(mk('某双链DNA分子共有碱基'+N+'个，腺呤呤占'+p+'%，则鸟嘫呤（G）的个数是（　）',String(C),uq(C,[A,2*A,N/2]),'G与C配对且数目相等，G=C=('+N+'-2×'+A+')/2='+C+'个。先求A，再用总数减去A+T。'));
})}
return out});

reg('senior','biology',function(){
var out=[];
for(var n=10;n<=120;n+=10){
 out.push(mk(n+'个氨基酸脱水缩合形成一条多肽链，形成的肽键数和脱去的水分子数分别是（　）',(n-1)+'、'+(n-1),uq((n-1)+'、'+(n-1),[n+'、'+n,n+'、'+(n-1),(n-1)+'、'+n]),'一条肽链：肽键数=水分子数=氨基酸数-1='+(n-1)+'。若是m条肽链，则肽键数=n-m。'));
 out.push(mk(n+'个氨基酸（平均相对分子质量110）形成一条多肽链，其相对分子质量约为（　）',String(110*n-18*(n-1)),uq(110*n-18*(n-1),[110*n,110*n-18*n,110*n+18*(n-1)]),'脱水缩合失去'+(n-1)+'个水：110×'+n+'-18×'+(n-1)+'='+(110*n-18*(n-1))+'。'));
}
return out});

reg('senior','biology',function(){
var out=[];
for(var a=100;a<=600;a+=100){for(var t=2;t<=5;t++){
 var ans=a*(Math.pow(2,t)-1);
 out.push(mk('某DNA分子中含腺呤呤'+a+'个，该DNA分子连续复制'+t+'次，共需游离的腺呤呤脱氧核苷酸（　）个',String(ans),uq(ans,[a*t,a*Math.pow(2,t),a*(Math.pow(2,t-1)-1)]),'复制'+t+'次得2^'+t+'='+Math.pow(2,t)+'个DNA，新增'+Math.pow(2,t)+'-1='+(Math.pow(2,t)-1)+'个，需A='+a+'×'+(Math.pow(2,t)-1)+'='+ans+'个。'));
}}
return out});

reg('senior','biology',function(){
var out=[];
for(var g=1;g<=6;g++){for(var c=1;c<=6;c++){
 if(g+c>9)continue;
 out.push(mk('绿色植物光合作用产生'+g+' mol O₂，同时固定的CO₂和合成的葡萄糖（C₆H₁₂O₆）分别是（　）',g+' mol、'+(g/6)+' mol',uq(g+' mol、'+(g/6)+' mol',[g+' mol、'+g+' mol',(g/6)+' mol、'+g+' mol',(2*g)+' mol、'+(g/3)+' mol']),'光合作用：6CO₂+6H₂O→C₆H₁₂O₆+6O₂。O₂与CO₂等摩尔（'+g+' mol），葡萄糖=O₂/6='+(g/6)+' mol。'));
}}
return out});

reg('senior','biology',function(){
var out=[];
[100000,200000,500000,1000000].forEach(function(E){
 [10,20].forEach(function(r){
  var ans=E*Math.pow(r/100,2);
  out.push(mk('某生态系统第一营养级固定的能量为'+E+' kJ，按能量传递效率'+r+'%计算，第三营养级最多可获得能量（　）kJ',String(ans),uq(ans,[E*r/100,E*Math.pow(r/100,3),E*Math.pow(r/100,2)/2]),'能量逐级递减，第三营养级=第一营养级×('+r+'%)²='+E+'×'+(r/100)+'×'+(r/100)+'='+ans+' kJ。'));
 });
});
return out});

reg('senior','biology',function(){
var out=[];
[4,6,8,10,12,20].forEach(function(n){
 out.push(mk('某动物体细胞染色体数为2n='+n+'，其减数第二次分裂后期的细胞中染色体数和核DNA分子数分别是（　）',n+'、'+n,uq(n+'、'+n,[n+'、'+(2*n),(2*n)+'、'+(2*n),(n/2)+'、'+n]),'减Ⅱ后期着丝点分裂，染色体数暂时加倍至与体细胞相同（'+n+'），核DNA为'+n+'。注意与有丝分裂后期（'+(2*n)+'、'+(2*n)+'）区分。'));
 out.push(mk('某动物体细胞染色体数为2n='+n+'，一个精原细胞经减数分裂形成的精子中染色体数为（　）',String(n/2),uq(n/2,[n,2*n,n/4]),'减数分裂后染色体减半：'+n+'/2='+(n/2)+'条，且一个精原细胞形成4个精子。'));
});
return out});

reg('senior','biology',function(){
var out=[];
[[10,2,1],[100,2,3],[1000,1.5,2],[500,3,2],[200,2,5]].forEach(function(x){
 var N0=x[0],l=x[1],t=x[2],ans=N0*Math.pow(l,t);
 out.push(mk('某种群起始数量为'+N0+'个，在理想条件下每年以λ='+l+'增长，'+t+'年后种群数量约为（　）个',String(Math.round(ans)),uq(Math.round(ans),[N0*l*t,N0+Math.pow(l,t),N0*Math.pow(l,t+1)]),'“J”形增长公式：Nt=N₀×λ^t='+N0+'×'+l+'^'+t+'≈'+Math.round(ans)+'。理想条件（食物空间充足、无敌害）才成立。'));
});
return out});

reg('senior','biology',function(){
var out=[];
[100,200,400,600].forEach(function(c){[50,100,200].forEach(function(m){
 var ans=c/m;
 out.push(mk('显微镜视野中一行看到'+c+'个细胞，若物镜由10×换成'+m+'×（目镜不变），则视野中这一行可看到的细胞数约为（　）',String(ans),uq(ans,[c*m,c*m/2,c/2]),'放大倍数指长度放大，一行细胞数变为原来的1/('+m+'/10)倍：'+c+'×(10/'+m+')='+ans+'个。'));
})});
return out});

reg('junior','biology',function(){
var out=[],Q=('绿色植物光合作用的场所是|叶绿体;细胞进行呼吸作用的主要场所是|线粒体;控制物质进出细胞的结构是|细胞膜;细胞的控制中心是|细胞核;植物细胞特有的结构是|细胞壁;人体最大的消化腺是|肝脏;消化和吸收的主要场所是|小肠;气体交换的主要场所是|肺泡;血液中运输氧气的成分是|红细胞;神经系统结构和功能的基本单位是|神经元;调节人体生理活动的最高级中枢是|大脑皮层;植物运输水分和无机盐的结构是|导管;植物运输有机物的结构是|筛管;人体内含量最多的物质是|水;人体内含量最多的有机物是|蛋白质;生态系统中生产者主要是|绿色植物;生态系统中的分解者主要是|细菌和真菌;种子萌发所需的外界条件是|适宜的温度、一定的水分和充足的空气;根吸收水分的主要部位是|成熟区（根毛区）;蒸腾作用的“门户”是|气孔;男性主要生殖器官是|睾丸;女性主要生殖器官是|卵巢;胎儿与母体交换物质的器官是|胎盘;人体呼吸系统的主要器官是|肺;心脏中壁最厚的腔是|左心室;遗传信息的载体是|DNA;基因在染色体上呈|线性排列;男性性染色体组成是|XY;女性性染色体组成是|XX;人类基因组计划测定的染色体数是|24条;食物链的起点是|生产者;能量在食物链中流动的特点是|单向流动、逐级递减;青春期最显著的变化是|身高突增;人体调节的基本方式是|反射;条件反射的神经中枢位于|大脑皮层').split(';').map(function(s){return s.split('|')});
var V=Q.map(function(x){return x[1]});
Q.forEach(function(x,i){var w=[];for(var j=1;j<5;j++){w.push(V[(i+j*7)%V.length])}
 out.push(mk('初中生物：'+x[0]+'（　）',x[1],w,'正确答案：'+x[1]+'。这是初中生物基础概念，先记结构再记功能，答题时注意“场所—功能—特点”的对应关系。'))});
return out});
