'use strict';
// R in kilohms, C in nanofarads, t in microseconds.
const RC=(()=>{
  function circuit(r,c,supply,down=false){
    if (![r,c,supply].every(x=>Number.isFinite(x)&&x>0)) throw RangeError('R、C 和电源电压必须为正数');
    const tau=r*c, fc=1e6/(2*Math.PI*tau);
    function sample(t){
      if(!Number.isFinite(t)||t<0)throw RangeError('时间必须为非负数');
      const e=Math.exp(-t/tau);
      const voltage=supply*(down?e:1-e);
      const current=(down?-1:1)*supply*e/r;
      return {t,voltage,current};
    }
    function crossing(fraction){
      if(!(fraction>0&&fraction<1))throw RangeError('阈值须在两端电压之间');
      return -tau*(down?Math.log(fraction):Math.log1p(-fraction));
    }
    function samples(){return Array.from({length:501},(_,i)=>sample(i*tau/100))}
    return {tau,fc,sample,crossing,samples};
  }
  return {circuit};
})();
if(typeof module!=='undefined')module.exports=RC;
