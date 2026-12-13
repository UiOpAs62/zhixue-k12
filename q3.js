for(i=0;i<60;i++){var a1=1+ri(8),d=1+ri(5),n3=4+ri(12);ans=a1+(n3-1)*d;P("senior","math","等差数列 {aₙ} 中 a₁="+a1+"，公差 d="+d+"，则 a"+n3+" = ?",ans,[ans+d,ans-d,a1+n3*d],"aₙ = a₁ + (n-1)d = "+a1+" + "+(n3-1)+"×"+d+" = "+ans+"。\n考点：等差数列通项公式。\n易错：写成 a₁ + n·d，会多算一个公差。")}
for(i=0;i<50;i++){var g1=1+ri(4),gq=2+ri(2),n4=3+ri(4);ans=g1*Math.pow(gq,n4-1);P("senior","math","等比数列 {aₙ} 中 a₁="+g1+"，公比 q="+gq+"，则 a"+n4+" = ?",ans,[ans*gq,ans/gq,g1*gq*n4],"aₙ = a₁·q^(n-1) = "+g1+"×"+gq+"^"+(n4-1)+" = "+ans+"。\n考点：等比数列通项公式。\n易错：指数写成 n 而不是 n-1。")}
for(i=0;i<70;i++){var lb=2+ri(3),lk=1+ri(5);ans=lk;P("senior","math","log"+lb+"("+Math.pow(lb,lk)+") = ?",ans,[ans+1,ans-1,Math.pow(lb,lk)],"因为 "+lb+"^"+lk+" = "+Math.pow(lb,lk)+"，所以 log"+lb+"("+Math.pow(lb,lk)+") = "+lk+"。\n考点：对数的定义（求“几次方”）。\n易错：把真数直接当答案。")}
for(i=0;i<40;i++){var xa=1+ri(5),xb=1+ri(5);ans=Math.pow(2,xa+xb);P("senior","math","2^"+xa+" × 2^"+xb+" = ?",ans,[Math.pow(2,xa*xb),Math.pow(2,xa)+Math.pow(2,xb),Math.pow(4,xa+xb)],"同底数幂相乘，指数相加：2^"+xa+"×2^"+xb+" = 2^"+(xa+xb)+" = "+ans+"。\n考点：指数运算法则。\n易错：把指数相乘是错的。")}
for(i=0;i<50;i++){var cn=4+ri(6);ans=cn*(cn-1)/2;P("senior","math","从 "+cn+" 人中选出 2 人，共有多少种选法？",ans,[cn*(cn-1),cn*cn,ans*2],"C("+cn+",2) = "+cn+"×"+(cn-1)+"÷2 = "+ans+"。\n考点：组合数（不计顺序）。\n易错：用排列 "+(cn*(cn-1))+"，把顺序也算进去了。")}
for(i=0;i<30;i++){var pn=3+ri(5);ans=pn*(pn-1);P("senior","math","从 "+pn+" 人中选 2 人分别任正、副组长，有多少种选法？",ans,[pn*(pn-1)/2,pn*pn,ans+2],"有顺序，用排列：A("+pn+",2) = "+pn+"×"+(pn-1)+" = "+ans+"。\n考点：排列与组合的区别（是否讲顺序）。\n易错：用组合 "+(pn*(pn-1)/2)+"，漏掉正副之分。")}
for(i=0;i<40;i++){var da=1+ri(3),db=1+ri(6),x0=1+ri(3);ans=2*da*x0+db;
 P("senior","math","曲线 f(x)="+(da===1?"x²":da+"x²")+(db===1?"+x":"+"+db+"x")+" 在 x="+x0+" 处的切线斜率是？",ans,[2*da+db,da*x0+db,2*da*x0],"f′(x) = "+(2*da)+"x + "+db+"，代入 x="+x0+" 得 "+2*da+"×"+x0+"+"+db+" = "+ans+"。\n考点：导数的几何意义（切线斜率＝该点导数）。\n易错：把函数值当斜率。")}
