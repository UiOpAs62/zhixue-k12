reg('senior','biology',function(){var L=[];
for(var rate=10;rate<=20;rate++)for(var lv=2;lv<=4;lv++)for(var e=1000;e<=10000;e+=1000){
 var r=e*Math.pow(rate/100,lv);
 L.push(mk("某食物链第一营养级含能量 "+e+" kJ，能量传递效率按 "+rate+"% 计，第 "+(lv+1)+" 营养级可获得的能量约为：",num(Math.round(r*10)/10)+" kJ",[num(Math.round(e*(rate/100)*(lv-1)*10)/10)+" kJ",num(Math.round(r*20)/10)+" kJ",num(e*rate/100)+" kJ"],"逐级乘以传递效率："+e+"×("+rate+"%)^"+lv+" ≈ "+num(Math.round(r*10)/10)+" kJ。"));}
return L});
reg('senior','biology',function(){var L=[];
var G=[["Aa × Aa","3/4","显性:隐性 = 3:1，显性个体占 3/4"],["Aa × aa","1/2","测交，显性:隐性 = 1:1，显性占 1/2"],["AA × aa","1","后代全部为显性杂合子 Aa"],["AA × Aa","1","后代全含 A，均表现显性"],["aa × aa","0","后代全为隐性 aa"],["Aa × Aa（求隐性）","1/4","aa 占 1/4"]];
for(var i=0;i<G.length;i++){
 L.push(mk("基因型 "+G[i][0]+" 杂交，后代出现显性性状的比例是：",G[i][1],["1/4","1/2","3/4"],G[i][2]+"。"));}
return L});
reg('senior','biology',function(){var L=[];
var D=[["AaBb × AaBb","9/16","两对独立遗传，显性×显性 = 3/4×3/4"],["AaBb × aabb","1/4","测交，双显性占 1/2×1/2"],["AaBb × AaBB","3/4","第一对 3/4 显性，第二对全显性"],["AABb × aaBb","3/4","第一对全显性，第二对 3/4"]];
for(var i=0;i<D.length;i++){
 L.push(mk("两对等位基因独立遗传，"+D[i][0]+" 后代中双显性个体比例是：",D[i][1],["9/16","1/4","1/2"],D[i][2]+" = "+D[i][1]+"。"));}
return L});
reg('senior','biology',function(){var L=[];
var O=[["线粒体","有氧呼吸主要场所，产生大量 ATP"],["叶绿体","光合作用场所，把光能转成化学能"],["核糖体","蛋白质合成的场所"],["内质网","蛋白质加工与脂质合成"],["高尔基体","蛋白质加工、分类与分泌"],["溶酶体","含多种水解酶，分解衰老细胞器"],["中心体","与细胞有丝分裂时纺锤体形成有关"],["液泡","植物细胞中调节渗透压、储存物质"],["细胞核","遗传信息库，控制细胞代谢"],["细胞膜","控制物质进出，进行细胞间信息交流"]];
for(var i=0;i<O.length;i++){var w=[];O.forEach(function(x,j){if(j!==i&&w.length<3)w.push(x[1])});
 L.push(mk("细胞器“"+O[i][0]+"”的功能是：",O[i][1],w,O[i][0]+"："+O[i][1]+"。"));}
return L});
reg('senior','biology',function(){var L=[];
for(var n=2;n<=4;n++){var types=Math.pow(2,n);
 L.push(mk("基因型含 "+n+" 对杂合等位基因（独立遗传）的个体，能产生多少种配子？",types+" 种",[(2*n)+" 种",(n*n)+" 种",(types*2)+" 种"],"每对杂合基因产生 2 种配子，共 2^"+n+" = "+types+" 种。"));}
return L});
reg('senior','biology',function(){var L=[];
var Q=[["光合作用的光反应场所","类囊体薄膜"],["光合作用暗反应场所","叶绿体基质"],["有氧呼吸第一阶段场所","细胞质基质"],["有氧呼吸第二、三阶段场所","线粒体"],["无氧呼吸场所","细胞质基质"],["ATP 合成的直接能量来源","有机物分解释放的化学能"]];
for(var i=0;i<Q.length;i++){var w=[];Q.forEach(function(x,j){if(j!==i&&w.length<3)w.push(x[1])});
 L.push(mk(Q[i][0]+"是：",Q[i][1],w,Q[i][0].replace("场所","")+"在"+Q[i][1]+"。"));}
return L});
reg('senior','biology',function(){var L=[];
for(var n=1;n<=12;n++){var bas=n*3;
 L.push(mk("一段 mRNA 有 "+bas+" 个码基，最多决定多少个氨基酸？",String(n),[String(bas),String(bas/2),String(n*2)],"3 个相邻码基决定 1 个氨基酸："+bas+"÷3 = "+n+" 个。"));}
return L});