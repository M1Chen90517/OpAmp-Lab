const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/relax.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
for(let a=1;a<=100;a+=10)for(let b=10;b<=100;b+=10)for(let c=1;c<=10;c++){
 const m=model(a,b,c),r=model(b,a,c);
 near(m.charge(0),-.5);near(m.charge(m.h),.5);
 near(m.discharge(0),.5);near(m.discharge(m.l),-.5);
 near(m.t,(a+b)*c*1.0986122886681098);near(m.f*m.t,1e6);near(m.f,r.f);near(m.duty+r.duty,1);near(m.duty,a/(a+b));
}
nodes.swap.onclick();assert.match(nodes.result.textContent,/70.0%/);
nodes.equal.onclick();assert.match(nodes.result.textContent,/50.0%/);
assert.doesNotMatch(nodes.graph.innerHTML,/NaN|undefined/);`,ctx);
console.log('PASS relax');

