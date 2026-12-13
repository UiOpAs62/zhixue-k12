reg('senior','math',function(){var L=[];
for(var a1=1;a1<=20;a1++)for(var d=1;d<=10;d++)for(var n=2;n<=12;n++){
 var an=a1+(n-1)*d;
 L.push(mk("等差数列首项 "+a1+"、公差 "+d+"，第 "+n+" 项 a"+n+" = ?",num(an),[num(an+d),num(an-d),num(a1+n*d)],"aₙ = a₁ + (n−1)d = "+a1+" + "+(n-1)+"×"+d+" = "+an+"。公差个数是 n−1。"));}
return L});
reg('senior','math',function(){var L=[];
for(var a1=1;a1<=15;a1++)for(var d=1;d<=10;d++)for(var n=2;n<=15;n++){
 var an=a1+(n-1)*d,sn=n*(a1+an)/2;
 L.push(mk("等差数列首项 "+a1+"、公差 "+d+"，前 "+n+" 项和 S"+n+" = ?",num(sn),[num(sn+d),num(n*a1),num(an)],"Sₙ = n(a₁+aₙ)/2，aₙ = "+an+"，S"+n+" = "+n+"×("+a1+"+"+an+")/2 = "+num(sn)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var b1=1;b1<=9;b1++)for(var q=2;q<=5;q++)for(var n=2;n<=7;n++){
 var bn=b1*Math.pow(q,n-1);
 L.push(mk("等比数列首项 "+b1+"、公比 "+q+"，第 "+n+" 项 = ?",num(bn),[num(bn*q),num(b1*q*n),num(bn/q)],"bₙ = b₁·q^(n−1) = "+b1+"×"+q+"^"+(n-1)+" = "+bn+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var na=3;na<=12;na++)for(var nb=3;nb<=10;nb++)for(var ni=1;ni<=3;ni++){
 if(ni>nb||ni>na)continue;
 L.push(mk("集合 A 有 "+na+" 个元素，B 有 "+nb+" 个元素，A∩B 有 "+ni+" 个元素，则 A∪B 的元素个数是：",(na+nb-ni)+" 个",[(na+nb)+" 个",(na+nb+ni)+" 个",(na-nb+ni)+" 个"],"容斥原理：|A∪B| = |A|+|B|−|A∩B| = "+na+"+"+nb+"−"+ni+" = "+(na+nb-ni)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var x1=0;x1<=6;x1++)for(var y1=0;y1<=6;y1++)for(var x2=6;x2<=12;x2+=2)for(var y2=6;y2<=12;y2+=2){
 var dx=x2-x1,dy=y2-y1,dd=Math.sqrt(dx*dx+dy*dy);
 if(Math.abs(dd-Math.round(dd))>1e-9)continue;
 L.push(mk("点 A("+x1+","+y1+")、B("+x2+","+y2+") 之间的距离是：",String(Math.round(dd)),[String(dx+dy),String(Math.round(dd)+1),String(x2+y2)],"距离 = √[(x₂−x₁)²+(y₂−y₁)²] = √("+dx+"²+"+dy+"²) = "+Math.round(dd)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var x1=0;x1<=8;x1++)for(var y1=0;y1<=8;y1++)for(var dx=2;dx<=8;dx+=2)for(var dy=2;dy<=8;dy+=2){
 L.push(mk("线段两端为 ("+x1+","+y1+") 和 ("+(x1+dx)+","+(y1+dy)+")，其中点坐标是：","("+num(x1+dx/2)+", "+num(y1+dy/2)+")",["("+(x1+dx)+", "+(y1+dy)+")","("+num(x1-dx/2)+", "+num(y1-dy/2)+")","("+num(x1+dx/2+1)+", "+num(y1+dy/2)+")"],"中点坐标 = ((x₁+x₂)/2, (y₁+y₂)/2) = ("+num(x1+dx/2)+", "+num(y1+dy/2)+")。"));}
return L});