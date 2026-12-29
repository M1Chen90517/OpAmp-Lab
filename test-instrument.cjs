const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/instrument.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(let c=-3;c<=3;c++)for(let d=-50;d<=50;d+=5)for(let r=1;r<=20;r++)for(let e=-2;e<=2;e++){
 const m=model(c,d,r,e),x=e/100;
 const expect=1000*c*x/(2+x)+(1+20/r)*d*(1+x/(4+2*x));
 assert.ok(Math.abs(m.out-expect)<1e-8);
 assert.ok(Math.abs(m.l+m.h-2*c)<1e-9);
}
nodes.same.onclick();nodes.match.onclick();assert.match(nodes.out.textContent,/0.000 mV/);
nodes.reset.onclick();assert.equal(nodes.diff.value,5);`,ctx);
console.log('PASS instrument');

