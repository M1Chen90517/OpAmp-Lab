const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/logexp.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(let i=-200;i<=100;i++)for(let d=-20;d<=20;d++){
 const v=10**(i/100),r=convert(v,d);
 assert.ok(Math.abs(r.out-v**(100/(100+d)))<1e-10);
 assert.ok(Math.abs(r.z+.1*i/100*Math.LN10)<1e-12);
 if(!d)assert.ok(Math.abs(r.error)<1e-10);
}
assert.throws(()=>convert(0,0));assert.throws(()=>convert(1,-100));
nodes.decade.onclick();assert.equal(nodes.x.value,-1);
nodes.delta.value=10;nodes.match.onclick();assert.equal(nodes.delta.value,0);`,ctx);
console.log('PASS logexp');

