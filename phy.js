reg('senior','physics',function(){var L=[];
for(var a=1;a<=10;a++)for(var t=1;t<=20;t++){var v=a*t;
 L.push(mk("物体从静止以 "+a+" m/s² 匀加速，"+t+" s 末速度是：",v+" m/s",[(a+t)+" m/s",(a*t*2)+" m/s",(a*t+a)+" m/s"],"v = at = "+a+"×"+t+" = "+v+" m/s。初速为零时速度与时间成正比。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var a=2;a<=20;a+=2)for(var t=1;t<=10;t++){var s=0.5*a*t*t;
 L.push(mk("物体从静止以 "+a+" m/s² 匀加速，"+t+" s 内位移是：",num(s)+" m",[(a*t)+" m",num(s*2)+" m",num(a*t*t)+" m"],"s = ½at² = ½×"+a+"×"+t+"² = "+num(s)+" m。位移与时间平方成正比。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var m=1;m<=50;m++)for(var a=1;a<=20;a++){var F=m*a;
 L.push(mk("质量 "+m+" kg 的物体受力产生 "+a+" m/s² 的加速度，合力是：",F+" N",[(m+a)+" N",(F+m)+" N",(F/2)+" N"],"牛顿第二定律 F = ma = "+m+"×"+a+" = "+F+" N。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var t=1;t<=10;t++){var g=10,v=g*t,hh=0.5*g*t*t;
 L.push(mk("物体自由下落 "+t+" s（g 取 10 m/s²），下落高度是：",num(hh)+" m",[(g*t)+" m",num(2*hh)+" m",(t*10)+" m"],"h = ½gt² = ½×10×"+t+"² = "+num(hh)+" m，末速度 "+v+" m/s。"));
 L.push(mk("物体自由下落 "+t+" s（g 取 10 m/s²），末速度是：",v+" m/s",[num(hh)+" m/s",(v+10)+" m/s",(5*t*t)+" m/s"],"v = gt = 10×"+t+" = "+v+" m/s。自由落体是初速为零的匀加速运动。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var F=5;F<=200;F+=5)for(var s=1;s<=30;s++){var W=F*s;
 L.push(mk("用 "+F+" N 的水平力推动物体移动 "+s+" m，做功是：",W+" J",[(F+s)+" J",(W+F)+" J",(W/2)+" J"],"W = Fs = "+F+"×"+s+" = "+W+" J。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var W=100;W<=3000;W+=100)for(var t=2;t<=20;t+=2){var P=W/t;
 L.push(mk("在 "+t+" s 内做功 "+W+" J，功率是：",num(P)+" W",[num(W*t)+" W",num(P*2)+" W",num(P+t)+" W"],"P = W/t = "+W+"/"+t+" = "+num(P)+" W。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var R=2;R<=60;R+=2)for(var I=1;I<=10;I++){var U=R*I;
 L.push(mk("电阻 "+R+" Ω 中通过 "+I+" A 电流，两端电压是：",U+" V",[(R+I)+" V",(U+10)+" V",(R*I*2)+" V"],"欧姆定律 U = IR = "+I+"×"+R+" = "+U+" V。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var R1=2;R1<=30;R1+=2)for(var R2=2;R2<=30;R2+=2){
 L.push(mk("电阻 "+R1+" Ω 与 "+R2+" Ω 串联，总电阻是：",(R1+R2)+" Ω",[(R1*R2)+" Ω",Math.round(R1*R2/(R1+R2))+" Ω",(Math.abs(R1-R2))+" Ω"],"串联总电阻 R = R₁+R₂ = "+(R1+R2)+" Ω。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var m=1;m<=50;m++)for(var v=1;v<=20;v++){var Ek=0.5*m*v*v;
 L.push(mk("质量 "+m+" kg 的物体速度 "+v+" m/s，动能是：",num(Ek)+" J",[num(m*v)+" J",num(2*Ek)+" J",num(Ek/2)+" J"],"Ek = ½mv² = ½×"+m+"×"+v+"² = "+num(Ek)+" J。动能与速度平方成正比。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var m=1;m<=20;m++)for(var h=1;h<=20;h++){var Ep=m*10*h;
 L.push(mk("质量 "+m+" kg 的物体被举高 "+h+" m（g=10），重力势能增加：",Ep+" J",[(m*h)+" J",(Ep*2)+" J",(Ep/2)+" J"],"Ep = mgh = "+m+"×10×"+h+" = "+Ep+" J。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var F=5;F<=100;F+=5)for(var S=0.1;S<=3;S+=0.1){var p=Math.round(F/S*100)/100;
 L.push(mk("压力 "+F+" N 作用在 "+num(S)+" m² 的面积上，压强是：",num(p)+" Pa",[num(F*S)+" Pa",num(p+50)+" Pa",num(p/2)+" Pa"],"p = F/S = "+F+"/"+num(S)+" = "+num(p)+" Pa。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var U=2;U<=220;U+=2)for(var I=1;I<=10;I++){var P=U*I;
 L.push(mk("用电器两端电压 "+U+" V、电流 "+I+" A，电功率是：",P+" W",[(U+I)+" W",(P*2)+" W",(P/2)+" W"],"P = UI = "+U+"×"+I+" = "+P+" W。"));}
return L});
reg('senior','physics',function(){var L=[];
var C=[[4200,"水"],[2100,"冰"],[390,"铜"],[460,"铁"],[880,"铝"]];
for(var i=0;i<C.length;i++)for(var m=1;m<=20;m++)for(var dt=10;dt<=90;dt+=10){var Q=C[i][0]*m*dt;
 L.push(mk("质量 "+m+" kg 的"+C[i][1]+"温度升高 "+dt+" ℃（比热容 "+C[i][0]+" J/(kg·℃)），吸收热量：",Q+" J",[(C[i][0]*m)+" J",(Q*2)+" J",(Q/2)+" J"],"Q = cmΔt = "+C[i][0]+"×"+m+"×"+dt+" = "+Q+" J。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var R1=2;R1<=30;R1+=2)for(var R2=2;R2<=30;R2+=2){
 L.push(mk("电阻 "+R1+" Ω 与 "+R2+" Ω 并联，总电阻约为：",num(Math.round(R1*R2/(R1+R2)*100)/100)+" Ω",[(R1+R2)+" Ω",num(Math.round((R1+R2)/2*100)/100)+" Ω",(R1*R2)+" Ω"],"并联 1/R = 1/R₁+1/R₂，R = R₁R₂/(R₁+R₂) = "+num(Math.round(R1*R2/(R1+R2)*100)/100)+" Ω，比任一分支都小。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var v=2;v<=100;v+=2)for(var t=1;t<=15;t++){
 L.push(mk("匀速直线运动速度 "+v+" m/s，"+t+" s 内位移是：",(v*t)+" m",[(v+t)+" m",(v*t*2)+" m",(v*t+v)+" m"],"s = vt = "+v+"×"+t+" = "+(v*t)+" m。"));}
return L});
reg('senior','physics',function(){var L=[];
for(var m=1;m<=30;m++)for(var V=0.5;V<=10;V+=0.5){var F=1000*m*V*10/1000;
 L.push(mk("物体质量 "+m+" kg、排开液体体积 "+num(V)+" m³（ρ水=1000 kg/m³，g=10），浮力是：",num(Math.round(F*10)/10)+" N",[num(m)+" N",num(Math.round(F*20)/10)+" N",num(Math.round(F*5)/10)+" N"],"F浮 = ρgV排 = 1000×10×"+num(V)+" = "+num(Math.round(F*10)/10)+" N。"));}
return L});