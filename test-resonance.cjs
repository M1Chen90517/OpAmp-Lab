const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/resonance.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8*Math.max(1,Math.abs(y)));
for(let r=1000;r<=20000;r+=1000)for(let i=1;i<=100;i+=3)for(let j=1;j<=100;j+=3){
 const c=i*1e-9,l=j*.001,[a,b]=networks(r,c,l);
 for(const m of [a,b]){
 near(m.amp(1),1);near(m.amp(m.lo/m.f)**2,.5);near(m.amp(m.hi/m.f)**2,.5);
 near(m.hi*m.lo,m.f*m.f);
 }
 near(b.hi-b.lo,1/(2*Math.PI*r*c));
 const w=12345;near(b.amp(w/(2*Math.PI*b.f)),1/(r*Math.hypot(1/r,w*c-1/(w*l))));
 near(a.amp(w/(2*Math.PI*a.f)),3/Math.hypot(3,w*r*c-1/(w*r*c)));
}
nodes.reset.onclick();assert.doesNotMatch(nodes.rows.innerHTML,/NaN|undefined|Infinity/);`,ctx);
console.log('PASS resonance');

