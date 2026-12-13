reg('senior','math',function(){var L=[];
for(var a=1;a<=3;a++)for(var t=-8;t<=8;t++)for(var c=-9;c<=9;c++){
 var b=-2*a*t,ym=c-a*t*t;
 L.push(mk("函数 f(x) = "+a+"x²"+(b>0?" + "+b+"x":" − "+(-b)+"x")+(c>=0?" + "+c:" − "+(-c))+" 的最小值是：",num(ym),[num(ym+1),num(ym-1),num(c+a*t*t)],"配方或代顶点：x = −b/(2a) = "+t+"，f("+t+") = "+num(ym)+"。二次函数 a>0 时顶点处取最小值。"));}
return L});
reg('senior','math',function(){var L=[];
for(var a=1;a<=4;a++)for(var b=-9;b<=9;b+=1)for(var c=-9;c<=9;c+=1)for(var x0=1;x0<=3;x0++){
 var v=a*x0*x0+b*x0+c;
 L.push(mk("已知 f(x) = "+a+"x²"+(b>=0?" + "+b+"x":" − "+(-b)+"x")+(c>=0?" + "+c:" − "+(-c))+"，求 f("+x0+") = ?",num(v),[num(v+1),num(a*x0*x0+b+c),num(v-2)],"把 x = "+x0+" 代入：f("+x0+") = "+a+"×"+x0+"²"+(b>=0?" + "+b+"×"+x0:" − "+(-b)+"×"+x0)+(c>=0?" + "+c:" − "+(-c))+" = "+num(v)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var a=1;a<=5;a++)for(var b=-14;b<=14;b++){if(b===0)continue;var xa=-b/(2*a);
 L.push(mk("函数 f(x) = "+a+"x²"+(b>0?" + "+b+"x":" − "+(-b)+"x")+" 的对称轴是：","x = "+num(xa),["x = "+num(-xa),"x = "+num(2*xa),"x = "+num(b/a)],"对称轴 x = −b/(2a) = −("+b+")/(2×"+a+") = "+num(xa)+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var a=1;a<=5;a++)for(var b=-12;b<=12;b++)for(var c=-8;c<=8;c++){
 var D=b*b-4*a*c,ans=D>0?"两个不等实根":(D===0?"两个相等实根":"无实根");
 L.push(mk("方程 "+a+"x²"+(b>=0?" + "+b+"x":" − "+(-b)+"x")+(c>=0?" + "+c:" − "+(-c))+" = 0 的根的情况是：",ans,["两个不等实根","两个相等实根","无实根"],"Δ = b² − 4ac = "+b*b+" − "+(4*a*c)+" = "+D+"，Δ"+(D>0?">":(D===0?"=":"<"))+"0，故"+ans+"。"));}
return L});
reg('senior','math',function(){var L=[];
for(var p=1;p<=18;p++)for(var q=1;q<=18;q++){var s=p+q,pr=p*q;
 L.push(mk("方程 x² − "+s+"x + "+pr+" = 0 的两根之积是：",String(pr),[String(s),String(-pr),String(pr+s)],"韦达定理：x₁x₂ = c/a = "+pr+"，x₁+x₂ = "+s+"。和与积别混。"));}
return L});
reg('senior','math',function(){var L=[];
for(var p=1;p<=20;p++)for(var q=1;q<=20;q++){var s=p+q,pr=p*q,big=Math.max(p,q);
 L.push(mk("方程 x² − "+s+"x + "+pr+" = 0 的较大的根是：",String(big),[String(Math.min(p,q)),String(s),String(-big)],"因式分解 (x − "+p+")(x − "+q+") = 0，两根为 "+p+" 和 "+q+"，较大的是 "+big+"。"));}
return L});