const assert=require('node:assert/strict');
const {circuit}=require('./rc.js'),gain=require('./model.js');
const near=(x,y)=>assert(Math.abs(x-y)<1e-8*Math.max(1,Math.abs(y)),x+' vs '+y);
for(const r of [1,10,47,100])for(const c of [1,10,100,1000])for(const v of [3.3,5]){
  const up=circuit(r,c,v),down=circuit(r,c,v,true);
  near(up.tau,r*c);
  near(up.fc*up.tau*1e-6,1/(2*Math.PI));
  near(gain(2,up.fc,r*1000,c*1e-9,20000)[0],-3.01029995664);
  near(up.sample(0).voltage,0);near(down.sample(0).voltage,v);
  near(down.sample(up.tau).voltage,v/Math.E);
  const rows=up.samples();assert.equal(rows.length,501);
  rows.forEach(({t,voltage,current},i)=>{
    const dis=down.sample(t);
    near(voltage+dis.voltage,v);near(current+dis.current,0);
    near(current*r+voltage,v);
    if(i)assert(voltage>rows[i-1].voltage);
  });
  for(const f of [.1,.368,.5,.632,.9,.99])for(const d of [up,down])
    near(d.sample(d.crossing(f)).voltage,f*v);
}
assert.throws(()=>circuit(0,10,5));
assert.throws(()=>circuit(10,10,5).sample(-1));
assert.throws(()=>circuit(10,10,5).crossing(1));
console.log('PASS | 32 circuits x 501 samples, threshold times and frequency response');
