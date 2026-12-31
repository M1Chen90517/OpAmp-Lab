const assert=require('node:assert/strict');
const {analyzeDC:f}=require('./dcfit');
const x=[100,370,1000];
for(let offset=-50;offset<=50;offset++)for(let delta=-30;delta<=30;delta++){
 const r=f(x,x.map((v,i)=>v+offset+(i===1?delta:0)),30);
 assert.equal(r.res,delta);
 assert.equal(r.count,2*Number(Math.abs(offset)<=30)+Number(Math.abs(offset+delta)<=30));
 assert.equal(r.mean,(3*offset+delta)/3);
}
assert.equal(f(x,[100,640,1900],1).res,0);
for(const bad of ['',null,NaN,Infinity,-1,1.25])assert.equal(f(x,x,bad),null);
assert.equal(f([1,1,2],x,0),null);assert.equal(f(x,['',2,3],1),null);
console.log('6161 three-point cases and validation OK');
