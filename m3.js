reg('senior','math',function(){var L=[];
for(var a=1;a<=6;a++)for(var b=-10;b<=10;b++)for(var x0=1;x0<=5;x0++){
 var dv=2*a*x0+b;
 L.push(mk("f(x) = "+a+"x²"+(b>=0?" + "+b+"x":" − "+(-b)+"x")+"，则 f'("+x0+") = ?",num(dv),[num(dv+1),num(2*a*x0),num(dv-1)],"f'(x) = "+2*a+"x"+(b>=0?" + "+b:" − "+(-b))+"，代入 x="+x0+" 得 "+num(dv)+"。导数给出斜率。"));}
return L});
reg('senior','math',function(){var L=[];
for(var p1=-4;p1<=4;p1++)for(var p2=-4;p2<=4;p2++)for(var q1=-4;q1<=4;q1++)for(var q2=-4;q2<=4;q2++){
 var dp=p1*q1+p2*q2;
 L.push(mk("向量 a = ("+p1+", "+p2+")，b = ("+q1+", "+q2+")，则 a·b = ?",num(dp),[num(p1*q2+p2*q1),num(dp+2),num(p1*q1-p2*q2)],"a·b = x₁x₂+y₁y₂ = "+p1+"×"+q1+" + "+p2+"×"+q2+" = "+num(dp)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var a=-12;a<=12;a++)for(var b=-12;b<=12;b++){if(a===0&&b===0)continue;
 L.push(mk("复数 z = "+a+(b>=0?" + "+b+"i":" − "+(-b)+"i")+" 的实部与虚部之和是：",num(a+b),[num(a-b),num(a*b),num(-a-b)],"实部为 "+a+"，虚部为 "+b+"，和为 "+num(a+b)+"。虚部是 i 前面的系数。"));}
return L});
reg('senior','math',function(){var L=[];
for(var xa=0;xa<=4;xa++)for(var ya=0;ya<=4;ya++)for(var xb=6;xb<=12;xb+=2)for(var yb=0;yb<=12;yb+=2){
 var sl=(yb-ya)/(xb-xa);
 L.push(mk("过点 ("+xa+","+ya+") 与 ("+xb+","+yb+") 的直线斜率是：",num(sl),[num((xb-xa)/(yb-ya||1)),num(sl+1),num(xb-xa)],"k = (y₂−y₁)/(x₂−x₁) = ("+yb+"−"+ya+")/("+xb+"−"+xa+") = "+num(sl)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var cx=0;cx<=6;cx++)for(var cy=0;cy<=3;cy++)for(var r=1;r<=8;r++){
 L.push(mk("圆 (x − "+cx+")² + (y − "+cy+")² = "+(r*r)+" 的半径是：",String(r),[String(r*r),String(cx+r),String(r+1)],"圆标准方程 (x−a)²+(y−b)² = r²，半径 r = √"+(r*r)+" = "+r+"。右边是 r²。"));}
return L});
reg('senior','math',function(){var L=[];
var ANG=[[30,"1/2","√3/2","√3/3"],[45,"√2/2","√2/2","1"],[60,"√3/2","1/2","√3"],[120,"√3/2","-1/2","-√3"],[135,"√2/2","-√2/2","-1"],[150,"1/2","-√3/2","-√3/3"],[210,"-1/2","-√3/2","√3/3"],[225,"-√2/2","-√2/2","1"],[240,"-√3/2","-1/2","√3"],[300,"-√3/2","1/2","-√3"],[315,"-√2/2","√2/2","-1"],[330,"-1/2","√3/2","-√3/3"]];
for(var i=0;i<ANG.length;i++){var A=ANG[i];
 L.push(mk("sin "+A[0]+"° = ?",A[1],[A[2],"−"+A[1],A[3]],"特殊角 "+A[0]+"°：sin"+A[0]+"° = "+A[1]+"。符号由所在象限决定。"));
 L.push(mk("cos "+A[0]+"° = ?",A[2],[A[1],"−"+A[2],A[3]],"cos"+A[0]+"° = "+A[2]+"。cos 在一、四象限为正，二、三象限为负。"));
 L.push(mk("tan "+A[0]+"° = ?",A[3],[A[1],"−"+A[3],A[2]],"tan = sin/cos，得 tan"+A[0]+"° = "+A[3]+"。"));}
return L});