reg('senior','english',function(){var L=[];
var W=[["获得","gain"],["减少","reduce"],["环境","environment"],["发展","develop"],["重要的","important"],["困难的","difficult"],["建议","suggest"],["成功","succeed"],["保护","protect"],["影响","affect"],["机会","opportunity"],["经验","experience"],["知识","knowledge"],["文化","culture"],["科学","science"],["技术","technology"],["健康","health"],["习惯","habit"],["选择","choose"],["改变","change"],["解释","explain"],["表达","express"],["邀请","invite"],["准备","prepare"],["完成","complete"],["记忆","memorize"],["解决","solve"],["比较","compare"],["讨论","discuss"],["决定","decide"],["提高","improve"],["认为","believe"],["旅行","travel"],["想象","imagine"],["发生","happen"],["拒绝","refuse"],["承认","admit"],["允许","allow"],["提供","provide"],["收到","receive"],["描述","describe"],["观察","observe"],["支持","support"],["建立","establish"],["避免","avoid"],["要求","require"],["证明","prove"],["猜测","guess"],["发明","invent"],["生产","produce"],["翻译","translate"],["庆祝","celebrate"],["交流","communicate"],["联系","connect"]];
for(var i=0;i<W.length;i++){(function(i){var w=W[i],o=[];W.forEach(function(x,j){if(j!==i&&o.length<3)o.push(x[1])});
 L.push(mk("“"+w[0]+"”对应的英语单词是：",w[1],o,"“"+w[0]+"” = "+w[1]+"，注意词性与拼写。"));})(i);}
return L});
reg('senior','english',function(){var L=[];
var S=[["He","he"],["She","she"],["Tom","tom"],["Lucy","lucy"],["My brother","brother"],["The student","student"],["Mr. Li","li"],["Anna","anna"]];
var V=[["go","goes","went","is going","to school"],["like","likes","liked","is liking","music"],["play","plays","played","is playing","football"],["learn","learns","learned","is learning","Chinese"],["watch","watches","watched","is watching","TV"],["study","studies","studied","is studying","hard"],["have","has","had","is having","lunch"],["do","does","did","is doing","homework"],["teach","teaches","taught","is teaching","English"],["help","helps","helped","is helping","others"]];
var T=[["every day","一般现在时",1],["yesterday","一般过去时",2],["now","现在进行时",3],["last week","一般过去时",2],["usually","一般现在时",1],["at the moment","现在进行时",3]];
for(var i=0;i<S.length;i++)for(var j=0;j<V.length;j++)for(var k=0;k<T.length;k++){
 L.push(mk(S[i][0]+" ______ "+V[j][4]+" "+T[k][0]+".",V[j][T[k][2]],[V[j][0],V[j][1],V[j][2]],T[k][0]+" 表示"+T[k][1]+"，主语第三人称单数，动词用 "+V[j][T[k][2]]+"。"));}
return L});
reg('senior','english',function(){var L=[];
var ADJ=[["big","bigger","biggest"],["happy","happier","happiest"],["easy","easier","easiest"],["good","better","best"],["bad","worse","worst"],["many","more","most"],["hot","hotter","hottest"],["careful","more careful","most careful"],["famous","more famous","most famous"],["thin","thinner","thinnest"]];
for(var i=0;i<ADJ.length;i++){var A=ADJ[i];
 L.push(mk("“"+A[0]+"”的比较级是：",A[1],[A[0]+"er",A[2],A[1]+"er"],"形容词比较级："+A[0]+" → "+A[1]+"。单音节词加 -er，多音节词前加 more。"));
 L.push(mk("“"+A[0]+"”的最高级是：",A[2],[A[1],A[0]+"est",A[2]+"est"],"最高级："+A[0]+" → "+A[2]+"。"));}
return L});
reg('senior','english',function(){var L=[];
var PP=[["The book ______ by Lu Xun in 1921.",["was written","wrote","writes","is writing"]],["English ______ in many countries.",["is spoken","speaks","spoke","speaking"]],["The homework ______ yesterday.",["was finished","finished","finishes","finishing"]],["The room ______ every day.",["is cleaned","cleans","cleaned","cleaning"]],["The bridge ______ last year.",["was built","built","builds","building"]],["These songs ______ by students.",["are sung","sing","sang","singing"]],["The letter ______ tomorrow.",["will be sent","will send","sends","sent"]],["The trees ______ last spring.",["were planted","planted","plant","planting"]]];
for(var i=0;i<PP.length;i++){
 L.push(mk(PP[i][0],PP[i][1][0],[PP[i][1][1],PP[i][1][2],PP[i][1][3]],"被动语态结构：be + 过去分词，时态体现在 be 上，选 "+PP[i][1][0]+"。"));}
return L});
reg('senior','english',function(){var L=[];
var P=[["to","listen ___ music"],["in","interested ___"],["on","depend ___"],["for","wait ___"],["at","good ___ English"],["with","agree ___ you"],["of","proud ___"],["from","different ___"],["about","talk ___"],["by","go ___ bus"]];
for(var i=0;i<P.length;i++){(function(i){var p=P[i],o=[];P.forEach(function(x,j){if(j!==i&&o.length<3)o.push(x[0])});
 L.push(mk("填空：“"+p[1]+"”（填介词）",p[0],o,"固定搭配："+p[1].replace("___",p[0])+"，介词要整组记。"));})(i);}
return L});