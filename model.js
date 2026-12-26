function response(mode,f,R,C,Rf){
  const x=2*Math.PI*f*(mode===3?Rf:R)*C, k=Rf/R
  const h=[[-k,0],[1+k,0],[1/(1+x*x),-x/(1+x*x)],[-k/(1+x*x),k*x/(1+x*x)]][mode]
  return [20*Math.log10(Math.hypot(...h)),Math.atan2(h[1],h[0])*180/Math.PI]
}
if(typeof module!=='undefined')module.exports=response
