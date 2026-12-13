var QB=[],ri=function(n){return Math.floor(Math.random()*(n+1))};
function P(s,sub,q,a,w,e){
  var o=[String(a)],i;for(i=0;i<w.length&&o.length<4;i++){var x=String(w[i]);if(o.indexOf(x)<0)o.push(x)}
  var p=0;while(o.length<4&&p<40){var nu=parseFloat(String(a)),cd;
    if(!isNaN(nu)){var un=String(a).replace(/^-?[0-9.]+/,"");cd=String(nu+(p+1)*3)+un}else cd=String(a)+"（"+p+"）";
    if(o.indexOf(cd)<0)o.push(cd);p++}
  var r=ri(3),arr=o.slice(r).concat(o.slice(0,r));
  QB.push({s:s,sub:sub,q:q,o:arr,a:arr.indexOf(String(a)),e:e});
}
var i,a,b,ans,qn;
for(i=0;i<40;i++){a=20+ri(70);b=10+ri(60);ans=a+b;P("primary","math","计算："+a+" + "+b+" = ?",ans,[ans+1,ans-10,ans+10],a+" + "+b+" = "+ans+"。\n考点：两位数加法，个位满十向十位进 1。\n易错：忘记进位会少 10。")}
for(i=0;i<40;i++){a=60+ri(60);b=10+ri(45);ans=a-b;P("primary","math","计算："+a+" - "+b+" = ?",ans,[ans+1,ans+10,ans-10],a+" - "+b+" = "+ans+"。\n考点：两位数减法，个位不够减向十位借 1 当 10。\n易错：忘记退位会多 10。")}
for(i=0;i<35;i++){a=2+ri(8);b=11+ri(88);ans=a*b;P("primary","math","计算："+a+" × "+b+" = ?",ans,[ans+a,ans-b,ans+10],a+" × "+b+" = "+ans+"。\n方法：把 "+b+" 拆成 "+(Math.floor(b/10)*10)+" + "+(b%10)+"，分别乘 "+a+" 再相加。\n考点：两位数乘一位数。")}
for(i=0;i<35;i++){b=2+ri(8);qn=2+ri(20);a=b*qn;P("primary","math","计算："+a+" ÷ "+b+" = ?",qn,[qn+1,qn-1,qn*2],a+" ÷ "+b+" = "+qn+"，因为 "+b+" × "+qn+" = "+a+"。\n考点：除法是乘法的逆运算。\n易错：被除数与除数位置弄反。")}
for(i=0;i<30;i++){var pz=3+ri(15),n1=2+ri(10);ans=pz*n1;P("primary","math","一本笔记本 "+pz+" 元，买 "+n1+" 本一共要多少钱？",ans+" 元",[(ans+pz)+" 元",(ans-pz)+" 元",(pz+n1)+" 元"],"单价 × 数量 = 总价："+pz+" × "+n1+" = "+ans+"（元）。\n考点：单价、数量、总价的关系。\n易错：把乘法写成加法。")}
for(i=0;i<30;i++){var k2=2+ri(9),n2=2+ri(8),tot=k2*n2;P("primary","math",tot+" 颗糖平均分给 "+n2+" 个同学，每人分到几颗？",k2+" 颗",[(k2+1)+" 颗",(k2-1)+" 颗",(tot+n2)+" 颗"],"总数量 ÷ 总份数 = 每份："+tot+" ÷ "+n2+" = "+k2+"（颗）。\n考点：平均分。\n易错：平均分必须用除法。")}
for(i=0;i<30;i++){var L=4+ri(12),W=2+ri(9);ans=2*(L+W);P("primary","math","长方形长 "+L+" 厘米、宽 "+W+" 厘米，周长是多少？",ans+" 厘米",[(L*W)+" 厘米",(ans+2)+" 厘米",(L+W)+" 厘米"],"周长 =（长 + 宽）× 2 =（"+L+" + "+W+"）× 2 = "+ans+"（厘米）。\n考点：长方形周长。\n易错："+(L*W)+" 是面积，不是周长。")}
for(i=0;i<30;i++){var L2=4+ri(12),W2=2+ri(9);ans=L2*W2;P("primary","math","长方形长 "+L2+" 厘米、宽 "+W2+" 厘米，面积是多少？",ans+" 平方厘米",[(2*(L2+W2))+" 平方厘米",(ans+L2)+" 平方厘米",(L2+W2)+" 平方厘米"],"面积 = 长 × 宽 = "+L2+" × "+W2+" = "+ans+"（平方厘米）。\n考点：长方形面积。\n易错："+(2*(L2+W2))+" 是周长，单位是厘米。")}
for(i=0;i<30;i++){var t1=1+ri(8);ans=t1*100;P("primary","math",t1+" 米 = 多少厘米？",ans+" 厘米",[(t1*10)+" 厘米",(t1*1000)+" 厘米",(t1*60)+" 厘米"],"1 米 = 100 厘米，所以 "+t1+" 米 = "+t1+" × 100 = "+ans+" 厘米。\n考点：长度单位换算。\n易错：误记 1 米 = 10 厘米。")}
for(i=0;i<30;i++){var t2=2+ri(20),pc=10*(1+ri(8));ans=t2*pc/100;P("primary","math",t2+" 的 "+pc+"% 是多少？",ans,[t2+pc,ans+1,ans*10],pc+"% = "+(pc/100)+"，所以 "+t2+" × "+(pc/100)+" = "+ans+"。\n考点：百分数求部分量。\n易错：把百分数当加数。")}
var ES=[["He","第三人称单数"],["She","第三人称单数"],["It","第三人称单数"],["They","复数"],["We","复数"],["I","第一人称"]];
var EV=[["like","likes"],["play","plays"],["go","goes"],["watch","watches"],["read","reads"],["study","studies"]];
var EO=["English","basketball","to school","TV","books","Chinese","football","the piano"],ET=["every day","after school","on Sundays"];
for(i=0;i<60;i++){var s1=ES[i%6],v1=EV[Math.floor(i/6)%6],o1=EO[(i*3)%8],tm=ET[i%3];
 var th=(s1[0]==="He"||s1[0]==="She"||s1[0]==="It"),an=th?v1[1]:v1[0];
 P("primary","english",s1[0]+" ______ "+o1+" "+tm+".",an,[th?v1[0]:v1[1],v1[0]+"ing",v1[0]+"ed"],
  "主语 "+s1[0]+" 是"+s1[1]+"。\n"+tm+" 表示一般现在时："+(th?"第三人称单数动词加 -s/-es（"+v1[1]+"）":"非第三人称单数用动词原形（"+v1[0]+"）")+"。\n考点：一般现在时主谓一致。")}