for(i=0;i<30;i++){var pa=2+ri(8),pt=2+ri(8);ans=pa*pt;P("senior","physics","物体由静止开始匀加速，加速度 "+pa+" m/s²，"+pt+" s 末速度是多少？",ans+" m/s",[(pa*pt/2)+" m/s",(pa+pt)+" m/s",(ans*2)+" m/s"],"v = at = "+pa+" × "+pt+" = "+ans+" m/s。\n考点：匀变速直线运动速度公式。\n易错："+pa*pt/2+" 是平均速度，不是末速度。")}
for(i=0;i<30;i++){var sa=2+ri(6),st=2+ri(6);ans=0.5*sa*st*st;P("senior","physics","物体由静止以 "+sa+" m/s² 匀加速 "+st+" s，位移是多少？",ans+" m",[(sa*st*st)+" m",(0.5*sa*st)+" m",(sa*st)+" m"],"x = ½at² = 0.5 × "+sa+" × "+st+"² = "+ans+" m。\n考点：位移公式。\n易错：漏掉 ½。")}
for(i=0;i<30;i++){var fm=2+ri(8),fa=2+ri(8);ans=fm*fa;P("senior","physics","质量 "+fm+" kg 的物体产生 "+fa+" m/s² 的加速度，合外力是多少？",ans+" N",[(fm+fa)+" N",(fm*fa/2)+" N",(ans*2)+" N"],"F = ma = "+fm+" × "+fa+" = "+ans+" N。\n考点：牛顿第二定律。\n易错：把质量与加速度相加，量纲不对。")}
var MO=[["H₂O",18],["CO₂",44],["NaCl",58.5],["O₂",32],["CaCO₃",100],["NaOH",40]];
for(i=0;i<40;i++){var mo=MO[i%6],nm=1+ri(4);ans=mo[1]*nm;P("senior","chemistry",nm+" mol "+mo[0]+" 的质量是多少？（M = "+mo[1]+" g/mol）",ans+" g",[(nm+mo[1])+" g",(ans/2)+" g",(mo[1]/nm)+" g"],"m = n × M = "+nm+" × "+mo[1]+" = "+ans+" g。\n考点：物质的量与摩尔质量。\n易错：n 与 M 相加，单位不成立。")}
for(i=0;i<30;i++){var cnn=1+ri(4),vv=1+ri(4);ans=cnn/vv;P("senior","chemistry","将 "+cnn+" mol 溶质溶于水配成 "+vv+" L 溶液，物质的量浓度是多少？",ans+" mol/L",[(cnn*vv)+" mol/L",(vv/cnn)+" mol/L",(cnn+vv)+" mol/L"],"c = n / V = "+cnn+" ÷ "+vv+" = "+ans+" mol/L。\n考点：物质的量浓度定义式。\n易错：把浓度写成 n×V。")}
var TE=[["Since 2019, {S}","live","has lived","in this city","since + 时间点提示现在完成时，用 have/has + 过去分词。"],
["Yesterday {S}","go","went","to the library","yesterday 是明确过去时间，用一般过去时。"],
["Look! {S}","run","is running","on the playground","Look! 提示此刻正在发生，用 be + 动词-ing。"],
["Tomorrow {S}","visit","will visit","the museum","tomorrow 提示将来，用 will + 动词原形。"],
["By last Friday, {S}","finish","had finished","the report","by + 过去时间，表示“过去的过去”，用过去完成时。"]];
for(i=0;i<20;i++){var te=TE[i%5],sj=["he","Lucy","Tom","my sister"][Math.floor(i/5)%4],hd=te[0].replace("{S}",sj);
 P("senior","english",hd+" ______ ("+te[1]+") "+te[3]+".",te[2],[te[1],te[1]+"ing",te[1]+"s"],"时间标志："+hd+"。\n"+te[4]+"\n正确答案："+te[2]+"。\n考点：时态标志词与谓语形式。\n易错：只看主语不看时间状语。")}