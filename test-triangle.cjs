const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/triangle.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
for(let u=10;u<=200;u+=10)for(let d=10;d<=200;d+=10)for(let c=1;c<=100;c++){
 const m=ramp(u,d,c);
 near(m.a*u,m.b*d);near(m.v(0),-1);near(m.v(m.a),1);near(m.v(m.t),-1);
 near(m.v(m.a/2),0);near(m.v(m.a+m.b/2),0);near(m.v(m.t+m.a/4),-.5);
 near(m.a/m.t,d/(u+d));
}
nodes.swap.onclick();assert.equal(nodes.up.value,40);
nodes.sym.onclick();assert.match(nodes.read.textContent,/50.0%/);
assert.doesNotMatch(nodes.wave.innerHTML,/NaN|undefined/);`,ctx);
console.log('PASS triangle');

