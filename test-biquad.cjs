const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/biquad.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
for(let j=5;j<=100;j++)for(let k=-200;k<=200;k++){
 const q=j/10,x=10**(k/100),[l,h,b,n,a]=response(x,q);
 near(a.mag,1);near(b.mag**2+n.mag**2,1);near(l.mag,response(1/x,q)[1].mag);
 near(h.mag,l.mag*x*x);
 if(!k){near(l.mag,q);near(h.mag,q);near(b.mag,1);near(n.mag,0);assert.equal(n.phase,null);near(Math.abs(a.phase),180);near(l.phase,-90)}
}
nodes.freq.value=10;nodes.center.onclick();assert.equal(nodes.freq.value,0);
assert.doesNotMatch(nodes.plot.innerHTML,/undefined|Infinity|NaN/);`,ctx);
console.log('PASS biquad');

