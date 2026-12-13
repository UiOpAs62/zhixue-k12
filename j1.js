reg('junior','math',function(){var L=[];
for(var a=2;a<=12;a++)for(var x=-8;x<=8;x++)for(var b=-9;b<=9;b+=1){var c=a*x+b;
 L.push(mk("解方程 "+a+"x"+(b>=0?" + "+b:" − "+(-b))+" = "+c+"，x = ?",num(x),[num(x+1),num(x-1),num(c-a)],"移项得 "+a+"x = "+(c-b)+"，两边除以 "+a+"，x = "+num(x)+"。"));}
return L});
reg('junior','math',function(){var L=[];
for(var p=2;p<=15;p++)for(var q=2;q<=15;q++){var s=p+q,pr=p*q;
 L.push(mk("方程 x² − "+s+"x + "+pr+" = 0 的两根是：",p+" 和 "+q,[q+" 和 "+(p+1),(p-1)+" 和 "+q,(-p)+" 和 "+(-q)],"因式分解 (x−"+p+")(x−"+q+") = 0，得 x = "+p+" 或 "+q+"。"));}
return L});
reg('junior','math',function(){var L=[];
for(var u=3;u<=16;u++)for(var v=4;v<=20;v++){var hy=Math.sqrt(u*u+v*v);
 if(Math.abs(hy-Math.round(hy))>1e-9)continue;
 L.push(mk("直角三角形两直角边为 "+u+"、"+v+"，斜边长为：",String(Math.round(hy)),[String(u+v),String(Math.round(hy)+1),String(Math.abs(v-u))],"勾股定理：√("+u+"²+"+v+"²) = "+Math.round(hy)+"。"));}
return L});
reg('junior','math',function(){var L=[];
for(var k=2;k<=10;k++)for(var b=-8;b<=8;b++)for(var x0=2;x0<=5;x0++){
 L.push(mk("一次函数 y = "+k+"x"+(b>=0?" + "+b:" − "+(-b))+"，当 x = "+x0+" 时 y = ?",num(k*x0+b),[num(k*x0),num(k*x0+b+2),num(k+b)],"代入 x="+x0+"：y = "+k+"×"+x0+(b>=0?"+"+b:"−"+(-b))+" = "+num(k*x0+b)+"。"));}
return L});
reg('junior','math',function(){var L=[];
for(var p=2;p<=12;p++)for(var q=2;q<=12;q++){var pr=p*q;
 L.push(mk("反比例函数 y = "+pr+"/x 中，当 x = "+p+" 时 y = ?",String(q),[String(pr),String(pr-p),String(q+1)],"y = "+pr+" ÷ "+p+" = "+q+"。反比例函数 k = xy 是定值。"));}
return L});
reg('junior','physics',function(){var L=[];
for(var s=20;s<=600;s+=20)for(var t=2;t<=10;t++){var v=s/t;
 L.push(mk("物体 "+t+" 秒运动 "+s+" 米，速度是：",num(v)+" m/s",[num(v*2)+" m/s",num(s*t)+" m/s",num(v+2)+" m/s"],"v = s/t = "+s+"/"+t+" = "+num(v)+" m/s。"));}
return L});
reg('junior','physics',function(){var L=[];
for(var m=2;m<=200;m+=2)for(var V=2;V<=50;V+=2){
 L.push(mk("质量 "+m+" 克、体积 "+V+" cm³ 的物体密度是：",num(m/V)+" g/cm³",[num(m*V)+" g/cm³",num(m/V+1)+" g/cm³",num(m+V)+" g/cm³"],"ρ = m/V = "+m+"/"+V+" = "+num(m/V)+" g/cm³。"));}
return L});
reg('junior','chemistry',function(){var L=[];
[["H₂O",18],["CO₂",44],["NaCl",58.5],["CaCO₃",100],["H₂SO₄",98],["NaOH",40],["O₂",32],["CH₄",16],["C₂H₅OH",46],["KClO₃",122.5],["Fe₂O₃",160],["HCl",36.5]].forEach(function(m){
 L.push(mk(m[0]+" 的相对分子质量是：",String(m[1]),[String(m[1]+2),String(m[1]-2),String(m[1]*2)],"各元素相对原子质量相加得 "+m[1]+"。"));});
return L});
reg('junior','chemistry',function(){var L=[];
[["氧","O"],["氢","H"],["碳","C"],["铁","Fe"],["铜","Cu"],["钙","Ca"],["钠","Na"],["铝","Al"],["硫","S"],["氮","N"],["镁","Mg"],["锌","Zn"]].forEach(function(e,i,arr){
 var w=[];arr.forEach(function(x,j){if(j!==i&&w.length<3)w.push(x[1])});
 L.push(mk("元素“"+e[0]+"”的符号是：",e[1],w,"“"+e[0]+"”写作 "+e[1]+"，首字母大写。"));});
return L});
reg('junior','english',function(){var L=[];
var S=[["He","he"],["She","she"],["Tom","tom"],["Lucy","lucy"],["My father","father"],["The boy","boy"]];
var V=[["go","goes","went","to the library"],["like","likes","liked","the film"],["play","plays","played","basketball"],["read","reads","read","books"],["watch","watches","watched","TV"],["study","studies","studied","English"],["have","has","had","a bike"],["do","does","did","sports"]];
for(var i=0;i<S.length;i++)for(var j=0;j<V.length;j++){
 L.push(mk(S[i][0]+" ______ "+V[j][3]+" every Sunday.",V[j][1],[V[j][0],"going","went"],"every Sunday 表一般现在时，第三人称单数用 "+V[j][1]+"。"));
 L.push(mk(S[i][0]+" ______ "+V[j][3]+" yesterday.",V[j][2],[V[j][0],V[j][1],"is "+V[j][0]+"ing"],"yesterday 表一般过去时，动词用过去式 "+V[j][2]+"。"));}
return L});
reg('junior','chinese',function(){var L=[];
[["先天下之忧而忧","后天下之乐而乐","范仲淹《岳阳楼记》"],["不以物喜","不以己悲","范仲淹《岳阳楼记》"],["会当凌绝顶","一览众山小","杜甫《望岳》"],["长风破浪会有时","直挂云帆济沧海","李白《行路难》"],["海内存知己","天涯若比邻","王勃《送杜少府之任蜀州》"],["沉舟侧畔千帆过","病树前头万木春","刘禹锡"],["山重水复疑无路","柳暗花明又一村","陆游《游山西村》"],["大漠孤烟直","长河落日圆","王维《使至塞上》"]].forEach(function(p,i,arr){
 var w=[];arr.forEach(function(x,j){if(j!==i&&w.length<3)w.push(x[1])});
 L.push(mk("“"+p[0]+"”的下一句是：",p[1],w,"出自"+p[2]+"，接句为“"+p[1]+"”。"));});
return L});