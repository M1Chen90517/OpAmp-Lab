'use strict';
function analyzeDC(a,b,t){
 if(!Array.isArray(a)||!Array.isArray(b)||a.length!==3||b.length!==3)return null;
 const values=[...a,...b,t];
 if(!values.every(v=>['number','string'].includes(typeof v)&&String(v).trim()!==''&&Number.isInteger(+v)&&Math.abs(+v)<=1000000))return null;
 const x=a.map(Number),y=b.map(Number),tol=Number(t);
 if(tol<0||x[0]>=x[1]||x[1]>=x[2])return null;
 const errors=y.map((v,i)=>v-x[i]);
 const pred=y[0]+(x[1]-x[0])*(y[2]-y[0])/(x[2]-x[0]);
 return {errors,tol,pred,res:y[1]-pred,mean:errors.reduce((s,v)=>s+v,0)/3,count:errors.filter(v=>Math.abs(v)<=tol).length};
}
if(typeof module!=='undefined')module.exports={analyzeDC};
