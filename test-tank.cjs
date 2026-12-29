const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/tank.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(const a of [1,10,50,100])for(const b of [1,5,25,100])for(const c of [10,25,100,500])for(const d of [10,120,300,500])for(const e of [1,10,50,200]){
 const f=tank(a,b,c,d,e),g=tank(a,b,d,c,e);
 assert.ok(f[1]<f[0]&&f[0]<f[2]&&f[2]<f[3]);
 for(let j=0;j<4;j++){
 const w=2*Math.PI*f[j]*1e6;
 const xl=w*(j===1?a+b:a)*1e-6,xc=(1/c+(j>1?1/d:0)+(j===3?1/e:0))*1e12/w;
 assert.ok(Math.abs(xl/xc-1)<1e-10);
 if(j>=2)assert.equal(f[j],g[j]);
 }}
nodes.swap.onclick();assert.equal(nodes.c.value,300);nodes.reset.onclick();assert.equal(nodes.c.value,100);`,ctx);
console.log('PASS tank');

