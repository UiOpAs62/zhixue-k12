reg('primary','math',function(){var L=[];
for(var a=12;a<=89;a++)for(var b=11;b<=59;b++){var s=a+b;
 L.push(mk(a+" + "+b+" = ?",num(s),[num(s-10),num(s+1),num(s-1)],"先算个位 "+(a%10)+"+"+(b%10)+"，满十进一，再加十位，得 "+s+"。"));}
return L});
reg('primary','math',function(){var L=[];
for(var a=30;a<=99;a++)for(var b=11;b<=29;b++){var d=a-b;
 L.push(mk(a+" − "+b+" = ?",num(d),[num(d+10),num(d-1),num(d+2)],"个位不够减向十位借 1，"+a+" − "+b+" = "+d+"。"));}
return L});
reg('primary','math',function(){var L=[];
for(var a=11;a<=29;a++)for(var b=3;b<=9;b++){var p=a*b;
 L.push(mk(a+" × "+b+" = ?",num(p),[num(p+b),num(p-b),num(a+b)],"拆成 "+Math.floor(a/10)*10+"+"+(a%10)+"："+a+"×"+b+" = "+Math.floor(a/10)*10*b+" + "+(a%10)*b+" = "+p+"。"));}
return L});
reg('primary','math',function(){var L=[];
for(var q=2;q<=12;q++)for(var b=3;b<=9;b++){var n=q*b;
 L.push(mk(n+" ÷ "+b+" = ?",num(q),[num(q+1),num(q-1),num(q+2)],"想乘法："+b+"×"+q+" = "+n+"，所以 "+n+"÷"+b+" = "+q+"。"));}
return L});
reg('primary','math',function(){var L=[];
for(var w=4;w<=24;w++)for(var h=2;h<=14;h++){
 L.push(mk("长方形长 "+w+" 厘米、宽 "+h+" 厘米，周长是多少？",(2*(w+h))+" 厘米",[(w+h)+" 厘米",(w*h)+" 平方厘米",(2*w+h)+" 厘米"],"周长 =（长+宽）×2 =（"+w+"+"+h+"）×2 = "+(2*(w+h))+" 厘米。"));}
return L});
reg('primary','math',function(){var L=[];
for(var m=2;m<=30;m++){
 L.push(mk(m+" 米 = ? 厘米",(m*100)+" 厘米",[(m*10)+" 厘米",(m*1000)+" 厘米",(m+100)+" 厘米"],"1 米 = 100 厘米，"+m+"×100 = "+(m*100)+" 厘米。"));}
return L});
reg('primary','chinese',function(){var L=[];
var PO=[["停车坐爱枫林晚","霜叶红于二月花","杜牧《山行》"],["举头望明月","低头思故乡","李白《静夜思》"],["春眠不觉晓","处处闻啼鸟","孟浩然《春晓》"],["欲穷千里目","更上一层楼","王之涣《登鹳雀楼》"],["野火烧不尽","春风吹又生","白居易《草》"],["谁知盘中餐","粒粒皆辛苦","李绅《悯农》"],["两个黄鹂鸣翠柳","一行白鹭上青天","杜甫《绝句》"],["小荷才露尖尖角","早有蜻蜓立上头","杨万里《小池》"],["不识庐山真面目","只缘身在此山中","苏轼《题西林壁》"],["爆竹声中一岁除","春风送暖入屠苏","王安石《元日》"]];
PO.forEach(function(p,i){var w=[];PO.forEach(function(x,j){if(j!==i&&w.length<3)w.push(x[1])});
 L.push(mk("“"+p[0]+"”的下一句是：",p[1],w,"出自"+p[2]+"，接句为“"+p[1]+"”。"));});
return L});
reg('primary','english',function(){var L=[];
var W=[["苹果","apple"],["书","book"],["学校","school"],["老师","teacher"],["朋友","friend"],["水","water"],["香蕉","banana"],["铅笔","pencil"],["猫","cat"],["狗","dog"],["桌子","desk"],["小鸟","bird"],["红色","red"],["蓝色","blue"],["弟弟","brother"],["妈妈","mother"],["橘子","orange"],["牛奶","milk"],["米饭","rice"],["窗户","window"]];
W.forEach(function(w,i){var o=[];W.forEach(function(x,j){if(j!==i&&o.length<3)o.push(x[1])});
 L.push(mk("“"+w[0]+"”的英语是：",w[1],o,"“"+w[0]+"” = "+w[1]+"，注意拼写。"));});
return L});
