(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TxLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function readings(v1,i1,v2,i2){
  const V1=num(v1,'جهد الابتدائي'),I1=num(i1,'تيار الابتدائي'),V2=num(v2,'جهد الثانوي'),I2=num(i2,'تيار الثانوي');
  if(V1<=0||I1<=0||V2<=0||I2<=0)throw Error('كل جهد وتيار يجب أن يكون أكبر من صفر.');
  const input=V1*I1,output=V2*I2;
  if(output>input)throw Error('قدرة الخرج أكبر من قدرة الدخل، فراجع القراءات.');
  return {input,output,losses:input-output,efficiency:output/input*100};
}
function losses(rated,iron,copper,fraction){
  const P=num(rated,'القدرة المقننة'),I=num(iron,'فقد الحديد'),C=num(copper,'فقد النحاس عند الحمل الكامل'),X=num(fraction,'نسبة الحمل');
  if(P<=0)throw Error('القدرة المقننة يجب أن تكون أكبر من صفر.');
  if(I<0||C<0)throw Error('الفقد لا يكون سالبًا.');
  if(C===0&&I===0)throw Error('لا بد من فقد واحد على الأقل.');
  if(X<=0||X>2)throw Error('نسبة الحمل تكون أكبر من صفر ولا تتجاوز 2.');
  const copperNow=C*X*X,output=P*X,loss=I+copperNow;
  return {copperNow,output,loss,efficiency:output/(output+loss)*100,best:C>0?Math.sqrt(I/C):null};
}
function powerFactor(v,i,pf,loss){
  const V=num(v,'الجهد'),I=num(i,'التيار'),F=num(pf,'معامل القدرة'),L=num(loss,'القدرة المفقودة');
  if(V<=0||I<=0)throw Error('الجهد والتيار يجب أن يكونا أكبر من صفر.');
  if(F<=0||F>1)throw Error('معامل القدرة يكون أكبر من صفر ولا يتجاوز الواحد.');
  if(L<0)throw Error('القدرة المفقودة لا تكون سالبة.');
  const output=V*I*F,input=output+L;
  return {output,input,apparent:V*I,efficiency:output/input*100};
}
return {readings,losses,powerFactor,fmt};
}));
