const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/summer.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(let a=-6;a<=6;a+=.5)for(let b=-6;b<=6;b+=.5){
 const r=solve(a,b);
 const v=b*2/3;
 assert.ok(Math.abs((a-v)/10+(r[0].x-v)/20)<1e-9);
 assert.equal(2*a+2*b+r[1].x,0);
 assert.equal(r[2].x/2,(a+b)/2);
 assert.equal(2*(a-1)+2*(b-1)+r[3].x-1,0);
 for(let {x,y} of r)assert.equal(y,Math.abs(x)>10?Math.sign(x)*10:x);
}
nodes.clip.onclick();assert.match(nodes.table.innerHTML,/限幅/);
nodes.opp.onclick();assert.equal(+nodes.b.value,-6);
nodes.same.onclick();assert.equal(+nodes.b.value,6);`,ctx);
console.log('PASS summer');

