const h=require('./model'),assert=require('node:assert/strict')
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8)
const rows=['Hz,inverting_dB,noninverting_dB,RC_dB,active_dB']
for(let j=0;j<=100;j++){
  const f=10**(j/20),x=2*Math.PI*f*1e-4
  const db=[0,1,2,3].map(i=>{
    const [a,p]=h(i,f,10000,1e-8,20000)
    near(a,10*Math.log10([4,9,1/(1+x*x),4/(1+4*x*x)][i]))
    near(p,[180,0,-Math.atan(x)*180/Math.PI,180-Math.atan(2*x)*180/Math.PI][i])
    return a.toFixed(5)
  })
  rows.push([f.toFixed(5),...db].join(','))
}
for(const i of [2,3])near(h(i,1/(2*Math.PI*(i-1)*1e-4),1e4,1e-8,2e4)[0],(i===2?-1:1)*10*Math.log10(2))
require('fs').writeFileSync('sweep.csv',rows.join('\n')+'\n')
console.log('PASS 404 responses + 2 corners')
