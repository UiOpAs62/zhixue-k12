reg('senior','chemistry',function(){var L=[];
var M=[["H₂O",18],["CO₂",44],["NaCl",58.5],["CaCO₃",100],["H₂SO₄",98],["NaOH",40],["O₂",32],["CH₄",16],["C₂H₅OH",46],["KClO₃",122.5],["Fe₂O₃",160],["HCl",36.5],["CuSO₄",160],["NH₃",17],["Na₂CO₃",106],["KMnO₄",158]];
for(var i=0;i<M.length;i++)for(var m=10;m<=200;m+=10){var n=Math.round(m/M[i][1]*1000)/1000;
 L.push(mk(M[i][0]+" 的摩尔质量为 "+M[i][1]+" g/mol，"+m+" g 该物质的物质的量约为：",num(n)+" mol",[num(m)+" mol",num(n*2)+" mol",num(n/2)+" mol"],"n = m/M = "+m+"/"+M[i][1]+" ≈ "+num(n)+" mol。"));}
return L});
reg('senior','chemistry',function(){var L=[];
for(var n=1;n<=20;n++)for(var V=2;V<=50;V+=2){var c=n/V;
 L.push(mk("将 "+n+" mol 溶质溶于水配成 "+V+" L 溶液，物质的量浓度是：",num(c)+" mol/L",[num(n*V)+" mol/L",num(c*2)+" mol/L",num(c/2)+" mol/L"],"c = n/V = "+n+"/"+V+" = "+num(c)+" mol/L。"));}
return L});
reg('senior','chemistry',function(){var L=[];
for(var n2=1;n2<=20;n2++){var V2=Math.round(n2*22.4*10)/10;
 L.push(mk("标准状况下 "+n2+" mol 气体的体积约为：",num(V2)+" L",[num(n2)+" L",num(V2*2)+" L",num(V2/2)+" L"],"V = n×22.4 = "+n2+"×22.4 = "+num(V2)+" L（标准状况）。"));}
return L});
reg('senior','chemistry',function(){var L=[];
var PH=[1,2,3,4,5,6,8,9,10,11,12];
for(var i=0;i<PH.length;i++)for(var p=1;p<=3;p++){
 L.push(mk("某溶液 [H⁺] = "+p+"×10⁻"+PH[i]+" mol/L，pH 约为：",String(PH[i]),[String(PH[i]+1),String(PH[i]-1),String(14-PH[i])],"pH = −lg[H⁺] ≈ "+PH[i]+"。pH 主要看指数的绝对值。"));}
return L});
reg('senior','chemistry',function(){var L=[];
for(var c1=1;c1<=10;c1++)for(var V1=5;V1<=50;V1+=5)for(var k=2;k<=5;k++){var c2=c1/k;
 L.push(mk("将 "+V1+" mL 的 "+c1+" mol/L 溶液稀释到 "+(k*V1)+" mL，浓度变为：",num(c2)+" mol/L",[num(c1*k)+" mol/L",num(c2*2)+" mol/L",num(c1)+" mol/L"],"稀释前后溶质不变：c₁V₁ = c₂V₂，c₂ = "+c1+"×"+V1+"/"+(k*V1)+" = "+num(c2)+" mol/L。"));}
return L});
reg('senior','chemistry',function(){var L=[];
var A=[["Na",11,12],["Mg",12,12],["Al",13,14],["Cl",17,18],["K",19,20],["Ca",20,20],["Fe",26,30],["S",16,16],["O",8,8],["C",6,6]];
for(var i=0;i<A.length;i++){
 L.push(mk(A[i][0]+" 原子的质子数是：",String(A[i][1]),[String(A[i][2]),String(A[i][3]||A[i][1]),String(A[i][1]+1)],"质子数 = 核电荷数 = 原子序数，"+A[i][0]+" 为 "+A[i][1]+"。"));
 L.push(mk(A[i][0]+" 原子的中子数约为：",String(A[i][2]-A[i][1]),[String(A[i][1]),String(A[i][2]),String(A[i][2]-A[i][1]+2)],"质量数 − 质子数 = 中子数 = "+A[i][2]+" − "+A[i][1]+" = "+(A[i][2]-A[i][1])+"。"));}
return L});
reg('senior','chemistry',function(){var L=[];
for(var m=5;m<=100;m+=5)for(var tot=100;tot<=500;tot+=50){
 L.push(mk("将 "+m+" g NaCl 溶于 "+tot+" g 水中，溶质质量分数是：",num(Math.round(m/(m+tot)*10000)/100)+"%",[num(Math.round(m/tot*10000)/100)+"%",num(Math.round(m/(m+tot)*1000)/10)+"%",num(Math.round(tot/(m+tot)*10000)/100)+"%"],"质量分数 = 溶质/(溶质+溶剂) = "+m+"/("+m+"+"+tot+") ≈ "+num(Math.round(m/(m+tot)*10000)/100)+"%。"));}
return L});
reg('senior','chemistry',function(){var L=[];
var OX=[["Zn + 2HCl → ZnCl₂ + H₂↑","Zn 由 0 价升到 +2，H 由 +1 降到 0，是氧化还原反应"],["NaOH + HCl → NaCl + H₂O","各元素化合价都没变，属于复分解反应，不是氧化还原"],["CaCO₃ → CaO + CO₂↑","分解反应，化合价未变，不是氧化还原"],["2H₂ + O₂ → 2H₂O","H 由 0 升到 +1，O 由 0 降到 −2，是氧化还原反应"],["Fe + CuSO₄ → FeSO₄ + Cu","Fe 由 0 升到 +2，Cu 由 +2 降到 0，是氧化还原反应"],["CO₂ + H₂O → H₂CO₃","化合反应，化合价未变，不是氧化还原"]];
for(var i=0;i<OX.length;i++){var isO=OX[i][1].indexOf("是氧化还原反应")>0;
 L.push(mk("下列反应是否属于氧化还原反应？"+OX[i][0],isO?"是":"不是",[isO?"不是":"是","无法判断","只是放热反应"],OX[i][1]+"。判断标准是元素化合价是否发生变化。"));}
return L});
reg('senior','chemistry',function(){var L=[];
var M2=[["H₂O",18],["CO₂",44],["NaCl",58.5],["CaCO₃",100],["H₂SO₄",98],["NaOH",40],["O₂",32],["CH₄",16],["C₂H₅OH",46],["CuSO₄",160],["NH₃",17],["Na₂CO₃",106]];
for(var i=0;i<M2.length;i++)for(var n=0.1;n<=10;n+=0.1){var m=Math.round(n*M2[i][1]*100)/100,nn=Math.round(n*10)/10;
 L.push(mk(nn+" mol "+M2[i][0]+"（M = "+M2[i][1]+" g/mol）的质量是：",num(m)+" g",[num(nn*2)+" g",num(m+M2[i][1])+" g",num(m/2)+" g"],"m = nM = "+nn+"×"+M2[i][1]+" = "+num(m)+" g。"));}
return L});
reg('senior','chemistry',function(){var L=[];
for(var n=1;n<=20;n++){var N=n*6.02;
 L.push(mk(n+" mol 物质含有的分子数约为：",num(N)+"×10²³",[num(n)+"×10²³",num(N*2)+"×10²³",num(N/2)+"×10²³"],"N = n·N_A = "+n+"×6.02×10²³ = "+num(N)+"×10²³ 个。"));}
return L});
reg('senior','chemistry',function(){var L=[];
for(var V=1;V<=20;V++){var n=Math.round(V/22.4*1000)/1000;
 L.push(mk("标准状况下 "+V+" L 气体的物质的量约为：",num(n)+" mol",[num(V*22.4)+" mol",num(n*2)+" mol",num(V)+" mol"],"n = V/22.4 = "+V+"/22.4 ≈ "+num(n)+" mol。"));}
return L});