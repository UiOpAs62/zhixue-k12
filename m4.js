reg('senior','math',function(){var L=[];
for(var ba=2;ba<=9;ba++)for(var m=1;m<=4;m++)for(var n=1;n<=4;n++){
 L.push(mk("log_"+ba+" "+Math.pow(ba,m)+" + log_"+ba+" "+Math.pow(ba,n)+" = ?",String(m+n),[String(m*n),String(Math.abs(m-n)),String(m+n+1)],"同底对数相加 = 真数相乘：log_"+ba+"("+Math.pow(ba,m)+"×"+Math.pow(ba,n)+") = log_"+ba+" "+Math.pow(ba,m+n)+" = "+(m+n)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var b=2;b<=6;b++)for(var m=1;m<=9;m++)for(var n=1;n<=9;n++){
 L.push(mk(b+"^"+m+" × "+b+"^"+n+" = ?",b+"^"+(m+n),[b+"^"+(m*n),String(b*b)+"^"+(m+n),b+"^"+Math.abs(m-n)],"同底数幂相乘，指数相加："+b+"^"+m+" × "+b+"^"+n+" = "+b+"^"+(m+n)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var k=2;k<=15;k++)for(var j=2;j<=6;j++){var inside=k*k*j;
 L.push(mk("化简 √"+inside+" = ?",k+"√"+j,[(k*j)+"√"+j,(k+j)+"√"+j,k+"√"+(j+1)],"√"+inside+" = √("+k*k+"×"+j+") = "+k+"√"+j+"。把完全平方因子提到根号外。"));}
return L});
reg('senior','math',function(){var L=[];
for(var a=1;a<=25;a++)for(var d=1;d<=9;d++){var m2=a+d;
 L.push(mk("若 "+a+"、"+(a+d)+"、x 成等差数列，则 x = ?",String(a+2*d),[String(m2*2),String(a+2*d+1),String(a+d-1)],"等差中项 2×"+(a+d)+" = "+a+" + x，故 x = "+(a+2*d)+"。"));}
return L});
reg('senior','math',function(){var L=[];
var SIN=[[30,"1/2",0.5],[45,"√2/2",0.707],[60,"√3/2",0.866],[90,"1",1],[120,"√3/2",0.866],[150,"1/2",0.5]];
for(var g=0;g<SIN.length;g++)for(var a=2;a<=12;a+=2)for(var b=2;b<=12;b+=2){
 var ar=0.5*a*b*SIN[g][2];
 L.push(mk("三角形两边为 "+a+" 和 "+b+"，夹角 "+SIN[g][0]+"°，面积约为：",num(ar),[num(a*b),num(ar*2),num(a+b)],"S = ½ab·sinC = ½×"+a+"×"+b+"×"+SIN[g][1]+" ≈ "+num(ar)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var a=-9;a<=9;a++){
 L.push(mk("函数 f(x) = √(x − "+a+") 的定义域是：","x ≥ "+a,["x ≤ "+a,"x > "+a,"x ≠ "+a],"根号内必须 ≥ 0：x − "+a+" ≥ 0，即 x ≥ "+a+"。开偶次根号要求被开方数非负。"));}
return L});
reg('senior','math',function(){var L=[];
function F(n){var r=1;for(var i=2;i<=n;i++)r*=i;return r}
function C(n,k){return F(n)/(F(k)*F(n-k))}
for(var n=4;n<=12;n++)for(var k=1;k<n;k++){var cv=C(n,k);
 L.push(mk("C("+n+","+k+") = ?",num(cv),[num(cv+n),num(Math.round(cv/2)),num(cv*2)],"C("+n+","+k+") = n!/[k!(n−k)!] = "+cv+"。组合不计顺序。"));}
return L});
reg('senior','math',function(){var L=[];
for(var n=4;n<=12;n++)for(var k=1;k<=4;k++){if(k>=n)continue;var av=1;
 for(var t=0;t<k;t++)av*=(n-t);
 L.push(mk("A("+n+","+k+") = ?",num(av),[num(av*n),num(av/k),num(av-k)],"A("+n+","+k+") = "+n+"×…，共 "+k+" 个因子，等于 "+av+"。排列与顺序有关。"));}
return L});
reg('senior','math',function(){var L=[];
for(var r=1;r<=9;r++)for(var b2=1;b2<=9;b2++){var t=r+b2;
 L.push(mk("袋中有 "+r+" 个红球、"+b2+" 个蓝球，随机摸 1 个，摸到红球的概率是：",r+"/"+t,[b2+"/"+t,"1/"+t,r+"/"+b2],"P = 有利结果 ÷ 总结果 = "+r+" ÷ "+t+" = "+r+"/"+t+"。"));}
return L});