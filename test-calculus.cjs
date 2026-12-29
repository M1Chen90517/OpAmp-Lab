const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/calculus.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(const f of [100,500,1000,2000])for(const r of [1,10,20,50])for(let i=0;i<100;i++){
 const t=i/(100*f),dt=1e-6/f,tau=r/100000;
 const a=sample(f,r,t-dt),b=sample(f,r,t+dt),y=sample(f,r,t);
 assert.ok(Math.abs((b[1]-a[1])*tau/(2*dt)+y[0])<1e-7);
 assert.ok(Math.abs((b[0]-a[0])*tau/(2*dt)+y[2])<1e-7);
}
nodes.twice.onclick();assert.equal(nodes.freq.value,1000);
nodes.reset.onclick();assert.equal(nodes.freq.value,500);
assert.doesNotMatch(nodes.plot.innerHTML,/NaN|undefined/);`,ctx);
console.log('PASS calculus');

